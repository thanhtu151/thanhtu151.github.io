// Cây thông 3D đứng trên bàn qua camera. Chỉ tải thư viện 3D khi có người bấm vào.
{
const {P,$,Q,ve,cur}=window.NOEL;
document.body.insertAdjacentHTML('beforeend',`<dialog id="ban" aria-label="Cây thông trên bàn"><video id="cam" playsinline muted autoplay></video><canvas id="ba"></canvas>
<div id="vao"><h2>Mời cây thông ra bàn</h2><p>Chĩa điện thoại vào mặt bàn, cây thông mang tên bạn sẽ nhảy ra.</p><button class="go" id="mocam" type="button">Bật camera</button><button class="phu go" id="kocam" type="button">Không dùng camera</button><small>Hình camera chỉ hiện trên máy bạn, không gửi đi đâu.</small></div>
<div id="tay" aria-hidden="true" hidden><i></i><svg viewBox="0 0 64 76"><path d="M20 5c4 0 7 3 7 7v20c1-2 3-3 5-3 3 0 5 2 6 4 1-1 3-2 5-2 3 0 5 2 6 4 5-2 9 1 9 6v14c0 11-8 18-19 18h-5c-7 0-11-3-15-9L7 47c-2-4-1-7 2-9 2-1 5 0 7 3V12c0-4 1-7 4-7z" fill="#f7f0e3" stroke="#430b17" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 35v11M49 37v9M27 32v13" stroke="#430b17" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></div><p id="nhac" role="status"></p><button id="tat" type="button" aria-label="Đóng">×</button>
<div id="dk" hidden><button class="phu" id="lay" type="button">Đặt lại</button><button id="laccay" type="button">Lắc cây để rút quẻ</button><button class="phu" id="chup" type="button">Chụp ảnh</button><button class="go" id="sanghat" type="button" hidden>Dàn đồng ca</button></div>
<div id="xem" hidden><img id="anhban" alt="Ảnh cây thông trên bàn"><div><button class="go" id="luuban" type="button">Lưu ảnh</button><button class="phu" id="chuplai" type="button">Chụp lại</button></div><small>Nút lưu không chạy thì nhấn giữ vào ảnh.</small></div></dialog>`);
const CDN=['https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js','https://unpkg.com/three@0.147.0/build/three.min.js'];
const nap=u=>new Promise((ok,loi)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=loi;document.head.append(s)});
const tai=async()=>{for(const u of CDN){if(window.THREE)return;try{await nap(u)}catch{}}if(!window.THREE)throw 1};
let hennoi;const noi=t=>{$('nhac').textContent=t;clearTimeout(hennoi);if(t)hennoi=setTimeout(()=>{$('nhac').textContent=''},9000)};
let T,may,canh,mat,cay,than,bong,tuyet,den=[],the=null,luong=null,chay=0,ten='',tep=null;
let huong=null,yaw0=0,cao=.45,co=1,xoay=0,t0=0,lacluc=-9,theluc=0,chi=false,dakeo=false,nhackeo=false,keo0=0,go0=0,lech=0;

// Đọc đường SVG tuyệt đối (M L H V C Q Z) thành hình phẳng của three.js
function hinh(d){
  const s=new T.Shape();let x=0,y=0;const X=v=>v-200,Y=v=>468-v;
  for(const [,c,a] of d.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/g)){const n=(a.match(/-?[\d.]+/g)||[]).map(Number),k={M:2,L:2,H:1,V:1,C:6,Q:4,Z:9}[c];
    for(let i=0;i+k<=n.length;i+=k){const v=n.slice(i,i+k);
      if(c==='H')x=v[0];else if(c==='V')y=v[0];else{x=v[k-2];y=v[k-1]}
      if(c==='M')s.moveTo(X(x),Y(y));else if(c==='C')s.bezierCurveTo(X(v[0]),Y(v[1]),X(v[2]),Y(v[3]),X(x),Y(y));else if(c==='Q')s.quadraticCurveTo(X(v[0]),Y(v[1]),X(x),Y(y));else s.lineTo(X(x),Y(y))}}
  return s;
}
function dung(){
  T=window.THREE;
  may=new T.WebGLRenderer({canvas:$('ba'),alpha:true,antialias:true});may.setPixelRatio(Math.min(devicePixelRatio,2));may.outputEncoding=T.sRGBEncoding;
  canh=new T.Scene();mat=new T.PerspectiveCamera(58,1,.01,20);mat.rotation.order='YXZ';canh.add(mat);
  canh.add(new T.HemisphereLight(0xffffff,0xb8a08c,.95));const nang=new T.DirectionalLight(0xfff4e0,.9);nang.position.set(-1,2,1.6);canh.add(nang);
  const mau=m=>new T.Color(m).convertSRGBToLinear(),son=(m,them)=>new T.MeshStandardMaterial({color:mau(m),roughness:.48,...them});
  const xanh=son('#2f7d5b'),do_=son('#d23645'),doth=son('#a92534'),kem=son('#f7f0e3'),den_=son('#241b1f',{roughness:.2}),trang=new T.MeshBasicMaterial({color:'#fff'});
  cay=new T.Group();than=new T.Group();const hop=new T.Group();cay.add(than,hop);cay.hop=hop;canh.add(cay);
  const day=(d,sau,vat,m,vao)=>{const g=new T.ExtrudeGeometry(hinh(d),{depth:sau,bevelThickness:vat,bevelSize:vat*.75,bevelOffset:-vat*.75,bevelSegments:6,curveSegments:16});g.translate(0,0,-sau/2);const o=new T.Mesh(g,m);vao.add(o);return o};
  const cau=(x,y,z,r,m,sx=1,sy=1,sz=1,vao=than)=>{const o=new T.Mesh(new T.SphereGeometry(r,24,16),m);o.position.set(x-200,468-y,z);o.scale.set(sx,sy,sz);vao.add(o);return o};
  const ong=(a,r,m,z)=>{const c=new T.QuadraticBezierCurve3(...[0,2,4].map(i=>new T.Vector3(a[i]-200,468-a[i+1],z)));than.add(new T.Mesh(new T.TubeGeometry(c,16,r,10),m));for(const i of [0,4])cau(a[i],a[i+1],z,r,m)};
  day('M152 118C150 150 128 168 122 190Q118 204 108 214C94 232 88 246 84 262Q80 276 70 286C54 306 46 322 48 338Q50 354 74 354H326Q350 354 352 338C354 322 346 306 330 286Q320 276 316 262C312 246 306 232 292 214Q282 204 278 190C272 168 250 150 248 118Z',34,16,xanh,than);
  day('M140 116C138 62 168 44 204 46C246 50 262 78 276 104L250 116Z',36,17,do_,than);
  const vien=new T.Mesh(new T.CapsuleGeometry(17,116,8,20),kem);vien.rotation.z=Math.PI/2;vien.scale.z=2.4;vien.position.set(-3,353,0);than.add(vien);cau(279,108,8,23,kem);
  for(const a of [[116,212,138,216,150,204],[284,212,264,217,252,206],[66,304,90,312,106,298],[334,304,312,312,296,298]])ong(a,8,kem,33);
  for(const x of [172,228]){cau(x,246,32,10,den_,1,1.3,.6);cau(x+3,241,38,3.6,trang)}
  ong([187,257,200,271,213,257],3.2,den_,34);
  den=[[178,160],[222,160],[158,190],[200,188],[242,190],[132,238],[268,238],[112,268],[288,268],[108,288],[150,290],[200,296],[250,290],[292,288],[78,332],[138,328],[200,334],[262,328],[322,332]].map(([x,y],i)=>cau(x,y,33,7.5,son('#ffd76a',{emissive:mau(i%3?'#ffb52e':'#ff5a4a'),emissiveIntensity:.6})));
  day('M180 340H220V400H180Z',26,5,doth,than);
  day('M146 396H254V468H146Z',74,9,do_,hop);day('M137 380H263V408H137Z',86,8,kem,hop);
  cau(182,392,52,18,do_,1.15,.75,.5,hop);cau(218,392,52,18,do_,1.15,.75,.5,hop);cau(200,392,56,8,doth,1,1,.8,hop);
  const b=document.createElement('canvas');b.width=512;b.height=280;cay.bien=new T.CanvasTexture(b);cay.bien.encoding=T.sRGBEncoding;cay.bang=b;
  const nh=new T.Mesh(new T.PlaneGeometry(98,53.6),new T.MeshBasicMaterial({map:cay.bien,transparent:true}));nh.position.set(0,33,46.6);hop.add(nh);
  const g=document.createElement('canvas');g.width=g.height=128;const x=g.getContext('2d'),r=x.createRadialGradient(64,64,8,64,64,64);r.addColorStop(0,'rgba(20,8,12,.55)');r.addColorStop(1,'rgba(20,8,12,0)');x.fillStyle=r;x.fillRect(0,0,128,128);
  bong=new T.Mesh(new T.PlaneGeometry(330,210),new T.MeshBasicMaterial({map:new T.CanvasTexture(g),transparent:true,depthWrite:false}));bong.rotation.x=-Math.PI/2;bong.position.y=.5;cay.add(bong);
  // Tuyết rơi quanh cây
  const tron=document.createElement('canvas');tron.width=tron.height=32;const tx=tron.getContext('2d');tx.fillStyle='#fff';tx.arc(16,16,14,0,7);tx.fill();
  const n=90,p=new Float32Array(n*3);for(let i=0;i<n*3;i+=3){p[i]=(Math.random()-.5)*1.1;p[i+1]=Math.random()*.9;p[i+2]=(Math.random()-.5)*.9}
  const tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(p,3));tuyet=new T.Points(tg,new T.PointsMaterial({color:'#fff',size:.011,transparent:true,opacity:.9,depthWrite:false,map:new T.CanvasTexture(tron)}));canh.add(tuyet);
}
async function vietten(){
  await document.fonts.load('800 90px "Baloo 2"',ten).catch(()=>{});
  const x=cay.bang.getContext('2d');let c=190;x.clearRect(0,0,512,280);x.textAlign='center';x.fillStyle='#f7f0e3';do x.font='800 '+c+'px "Baloo 2",sans-serif';while(x.measureText(ten).width>480&&(c-=6));x.fillText(ten,256,150+c*.32);cay.bien.needsUpdate=true;
}
function khung(){const w=$('ban').clientWidth,h=$('ban').clientHeight;may.setSize(w,h,false);mat.aspect=w/h;mat.fov=w<h?62:46;mat.updateProjectionMatrix()}
// Hướng máy: cây đứng yên trong không gian khi xoay điện thoại
const nghiengmay=e=>{if(e.beta!=null&&e.gamma!=null)huong=e};
const donvi=Math.PI/180;
function nhin(){
  if(!huong){mat.rotation.set(-.5,0,0);return}
  const e=new T.Euler(huong.beta*donvi,(huong.alpha||0)*donvi,-huong.gamma*donvi,'YXZ');
  const goc=(screen.orientation?.angle??window.orientation??0)*donvi;
  mat.quaternion.setFromEuler(e).multiply(new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-goc));
}
// Bắn tia từ điểm chạm xuống mặt bàn ảo cách máy 45 cm
function datcay(nx=0,ny=-.42){
  nhin();mat.updateMatrixWorld();
  const v=new T.Vector3(nx,ny,.5).unproject(mat).sub(mat.position).normalize(),ngang=Math.hypot(v.x,v.z)||1e-3;
  const xa=Math.min(1.05,Math.max(.34,v.y<-.05?cao*ngang/-v.y:1.05));
  cay.position.set(v.x/ngang*xa,-cao,v.z/ngang*xa);yaw0=Math.atan2(-cay.position.x,-cay.position.z);
}
const nay=t=>t<=0?0:t>=1?1:1+2**(-9*t)*Math.sin((t*9-.75)*2.1)*-1;
// Cây vừa ra thì bàn tay kéo cây qua lại kèm một dòng nhắc; kéo thử xong hoặc sau 4,5 giây thì tới bàn tay gõ
function hetkeo(a){dakeo=true;go0=a+.4;if(nhackeo)noi('')}
// Bàn tay gõ vào cây, cây rung nhẹ theo nhịp gõ, để người xem tự hiểu là chạm vào cây
function chitay(a){
  lech=0;const k=a-keo0;
  if(chi&&!dakeo&&k>0){
    if(!nhackeo){nhackeo=true;noi(matchMedia('(pointer:coarse)').matches?'Kéo để dời, chụm hai ngón để phóng to':'Kéo để dời, lăn chuột để phóng to')}
    if(k>4.5)hetkeo(a);
  }
  const keo=chi&&nhackeo&&!dakeo&&!ngon.size,g=chi&&dakeo&&a>go0&&!ngon.size?(a-go0)%1.9:-1;$('tay').hidden=g<0&&!keo;if(g<0&&!keo)return 0;
  if(keo)lech=Math.sin(k*2.8)*70*Math.min(1,k*2,(4.5-k)*2);
  mat.updateMatrixWorld();cay.updateMatrixWorld();const v=cay.localToWorld(new T.Vector3(70+lech,215,40)).project(mat),go=keo?1:Math.max(0,1-Math.abs(g-.6)/.28),s=g-.6;
  $('tay').style.transform='translate('+(v.x+1)/2*$('ban').clientWidth+'px,'+(1-v.y)/2*$('ban').clientHeight+'px)';
  $('tay').lastChild.style.transform='translate('+(1-go)*16+'px,'+(1-go)*20+'px) scale('+(1-go*.12)+')';
  const o=$('tay').firstChild.style;o.opacity=keo?.9:s>0&&s<.7?1-s/.7:0;o.transform='scale('+(keo?.6:.3+Math.max(0,s)*1.9)+')';
  return s>0&&s<.8?Math.sin(s*28)*.075*(1-s/.8):0;
}
function ve1(ms){
  chay=requestAnimationFrame(ve1);const t=ms/1000;nhin();
  const a=t-t0,l=t-lacluc,r=l<1.1?Math.sin(l*34)*.17*(1-l/1.1):chitay(a);
  cay.scale.setScalar(.3/468*co);cay.rotation.set(0,yaw0+xoay+Math.sin(t*.9)*.2,0);
  cay.hop.scale.setScalar(Math.max(.001,nay(a/.7)));cay.hop.rotation.z=-r*.5;
  const m=Math.max(.001,nay((a-.6)/1));than.scale.set(m,m*(1+Math.sin(t*2.6)*.012),m);than.position.y=70*(1-m)+(l<1.1?Math.abs(Math.sin(l*12))*16*(1-l/1.1):0);than.rotation.z=r;than.position.x=cay.hop.position.x=bong.position.x=lech;
  bong.scale.setScalar(Math.min(1,a+.01));den.forEach((d,i)=>d.material.emissiveIntensity=.35+.65*Math.max(0,Math.sin(t*3+i*1.7)));
  tuyet.position.copy(cay.position);const p=tuyet.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-.0016;if(y<0)y=.9;p.setY(i,y)}p.needsUpdate=true;
  if(the){ // quẻ bay từ hộp quà lên phía trên cây rồi quay mặt về người xem
    const k=Math.min(1,Math.max(0,(t-theluc)/1.3)),e=1-(1-k)**3,h=2*Math.tan(mat.fov*donvi/2)*.5,w=h*mat.aspect;
    const dau=mat.worldToLocal(cay.localToWorld(new T.Vector3(0,40,60))),rong=Math.min(w*.5,h*.3);
    const cuoi=new T.Vector3(0,h*.5-rong*.625-h*.085+Math.sin(t*1.6)*.003,-.5);
    the.position.lerpVectors(dau,cuoi,e);the.position.y+=Math.sin(e*Math.PI)*.03;the.scale.setScalar(Math.max(.001,rong*(.08+.92*e)));the.rotation.set(0,(1-e)*Math.PI*4+Math.sin(t*1.1)*.09,(1-e)*.5);the.visible=k>0;
  }
  may.render(canh,mat);
}
async function laccay(){
  const t=performance.now()/1000;if(!cay||t-lacluc<2.4||t-t0<1.5||!$('xem').hidden)return;lacluc=t;chi=false;$('tay').hidden=true;try{navigator.vibrate?.([50,40,50,40,90])}catch{}
  if(the){mat.remove(the);the.material.map.dispose();the.material.dispose();the.geometry.dispose();the=null}
  const k=window.NOEL.so();noi('');
  const c=await ve(Q[k]);const m=new T.CanvasTexture(c);m.encoding=T.sRGBEncoding;m.anisotropy=4;
  the=new T.Mesh(new T.PlaneGeometry(1,1.25),new T.MeshBasicMaterial({map:m,side:T.DoubleSide,depthTest:false,transparent:true}));the.renderOrder=9;the.visible=false;mat.add(the);theluc=Math.max(performance.now()/1000,t+.85);
  $('sanghat').hidden=false;$('ba').setAttribute('role','img');$('ba').setAttribute('aria-label',Q[k].join('. '));
}
async function batdau(coCam){
  $('mocam').disabled=$('kocam').disabled=true;$('mocam').textContent='Đang gọi cây thông…';
  const cd=window.DeviceMotionEvent?.requestPermission;let xin=null;
  if(matchMedia('(pointer:coarse)').matches){xin=cd?DeviceMotionEvent.requestPermission().catch(()=>''):Promise.resolve('granted')}
  let hong=false;const cam=coCam?(navigator.mediaDevices?.getUserMedia?navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}}):Promise.reject(1)).then(s=>{if(!$('ban').open){s.getTracks().forEach(x=>x.stop());return}luong=s;$('cam').srcObject=s;$('cam').hidden=false;$('cam').play().catch(()=>{});$('ban').classList.add('cocam')}).catch(()=>{hong=true}):null;
  try{await tai();if(!may)dung()}catch{$('mocam').disabled=$('kocam').disabled=false;$('ban').close();$('rut').click();$('moi').textContent='Máy này không mở được cây 3D, bạn rút quẻ ở đây nha.';return}
  if(!$('ban').open)return;
  if(xin){await xin;addEventListener('deviceorientation',nghiengmay);addEventListener('devicemotion',lacmay)}
  if(cam)await cam;
  if(!$('ban').open)return;
  await vietten();$('vao').hidden=true;$('dk').hidden=false;khung();co=1;xoay=0;await new Promise(r=>setTimeout(r,120));datcay();t0=performance.now()/1000;chi=true;dakeo=nhackeo=false;keo0=hong?6.5:1.6;cancelAnimationFrame(chay);chay=requestAnimationFrame(ve1);
  noi(hong?'Không mở được camera ở đây nên cây đứng trong tuyết. Muốn thấy trên bàn thì mở trang bằng Safari hoặc Chrome.':'');
}
let cu=null;const lacmay=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;if(cu&&Math.abs(a.x-cu.x)+Math.abs(a.y-cu.y)+Math.abs(a.z-cu.z)>24)laccay();cu={x:a.x,y:a.y,z:a.z}};
function dong(){
  chi=false;$('tay').hidden=$('sanghat').hidden=true;  cancelAnimationFrame(chay);chay=0;luong?.getTracks().forEach(x=>x.stop());luong=null;$('cam').srcObject=null;$('cam').hidden=true;$('ban').classList.remove('cocam');huong=null;removeEventListener('deviceorientation',nghiengmay);removeEventListener('devicemotion',lacmay);
  if(the){mat.remove(the);the=null}$('vao').hidden=false;$('dk').hidden=$('xem').hidden=true;$('mocam').disabled=$('kocam').disabled=false;$('mocam').textContent='Bật camera';noi('');
}
$('goi').addEventListener('click',()=>{ten=P[cur()][0];dong();$('ban').showModal()});
$('mocam').addEventListener('click',()=>batdau(true));$('kocam').addEventListener('click',()=>batdau(false));
$('tat').addEventListener('click',()=>$('ban').close());$('ban').addEventListener('close',dong);
$('sanghat').addEventListener('click',window.NOEL.nghe);$('laccay').addEventListener('click',laccay);$('lay').addEventListener('click',()=>{co=1;xoay=0;datcay()});
addEventListener('resize',()=>{if(chay)khung()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('ban').open)$('ban').close()});
// Một ngón kéo cây, hai ngón phóng to và xoay, chạm nhanh để lắc
const ngon=new Map();let di=false,goc=null;
const haingon=()=>{const [a,b]=[...ngon.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),g:Math.atan2(b.y-a.y,b.x-a.x)}};
$('ba').addEventListener('pointerdown',e=>{if(!chay)return;$('ba').setPointerCapture(e.pointerId);ngon.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});if(ngon.size===1)di=false;if(ngon.size===2){di=true;goc={...haingon(),co,xoay}}});
$('ba').addEventListener('pointermove',e=>{const n=ngon.get(e.pointerId);if(!n)return;n.x=e.clientX;n.y=e.clientY;
  if(ngon.size===2){const h=haingon();co=Math.min(2.6,Math.max(.35,goc.co*h.d/goc.d));xoay=goc.xoay-(h.g-goc.g);return}
  if(!di&&Math.hypot(n.x-n.x0,n.y-n.y0)<9)return;di=true;if(ngon.size===1&&!goc)datcay(n.x/innerWidth*2-1,1-n.y/innerHeight*2)});
const tha=e=>{const n=ngon.get(e.pointerId);if(!n)return;ngon.delete(e.pointerId);if(!ngon.size){goc=null;if(di&&chi&&!dakeo)hetkeo(performance.now()/1000-t0);if(!di&&e.type==='pointerup')laccay()}};
$('ba').addEventListener('pointerup',tha);$('ba').addEventListener('pointercancel',tha);
$('ba').addEventListener('wheel',e=>{e.preventDefault();co=Math.min(2.6,Math.max(.35,co*(e.deltaY<0?1.08:.92)))},{passive:false});
$('chup').addEventListener('click',async()=>{
  const w=1080,tl=$('ban').clientHeight/$('ban').clientWidth,h=Math.round(w*tl),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),v=$('cam');
  if(luong&&v.videoWidth){const k=Math.max(w/v.videoWidth,h/v.videoHeight),a=v.videoWidth*k,b=v.videoHeight*k;x.drawImage(v,(w-a)/2,(h-b)/2,a,b)}
  else{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#430b17');g.addColorStop(.62,'#7a1d2e');g.addColorStop(.63,'#f7f0e3');g.addColorStop(1,'#d9cfbd');x.fillStyle=g;x.fillRect(0,0,w,h)}
  may.render(canh,mat);x.drawImage($('ba'),0,0,w,h);
  x.fillStyle='rgba(67,11,23,.82)';x.fillRect(0,h-92,w,92);x.fillStyle='#f7f0e3';x.textAlign='center';x.font='700 44px "Baloo 2",sans-serif';x.fillText('Cây thông của '+ten+', Noel 2026',w/2,h-32);
  $('anhban').src=c.toDataURL('image/jpeg',.92);tep=null;c.toBlob(b=>{if(b)tep=new File([b],'cay-thong-tren-ban.jpg',{type:'image/jpeg'})},'image/jpeg',.92);$('xem').hidden=false;
});
$('chuplai').addEventListener('click',()=>{$('xem').hidden=true});
$('luuban').addEventListener('click',()=>window.NOEL.luu(tep,$('anhban').src,'cay-thong-tren-ban.jpg'));
}
