// Keep one draw per block. Cull individual static cubes in world space,
// preserving instance order, local transforms, colour and all shadow casters.
const blocks90=new WeakMap(),drawn90=[]
function block90(m){
 const n=m.count,part=new T.InstancedMesh(cube,mat,n)
 part.frustumCulled=false;part.visible=false;part.matrixAutoUpdate=false
 part.instanceMatrix.setUsage(T.DynamicDrawUsage)
 part.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
 const cache={part,n,box:new Float32Array(6*n),mask:new Uint8Array(n),matrix:new T.Matrix4(),version:-1,colour:-1,origin:new T.Vector3(),view:new T.Frustum()}
 blocks90.set(m,cache)
 // Layers are independent of the parent. Hidden by default in photos, rooms and shadow passes.
 m.add(part)
 function release(){
  m.removeEventListener('dispose',release)
  m.removeEventListener('removed',release)
  blocks90.delete(m);part.removeFromParent();part.dispose()
 }
 m.addEventListener('dispose',release)
 m.addEventListener('removed',release)
 return cache
}
function prepare90(m,c){
 const world=new T.Matrix4(),mats=m.instanceMatrix.array,b=c.box
 for(let i=0;i<m.count;i++){
  world.fromArray(mats,16*i).premultiply(m.matrix)
  const a=world.elements
  for(let k=0;k<3;k++){
   b[6*i+k]=a[12+k]
   b[6*i+3+k]=.5*(Math.abs(a[k])+Math.abs(a[k+4])+Math.abs(a[k+8]))+.02
  }
 }
 c.matrix.copy(m.matrix);c.version=m.instanceMatrix.version;c.n=m.count
}
// Reuse a padded frustum for small camera movements. For a point at
// distance r from the reference camera, a plane can move by at most
// .35 + .025*r while both tests below hold (including changes in FOV).
function stable90(c){
 for(let i=0;i<6;i++){
  const a=c.view.planes[i],b=clip65.planes[i]
  if(a.normal.distanceToSquared(b.normal)>.025*.025||
   Math.abs(a.distanceToPoint(c.origin)-b.distanceToPoint(c.origin))>.35)return false
 }
 return true
}
function narrow90(m){
 if(m.geometry!==cube||m.material!==mat||m.count<96||!m.instanceColor||m.instanceColor.usage!==T.StaticDrawUsage)return
 const c=blocks90.get(m)||block90(m)
 const {part}=c
 if(m.count>part.instanceMatrix.count)return
 const moved=c.version!==m.instanceMatrix.version||c.n!==m.count||!c.matrix.equals(m.matrix)
 if(moved)prepare90(m,c)
 if(moved||c.colour!==m.instanceColor.version||!stable90(c))refresh90(m,c,moved)
 if(part.count===m.count)return
 hidden65.push(m);m.layers.disable(0)
 if(!part.count)return
 part.renderOrder=m.renderOrder;part.receiveShadow=m.receiveShadow
 drawn90.push(part);part.visible=true
}
function refresh90(m,c,moved){
 const {part,mask,box,origin}=c
 origin.copy(camera.position);c.view.copy(clip65)
 let dirty=moved||c.colour!==m.instanceColor.version
 const planes=clip65.planes
 for(let i=0,j=0;i<m.count;i++,j+=6){
  const x=Math.abs(box[j]-origin.x)+box[j+3]
  const y=Math.abs(box[j+1]-origin.y)+box[j+4]
  const z=Math.abs(box[j+2]-origin.z)+box[j+5]
  const margin=.351+.025*Math.sqrt(x*x+y*y+z*z)
  let keep=1
  for(let k=0;k<6;k++){
   const {normal:v,constant:d}=planes[k]
   if(v.x*box[j]+v.y*box[j+1]+v.z*box[j+2]+d+
      Math.abs(v.x)*box[j+3]+Math.abs(v.y)*box[j+4]+Math.abs(v.z)*box[j+5]< -margin){
    keep=0;break
   }
  }
  if(keep!==mask[i]){mask[i]=keep;dirty=true}
 }
 if(dirty){
  c.colour=m.instanceColor.version
  const a=part.instanceMatrix,b=part.instanceColor
  let count=0
  for(let i=0;i<m.count;i++)if(mask[i]){
   a.copyAt(count,m.instanceMatrix,i);b.copyAt(count,m.instanceColor,i);count++
  }
  part.count=count
  for(const attr of [a,b]){
   attr.clearUpdateRanges()
   if(count){attr.addUpdateRange(0,count*attr.itemSize);attr.needsUpdate=true}
  }
 }
}
