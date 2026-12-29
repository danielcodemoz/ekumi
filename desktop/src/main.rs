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
fn read_slot(app:tauri::AppHandle,slot:u8,previous:Option<bool>)->Result<Option<String>,String>{
 use rusqlite::OptionalExtension;
 if !(1..=3).contains(&slot){return Err("slot".into())}
 // Positive keys retain compatibility with the original portable database.
 let key=if previous.unwrap_or(false){-i32::from(slot)}else{i32::from(slot)};
 database(&app)?.query_row("SELECT data FROM saves WHERE slot=?1",[key],|row| row.get(0)).optional().map_err(|e|e.to_string())
}
#[tauri::command]
fn write_slot(app:tauri::AppHandle,slot:u8,data:String,expected:Option<String>,backup:bool)->Result<(),String>{
 use rusqlite::{OptionalExtension,TransactionBehavior};
 if !(1..=3).contains(&slot)||data.len()>65536{return Err("slot".into())}
 let mut db=database(&app)?;
 let tx=db.transaction_with_behavior(TransactionBehavior::Immediate).map_err(|e|e.to_string())?;
 let current:Option<String>=tx.query_row("SELECT data FROM saves WHERE slot=?1",[slot],|row| row.get(0)).optional().map_err(|e|e.to_string())?;
 if current!=expected{return Err("stale44".into())}
 if backup {
     if let Some(old)=current {
         tx.execute("INSERT OR REPLACE INTO saves VALUES (?1,?2)",params![-i32::from(slot),old]).map_err(|e|e.to_string())?;
     }
 }
 tx.execute("INSERT OR REPLACE INTO saves VALUES (?1,?2)",params![slot,data]).map_err(|e|e.to_string())?;
 tx.commit().map_err(|e|e.to_string())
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
