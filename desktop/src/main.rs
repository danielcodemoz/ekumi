#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use tauri::Manager;
use rusqlite::{Connection,params};
fn database(app: &tauri::AppHandle)->Result<Connection,String>{
 // Portable saves are opt-in. Never redirect an existing profile on an I/O error.
 let exe = std::env::current_exe().map_err(|e|e.to_string())?;
 let folder = exe.parent().ok_or("Missing application folder")?;
 let path = if folder.join("portatil.txt").is_file() {
     folder.join("Partidas")
 } else {
     app.path().app_data_dir().map_err(|e|e.to_string())?
 };
 std::fs::create_dir_all(&path).map_err(|e|e.to_string())?;
 let db=Connection::open(path.join("ekumi.sqlite")).map_err(|e|e.to_string())?;
 db.execute_batch("CREATE TABLE IF NOT EXISTS saves(slot INTEGER PRIMARY KEY, data TEXT NOT NULL)").map_err(|e|e.to_string())?;
 Ok(db)
}
#[tauri::command]
fn read_slot(app:tauri::AppHandle,slot:u8)->Result<Option<String>,String>{
 use rusqlite::OptionalExtension;
 database(&app)?.query_row("SELECT data FROM saves WHERE slot=?1",[slot],|row| row.get(0)).optional().map_err(|e|e.to_string())
}
#[tauri::command]
fn write_slot(app:tauri::AppHandle,slot:u8,data:String)->Result<(),String>{
 if !(1..=3).contains(&slot)||data.len()>65536{return Err("slot".into())}
 database(&app)?.execute("INSERT OR REPLACE INTO saves VALUES (?1,?2)",params![slot,data]).map_err(|e|e.to_string())?;
 Ok(())
}
#[tauri::command]
fn export_save(app:tauri::AppHandle,data:String)->Result<String,String>{
 use std::io::Write;
 if data.len()>65536{return Err("size".into())}
 let dir=app.path().download_dir().map_err(|e|e.to_string())?;
 let file=format!("EKUMI-{}.json",std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap_or_default().as_millis());
 let mut f=std::fs::OpenOptions::new().write(true).create_new(true).open(dir.join(&file)).map_err(|e|e.to_string())?;
 f.write_all(data.as_bytes()).map_err(|e|e.to_string())?;
 Ok(file)
}
#[tauri::command]
fn export_photo(app:tauri::AppHandle,data:Vec<u8>)->Result<String,String>{
 use std::io::Write;
 if data.len()>12*1024*1024 || !data.starts_with(b"\x89PNG\r\n\x1a\n"){return Err("PNG".into())}
 let dir=app.path().download_dir().map_err(|e|e.to_string())?;
 let file=format!("EKUMI-{}.png",std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap_or_default().as_millis());
 let mut f=std::fs::OpenOptions::new().write(true).create_new(true).open(dir.join(&file)).map_err(|e|e.to_string())?;
 f.write_all(&data).map_err(|e|e.to_string())?;
 Ok(file)
}
fn main(){tauri::Builder::default().invoke_handler(tauri::generate_handler![read_slot,write_slot,export_save,export_photo]).run(tauri::generate_context!()).expect("EKUMI");}
