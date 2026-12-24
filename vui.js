// Dàn đồng ca cây thông và quẻ vui 2027. Dùng dữ liệu từ index.html qua window.NOEL.
{
const {P,$,flakes,cur}=window.NOEL;

const cay=`<path d="M52 128h16v16H52z" fill="#a92534"/><path d="M42 40C40 62 26 66 22 84 14 94 6 104 6 118q0 12 12 12h84q12 0 12-12c0-14-8-24-16-34C94 66 80 62 78 40z" fill="#2f7d5b"/><path d="M78 40C80 62 94 66 98 84c8 10 16 20 16 34q0 12-12 12H88C100 104 74 80 72 40z" fill="#1a4d37"/><path d="M36 40C36 16 48 6 62 7c20 2 24 16 30 28l-12 6z" fill="#d23645"/><rect x="30" y="33" width="58" height="13" rx="6.5" fill="#f7f0e3"/><circle cx="92" cy="37" r="8" fill="#f7f0e3"/><g fill="#ffd76a"><circle cx="38" cy="66" r="4"/><circle cx="78" cy="70" r="4"/><circle cx="24" cy="114" r="4"/><circle cx="94" cy="112" r="4"/><circle cx="60" cy="58" r="4"/></g><g fill="#2b2024"><ellipse cx="46" cy="86" rx="5" ry="6.5"/><ellipse cx="74" cy="86" rx="5" ry="6.5"/></g><circle cx="47.5" cy="83.5" r="2" fill="#fff"/><circle cx="75.5" cy="83.5" r="2" fill="#fff"/>`;
const mieng='<path class="dong" d="M52 96q8 8 16 0" fill="none" stroke="#2b2024" stroke-width="4" stroke-linecap="round"/><g class="mo"><ellipse cx="60" cy="104" rx="10" ry="12" fill="#2b2024"/><ellipse cx="60" cy="111" rx="6" ry="4" fill="#d23645"/></g>';

/* ---- Dàn đồng ca ---- */
$('ca').innerHTML=`<h2>Dàn đồng ca 19 cây thông</h2><p>Bật tiếng lên nha. Mỗi cây một nốt.</p><div id="dai" aria-hidden="true"></div><ul id="san">${P.map((p,i)=>`<li><button class="ca" type="button" data-i="${i}" style="--n:${i%2?4:-4}deg;--s:${100-i*1.2}%"><svg viewBox="0 0 120 144" aria-hidden="true">${cay+mieng}</svg><span>${p[0]}</span></button></li>`).join('')}</ul><div id="nuthat"><button id="boqua" type="button">Bỏ qua</button><button class="phu" id="choilai" type="button" hidden>Chơi lại</button><button class="phu" id="hat" type="button" hidden>Nghe cả dàn</button></div>`;
const cays=[...document.querySelectorAll('.ca')];
let ac,out;
function mo(){
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.78;out.connect(g).connect(ac.destination)}
  if(ac.state!=='running')ac.resume();
}
// Giọng "la": sóng răng cưa đi qua ba dải cộng hưởng của khoang miệng
function giong(midi,t,dai,to=.3){
  const f=440*2**((midi-69)/12),o=ac.createOscillator(),v=ac.createOscillator(),vg=ac.createGain(),e=ac.createGain();
  o.type='sawtooth';o.frequency.value=f;v.frequency.value=5.6;vg.gain.value=f*.009;v.connect(vg).connect(o.frequency);
  for(const [hz,q,g] of [[780,6,1],[1250,8,.6],[2700,9,.22]]){const b=ac.createBiquadFilter(),a=ac.createGain();b.type='bandpass';b.frequency.value=hz;b.Q.value=q;a.gain.value=g*2.4;o.connect(b).connect(a).connect(e)}
  const s=ac.createOscillator(),sg=ac.createGain();s.type='triangle';s.frequency.value=f;sg.gain.value=.55;s.connect(sg).connect(e);
  e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(to,t+.035);e.gain.setValueAtTime(to*.85,t+Math.max(.05,dai-.07));e.gain.linearRampToValueAtTime(0,t+dai);
  e.connect(out);for(const x of [o,v,s]){x.start(t);x.stop(t+dai+.03)}
  return [o,v,s];
}
const nhun=(i,ms)=>{const c=cays[i];c.classList.remove('hat');void c.offsetWidth;c.classList.add('hat');clearTimeout(c.h);c.h=setTimeout(()=>c.classList.remove('hat'),ms)};
// 19 cây là 19 nốt trưởng liên tiếp, từ Sol trầm
const GAM=[0,2,4,5,7,9,11],not=i=>{const d=i+4;return 48+12*Math.floor(d/7)+GAM[d%7]};
const cua=m=>{while(m<55)m+=12;while(m>86)m-=12;return cays.findIndex((_,i)=>not(i)===m)}; // cây giữ nốt này

// Jingle Bells (1857, hết bản quyền): [nốt, số phách]
const L=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5]];
const BAI=[...L,[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],...L,[67,1],[67,1],[65,1],[62,1],[60,4]];
const C=[48,55,64],F=[53,57,60],G=[43,55,59],HA=[C,C,C,C,F,C,G,G,C,C,C,C,F,C,G,C];
// Người xem gõ "We Wish You a Merry Christmas" (dân ca Anh, hết bản quyền), câu sau cao hơn câu trước để đi qua 17 cây: [nốt, số phách]
const DOAN=[[55,2],[60,2],[60,1],[62,1],[60,1],[59,1],[57,2],[57,2],[57,2],[62,2],[62,1],[64,1],[62,1],[60,1],[59,2],[55,2],[67,2],[76,2],[76,1],[77,1],[76,1],[74,1],[72,2],[69,2],[79,1],[79,1],[81,2],[86,2],[83,2],[84,4]];
const D3=(t,...h)=>[[t],h,h],HD=[[],...D3(48,55,64),...D3(53,57,60),...D3(50,57,65),...D3(43,55,59),...D3(48,60,67),...D3(45,57,64),[53,57],[50,57],[43,59],[48,55,64],[]];
$('dai').innerHTML=DOAN.map(([m])=>`<i style="transform:translateY(${(70-m)*1.1}px)"></i>`).join('');
const cham=[...$('dai').children];
let hen=[],keu=[],dang=false,choi=false,vt=0,henTay,tay2=null;
function dung(){hen.forEach(clearTimeout);keu.forEach(o=>{try{o.stop()}catch{}});hen=[];keu=[];dang=false;$('hat').textContent='Nghe cả dàn';cays.forEach(c=>c.classList.remove('hat'))}
// Cả dàn hát: nốt nào thì đúng cây giữ nốt đó nhún, thêm bè đệm. quet: cuối bài cả 19 cây hát lần lượt từ trầm tới cao
function phat(bai,ha,p,len,quet,xong){
  mo();dang=true;$('hat').textContent='Dừng';flakes(70);
  const t0=ac.currentTime+.25,cho=(b,f)=>hen.push(setTimeout(f,250+b*p*1000));let b=0;
  ha.forEach((h,k)=>h.forEach(m=>{keu.push(...giong(m,t0+k*2*p,p*1.7,.09));cho(k*2,()=>nhun(cua(m),p*1500))}));
  bai.forEach(([m,d])=>{const h=b;keu.push(...giong(m+len,t0+h*p,d*p*.94,.34));cho(h,()=>nhun(cua(m+len),d*p*850));b+=d});
  if(quet){cays.forEach((_,i)=>{const h=b+i*.09/p;keu.push(...giong(not(i),t0+h*p,.3,.22));cho(h,()=>nhun(i,260))});b+=20*.09/p;
    for(const m of [48,60,67,72,76,84])keu.push(...giong(m,t0+b*p,1.5,.13));cho(b,()=>cays.forEach((_,i)=>nhun(i,1500)));b+=1.6/p}
  else cho(b-4,()=>cays.forEach((_,i)=>nhun(i,p*3800)));
  cho(b+.5,()=>{dung();xong?.()});
}
// Cây cần chạm tiếp theo sáng lên và nhún; đứng im 8 giây thì bàn tay hiện lại ở cây đó
const toi=()=>choi&&vt<DOAN.length?cays[cua(DOAN[vt][0])]:null;
function chi(){cays.forEach(c=>c.classList.toggle('toi',c===toi()));const c=toi();if(c&&vt){const r=c.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)c.scrollIntoView({block:'nearest',behavior:'smooth'})}}
function antay(){clearTimeout(henTay);tay2?.remove()}
function hientay(){
  antay();chi();if(!toi()||dang)return;
  if(!tay2){tay2=document.createElement('div');tay2.id='tay2';tay2.setAttribute('aria-hidden','true');tay2.append(document.createElement('i'));const s=$('tay')?.querySelector('svg');if(s)tay2.append(s.cloneNode(true))}
  toi().after(tay2);
}
function ket(cuon){ // hiện lời chúc chung và hai nút nghe lại
  choi=false;antay();chi();clearTimeout(henKet);$('boqua').hidden=true;$('choilai').hidden=$('hat').hidden=$('chung').hidden=false;window.NOEL.xong();
  if(cuon)$('chung').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}
let henKet;
function batdau(){
  mo();dung();clearTimeout(henKet);choi=true;vt=0;cham.forEach(c=>c.classList.remove('on'));
  $('boqua').hidden=false;$('choilai').hidden=$('hat').hidden=$('chung').hidden=true;hientay();
}
function go(i){
  mo();if(dang||(choi&&vt>=DOAN.length))return nhun(i,300);
  const trung=cays[i]===toi(),d=trung?DOAN[vt][1]:1;
  giong(not(i),ac.currentTime,Math.min(.9,.34+d*.15),.3);nhun(i,260+d*100);
  if(!choi)return;
  antay();if(trung){cham[vt++].classList.add('on');chi()}
  if(vt<DOAN.length)henTay=setTimeout(hientay,8000);
  else henKet=setTimeout(()=>phat(DOAN,HD,.23,0,true,()=>ket(true)),900);
}
// Kêu ngay lúc ngón tay chạm xuống; click chỉ dùng cho bàn phím và để mở khoá tiếng trên iPhone
$('san').addEventListener('pointerdown',e=>{const c=e.target.closest('.ca');if(c&&e.button===0)go(+c.dataset.i)});
$('san').addEventListener('click',e=>{const c=e.target.closest('.ca');if(!c)return;mo();if(e.detail===0)go(+c.dataset.i)});
$('san').addEventListener('contextmenu',e=>e.preventDefault());
$('boqua').addEventListener('click',()=>{dung();ket(true)});
$('choilai').addEventListener('click',()=>{batdau();$('ghep').scrollIntoView({block:'start'})});
$('hat').addEventListener('click',()=>{if(dang)return dung();phat(BAI,HA.flatMap(h=>[h,h]),.33,12)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dang){dung();if(choi)ket()}});
window.NOEL.choi=batdau;
if(window.NOEL.daxong())ket();else{choi=true;addEventListener('load',hientay)}

/* ---- Quẻ vui 2027 ---- */
const Q=[
["Quẻ Đèn Xanh","Gửi file nào duyệt file đó, sửa một lần là xong.","gửi trước giờ cơm trưa","đặt tên file là final_final_2"],
["Quẻ Trà Sữa","Năm nay có người bao nước đúng lúc bạn khát nhất.","nhớ trả kèo","chọn 100% đường ngày thứ Hai"],
["Quẻ Họp Ngắn","Cuộc họp nào cũng kết thúc sớm hơn dự kiến.","nói ý chính trước","hỏi \"còn ai ý kiến gì không\""],
["Quẻ Wifi Căng","Mạng chạy vù vù, tải gì cũng tới 100%.","lưu bài thường xuyên","khoe mạng nhanh trước giờ demo"],
["Quẻ Lương Về","Tiền về đúng hẹn và chịu ở lại lâu hơn mọi năm.","trốn các ngày sale đôi","mở app mua sắm lúc nửa đêm"],
["Quẻ Ghế Êm","Lưng thẳng, vai nhẹ, ngồi đâu cũng thấy vừa.","đứng dậy đi vài vòng","ngồi xếp bằng từ sáng tới chiều"],
["Quẻ Ctrl Z","Lỡ sai chỗ nào cũng có đường quay lại.","thử cái mới","bấm lưu rồi mới đọc lại"],
["Quẻ Cơm Ngon","Trưa nào cũng biết ngay hôm nay ăn gì.","rủ thêm một người","trả lời \"ăn gì cũng được\""],
["Quẻ Seen Liền","Nhắn ai cũng được trả lời trong một nốt nhạc.","thả tim đáp lại","nhắn mỗi chữ \"alo\" rồi im"],
["Quẻ Ngủ Đủ","Báo thức chưa kêu mà người đã tỉnh táo.","cất điện thoại sớm","tự hứa \"nốt tập này thôi\""],
["Quẻ Máy Lạnh","Nhiệt độ văn phòng luôn đúng ý bạn.","để sẵn áo khoác mỏng","tranh remote với bàn bên"],
["Quẻ Bàn Gọn","Tìm gì thấy nấy, kể cả cây bút mất từ năm ngoái.","dọn bàn chiều thứ Sáu","cho mượn bút mà quên tên"],
["Quẻ Ý Tưởng","Ý hay tới ào ào, nhất là lúc đang tắm.","ghi lại liền","tin rằng mai vẫn nhớ"],
["Quẻ Đi Xa","Sẽ có một chuyến đi mà ảnh nào cũng đẹp.","xin nghỉ phép sớm","mang laptop theo"],
["Quẻ Khen Thật","Có người khen việc bạn làm và khen đúng chỗ bạn cực nhất.","nhận lời khen, cảm ơn","đáp \"có gì đâu\""],
["Quẻ Thang Máy","Vừa tới là cửa mở, vừa bước vào là đi luôn.","giữ cửa cho người sau","đi làm lúc 8 giờ 59"],
["Quẻ Pin Đầy","Năng lượng đủ dùng tới tận tối thứ Sáu.","sạc cho mình trước","ôm thêm việc lúc còn 5%"],
["Quẻ Trời Nắng","Ra đường không mưa, mà có mưa thì đã mang áo.","để áo mưa trong cốp","giặt giày cuối tuần"],
["Quẻ Deadline Hiền","Hạn chót năm nay biết điều, tới từng cái một.","làm việc khó buổi sáng","nói \"còn lâu mà\""],
["Quẻ Cười Trước","Chuyện vui tìm tới bạn trước khi bạn kịp tìm nó.","kể lại cho cả group","nhịn cười trong giờ họp"],
["Quẻ Mèo Lười","Cuối tuần nằm dài mà không thấy tội lỗi gì.","tắt thông báo công việc","hẹn gym lúc 6 giờ sáng"],
["Quẻ Khách Dễ","Khách nào cũng nói \"ok em\" ngay lần đầu.","chụp màn hình làm kỷ niệm","hỏi lại \"chắc chưa ạ\""],
["Quẻ Đúng Giờ","Đường thông, đèn xanh, tới nơi còn dư năm phút.","ghé mua ly cà phê","nhắn \"tới rồi\" lúc còn ở nhà"],
["Quẻ Bạn Tốt","Bàn bên cạnh luôn có người chịu nghe bạn kể chuyện.","chia bánh cho họ","kể tới tận giờ tan làm"],
["Quẻ Hộp Quà","Bất ngờ vui tới vào đúng ngày bình thường nhất.","mở quà từ từ","đoán trước cho mất vui"],
["Quẻ Não Mượt","Học gì vô nấy, nhớ cả mật khẩu đặt từ năm ngoái.","học thứ mình tò mò","đổi mật khẩu rồi ghi giấy dán"],
["Quẻ Tủ Lạnh","Mở ra lúc nào cũng có đồ ăn ngon chờ sẵn.","ghi tên lên hộp của mình","ăn nhầm hộp không tên"],
["Quẻ Cây Thông","Đứng yên một chỗ thôi mà vẫn toả sáng.","lắc hộp quà lấy hên","cất móc khoá trong ngăn tủ"]
];
document.body.insertAdjacentHTML('beforeend',`<dialog id="que" aria-labelledby="tq"><div><div id="xin"><h2 id="tq">Quẻ vui 2027</h2><p id="moi">Lắc điện thoại hoặc chạm vào ống quẻ.</p><button id="ong" type="button" aria-label="Rút quẻ"><svg viewBox="0 0 150 230"><g fill="#c99a52"><path d="M42 44h7v70h-7zM54 30h7v84h-7zM66 40h7v74h-7zM90 34h7v80h-7zM102 46h7v68h-7z"/></g><g fill="#a92534"><path d="M42 44h7v11h-7zM54 30h7v11h-7zM66 40h7v11h-7zM90 34h7v11h-7zM102 46h7v11h-7z"/></g><g class="the"><path d="M76 26h11v104H76z" fill="#ffd76a"/><path d="M76 26h11v18H76z" fill="#d23645"/></g><path d="M32 92v112a43 13 0 0 0 86 0V92a43 13 0 0 1-86 0z" fill="#d9a65a"/><path d="M96 103q22-3 22-11v112q0 8-22 11z" fill="#b57f38"/><path d="M32 92a43 13 0 0 0 86 0" fill="none" stroke="#8a5a22" stroke-width="5"/><path d="M32 128a43 13 0 0 0 86 0v52a43 13 0 0 1-86 0z" fill="#d23645"/><path d="M96 139q22-3 22-11v52q0 8-22 11z" fill="#a92534"/><text x="74" y="173" text-anchor="middle" fill="#f7f0e3" style="font:800 27px 'Baloo 2',sans-serif">2027</text></svg></button><button id="bat" type="button" class="phu go" hidden>Cho phép lắc điện thoại</button></div><div id="kq" hidden><img id="anh" alt=""><div class="nut"><button id="luu" type="button" class="go">Lưu ảnh</button><button id="toica" type="button" class="go">Nghe hát</button><button id="lai" hidden type="button" class="phu">Rút quẻ khác</button></div><small>Nút lưu không chạy thì nhấn giữ vào ảnh. Quẻ cho vui thôi nha.</small></div><div class="nut"><button id="dq" type="button" class="phu">Đóng</button></div></div></dialog>`);
let ten='',truoc=-1,ban=false,tep=null;
const hinh=new Image();hinh.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="576" viewBox="0 0 120 144">${cay}<path d="M52 96q8 8 16 0" fill="none" stroke="#2b2024" stroke-width="4" stroke-linecap="round"/></svg>`);
async function ve(q){
  await Promise.all([hinh.decode(),...['800 90px "Baloo 2"','500 40px Nunito','700 40px Nunito'].map(f=>document.fonts.load(f,'Quẻ ạ ệ ữ').catch(()=>{}))]);
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
  x.fillStyle='#5a1220';x.fillRect(0,0,1080,1350);x.fillStyle='#fff8';for(let i=0;i<60;i++){x.beginPath();x.arc(Math.random()*1080,Math.random()*1350,2+Math.random()*6,0,7);x.fill()}
  x.fillStyle='#f7f0e3';x.beginPath();x.roundRect?x.roundRect(70,250,940,1030,44):x.rect(70,250,940,1030);x.fill();
  x.drawImage(hinh,405,30,270,324);x.textAlign='center';
  // Tự thu nhỏ chữ cho vừa bề ngang, chỉ dùng cho dòng đơn
  const mot=(s,y,co,kieu,mau,rong)=>{do x.font=kieu.replace('#',co);while(x.measureText(s).width>rong&&(co-=2)>28);x.fillStyle=mau;x.fillText(s,540,y)};
  mot('Quẻ 2027 của '+ten,435,48,'700 #px Nunito,sans-serif','#a92534',800);
  mot(q[0],555,118,'800 #px "Baloo 2",sans-serif','#2b2024',840);
  // Câu chính: chia dòng cân nhau rồi đặt giữa khoảng trống
  x.font='500 60px Nunito,sans-serif';x.fillStyle='#2b2024';
  const n=Math.ceil(x.measureText(q[1]).width/800),dong=[''];const dich=x.measureText(q[1]).width/n;
  for(const w of q[1].split(' ')){const l=dong.length-1,t=dong[l]?dong[l]+' '+w:w;if(dong[l]&&(x.measureText(t).width>820||(dong.length<n&&x.measureText(t).width>dich*1.08)))dong.push(w);else dong[l]=t}
  dong.forEach((l,k)=>x.fillText(l,540,765+(k-(dong.length-1)/2)*80));
  for(const [nhan,s,y,nen] of [['Nên',q[2],920,'#1f5c42'],['Kỵ',q[3],1090,'#d23645']]){
    x.fillStyle=nen;x.beginPath();x.roundRect?x.roundRect(110,y,860,150,24):x.rect(110,y,860,150);x.fill();
    mot(nhan,y+58,42,'800 #px "Baloo 2",sans-serif','#ffd76a',780);mot(s,y+116,50,'700 #px Nunito,sans-serif','#fff',800);
  }
  return c;
}
// Mỗi người một quẻ cố định, không ai trùng ai, mở lại hay đổi máy vẫn quẻ đó
const so=()=>(cur()*11+5)%Q.length;
async function rut(){
  if(ban||!$('kq').hidden)return;ban=true;const k=so();
  try{navigator.vibrate?.([60,50,60,50,120])}catch{}
  $('ong').classList.add('rung');setTimeout(()=>$('ong').classList.replace('rung','ra'),820);
  const [c]=await Promise.all([ve(Q[k]),new Promise(r=>setTimeout(r,1450))]);
  $('anh').src=c.toDataURL('image/png');$('anh').alt=`${Q[k][0]}. ${Q[k][1]} Nên: ${Q[k][2]}. Kỵ: ${Q[k][3]}.`;
  tep=null;c.toBlob(b=>{if(b)tep=new File([b],'que-2027.png',{type:'image/png'})});
  $('xin').hidden=true;$('kq').hidden=false;ban=false;
}
const datlai=()=>{$('xin').hidden=false;$('kq').hidden=true;$('ong').classList.remove('rung','ra')};
let nghe=false,cu=null;
const lac=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;if(cu&&$('que').open&&Math.abs(a.x-cu.x)+Math.abs(a.y-cu.y)+Math.abs(a.z-cu.z)>24)rut();cu={x:a.x,y:a.y,z:a.z}};
const batlac=()=>{if(!nghe){nghe=true;addEventListener('devicemotion',lac)}$('bat').hidden=true};
const canxin=typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function';
if(!matchMedia('(pointer:coarse)').matches)$('moi').textContent='Chạm vào ống quẻ để rút.';
else{batlac();$('bat').hidden=!canxin}
$('bat').addEventListener('click',()=>DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted')batlac();else{$('bat').hidden=true;$('moi').textContent='Chạm vào ống quẻ để rút.'}}).catch(()=>{$('bat').hidden=true}));
$('rut').addEventListener('click',()=>{ten=P[cur()][0];datlai();$('que').showModal()});
$('ong').addEventListener('click',rut);$('lai').addEventListener('click',datlai);
$('toica').addEventListener('click',window.NOEL.nghe);
$('dq').addEventListener('click',()=>$('que').close());
$('que').addEventListener('click',e=>{if(e.target===$('que'))$('que').close()});
const luu=async(tep,anh,tenanh)=>{
  if(tep&&matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[tep]})){try{await navigator.share({files:[tep]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=anh;a.download=tenanh;a.click();
};
$('luu').addEventListener('click',()=>luu(tep,$('anh').src,'que-2027.png'));
Object.assign(window.NOEL,{Q,so,ve:(q,t=P[cur()][0])=>{ten=t;return ve(q)},luu});
}
