import * as T from 'three';

// Independent procedural geometry. Joint names are an interface to the existing
// CC0-derived sword choreography. No upstream GLB mesh or images are read.
const mesh=(g,c)=>new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.63,metalness:.22}));
const part=(o,g,c,x=0,y=0,z=0)=>{const m=mesh(g,c);m.position.set(x,y,z);o.add(m);return m};
function fighter(bank,enemy) {
  const scene=new T.Group(), bones={};
  const add=(name,parent,x,y,z)=>{const b=new T.Bone();b.name=name;b.position.set(x,y,z);(bones[parent]||scene).add(b);return bones[name]=b};
  add('Hips',null,0,.46,0); add('Spine','Hips',0,.09,0);add('Spine1','Spine',0,.10,0);add('Spine2','Spine1',0,.09,0);add('Neck','Spine2',0,.09,0);add('Head','Neck',0,.06,0);
  for(const [side,d] of [['Left',1],['Right',-1]]){
    const b=(joint,parent,x,y,z)=>add(side+joint,bones[side+parent]?side+parent:parent,x,y,z);
    b('Shoulder','Spine2',d*.065,.035,0);b('Arm','Shoulder',d*.074,0,0);b('ForeArm','Arm',d*.125,0,0);b('Hand','ForeArm',d*.114,0,0);
    for (const [i,f] of ['Index','Middle','Ring','Pinky','Thumb'].entries()){
      b('Hand'+f+'1','Hand',d*.034,0,(i-2)*.012);b('Hand'+f+'2','Hand'+f+'1',d*.017,0,0);b('Hand'+f+'3','Hand'+f+'2',d*.013,0,0);
    }
    b('UpLeg','Hips',d*.071,-.021,0);b('Leg','UpLeg',0,-.205,0);b('Foot','Leg',0,-.181,0);b('ToeBase','Foot',0,-.02,.064);
  }
  for(const name of bank.bones) if(!bones[name]) throw Error('Missing joint '+name);
  scene.updateMatrixWorld(true);
  const geos=[], names=Object.keys(bones), p=[],n=[],uv=[],si=[],sw=[];
  const addPart=(name,geo,x,y,z,color)=>{
    geo.translate(x,y,z).applyMatrix4(bones[name].matrixWorld); if(geo.index)geo=geo.toNonIndexed();
    const attrs=geo.attributes;const index=names.indexOf(name);
    for(let i=0;i<attrs.position.count;i++){p.push(attrs.position.getX(i),attrs.position.getY(i),attrs.position.getZ(i));n.push(attrs.normal.getX(i),attrs.normal.getY(i),attrs.normal.getZ(i));const c=new T.Color(color);geos.push(c.r,c.g,c.b);uv.push(attrs.uv?.getX(i)||0,attrs.uv?.getY(i)||0);si.push(index,0,0,0);sw.push(1,0,0,0);}
  };
  const steel=enemy?0x344961:0x355967,cloth=enemy?0x702c24:0x175954,gold=enemy?0xaa7651:0xca9d50;
  const box=(j,w,h,d,x,y,z,c)=>addPart(j,new T.BoxGeometry(w,h,d),x,y,z,c);
  box('Hips',.236,.24,.128,0,-.048,0,cloth);box('Spine1',.265,.235,.14,0,.01,0,steel);
  box('Spine1',.268,.042,.151,0,-.077,0,gold);box('Spine2',.208,.054,.165,0,0,0,gold);
  addPart('Head',new T.IcosahedronGeometry(.105,0),0,.033,0,steel);box('Head',.132,.057,.045,0,.04,.09,gold);box('Head',.091,.016,.012,0,.043,.115,enemy?0x4a131e:0x6aced5);
  for(const [s,d] of [['Left',1],['Right',-1]]){
    addPart(s+'Arm',new T.IcosahedronGeometry(.061,0),d*.018,0,0,gold);
    box(s+'Arm',.127,.075,.081,d*.058,0,0,steel);box(s+'ForeArm',.110,.066,.064,d*.047,0,0,cloth);box(s+'Hand',.075,.05,.055,d*.021,0,0,gold);
    box(s+'UpLeg',.087,.216,.096,0,-.096,0,cloth);box(s+'Leg',.073,.171,.075,0,-.082,0,steel);box(s+'Foot',.082,.061,.135,0,-.022,.039,gold);
  }
  const g=new T.BufferGeometry();for(const [key,a,size] of [['position',p,3],['normal',n,3],['color',geos,3],['uv',uv,2],['skinWeight',sw,4]])g.setAttribute(key,new T.Float32BufferAttribute(a,size));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));
  const body=new T.SkinnedMesh(g,new T.MeshStandardMaterial({vertexColors:true,metalness:.23,roughness:.56}));body.frustumCulled=false;body.castShadow=body.receiveShadow=true;scene.add(body);body.bind(new T.Skeleton(Object.values(bones)));
  const tracks=(name,dt,step)=>{
    const times=[0,dt/4,dt/2,dt*3/4,dt],out=[];
    for(const [side,mul] of [['Left',1],['Right',-1]])for(const joint of ['Arm','ForeArm','UpLeg','Leg']){
      const lower=/Leg/.test(joint),base=lower?0:-mul*(joint==='Arm'?.96:.14),motion=step*(lower?1:.65),axis=new T.Vector3(lower?1:0,0,lower?0:1);
      const values=times.flatMap((_,i)=>new T.Quaternion().setFromAxisAngle(axis,base+mul*Math.sin(i*Math.PI*.5)*motion).toArray());
      out.push(new T.QuaternionKeyframeTrack(`${side}${joint}.quaternion`,times,values));
    }
    return new T.AnimationClip(name,dt,out);
  };
  const animations=[tracks('idle',2,.035),tracks('walk',1.06,.56),tracks('run',.72,.84),tracks('run_upstairs',.69,.72),tracks('bow',6,.085),tracks('defeat_02',4.3,.057),tracks('cast_a_spell',4,.20)];
  return {scene,animations};
}
function prop(id){
  const name=id.split('.')[0],roots=new T.Group(),stone=0x64748e,gold=0xa78350;
  if(name==='bell') {
    const points=[[.05,.98],[.19,.89],[.23,.70],[.25,.43],[.38,.17],[.38,.12],[.32,.10],[.26,.19]].map(([x,y])=>new T.Vector2(x,y));
    part(roots,new T.LatheGeometry(points,28),gold);part(roots,new T.SphereGeometry(.058,10,7),0xd6a85f,0,.09,0);
  } else if(name==='dawn'||name==='dusk'){
    const hue=name==='dusk'?0xd1573e:0x63b7c9;
    part(roots,new T.BoxGeometry(.105,.67,.04),hue,0,.57,0);
    part(roots,new T.ConeGeometry(.071,.17,4),hue,0,.99,0).rotation.y=Math.PI/4;
    part(roots,new T.BoxGeometry(.32,.055,.10),gold,0,.21,0);
    part(roots,new T.CylinderGeometry(.038,.043,.21,8),0x293748,0,.105,0);
  } else if(name==='matron'||name==='sentinel'){
    const big=name==='matron',body=part(roots,new T.IcosahedronGeometry(big?.25:.18,1),0xd59c6a,0,.36,0);body.scale.set(.85,1.33,.74);
    for(const d of [-1,1]){const wing=part(roots,new T.ConeGeometry(big?.28:.19,big?.9:.63,4),0x875756,d*(big?.26:.2),.39,-.06);wing.rotation.z=-d*1.05;}
    part(roots,new T.OctahedronGeometry(.13),gold,0,.63,.04);
  } else if(name==='crag'){
    const rock=part(roots,new T.DodecahedronGeometry(.49,0),stone,0,.38,0);rock.scale.set(.87,.91,.81);rock.rotation.y=.53;
  } else {
    if(name==='gate'){
      for(const d of [-1,1]) {
        part(roots,new T.BoxGeometry(.13,.082,.29),stone,d*.41,.041,0);
        part(roots,new T.BoxGeometry(.082,.89,.18),stone,d*.41,.45,0);
        part(roots,new T.BoxGeometry(.16,.10,.28),gold,d*.41,.84,0);
      }
      part(roots,new T.BoxGeometry(.99,.074,.28),gold,0,.94,0);
      part(roots,new T.BoxGeometry(.86,.09,.22),0x283d59,0,.883,0);
    } else {
      part(roots,new T.BoxGeometry(.51,.11,.48),stone,0,.055,0);
      part(roots,new T.CylinderGeometry(.21,.28,.58,6),stone,0,.42,0);
      part(roots,new T.ConeGeometry(.41,.30,6),name==='tower'?0x283d59:gold,0,.82,0);
      part(roots,new T.OctahedronGeometry(.095),gold,0,1.02,0);
    }
  }
  roots.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return {scene:roots,animations:[]};
}
export function localModel(id,motions){return id==='runner'||id==='warden'?fighter(motions[id],id==='warden'):prop(id)}
