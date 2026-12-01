(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var reduce=false;
/* tema */
var root=document.documentElement;
$('#tg').onclick=function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark'};
/* logo skill */
var G={
tek:[['Troubleshooting','wr','#ff5d73'],['Maintenance Komputer','pc','#4f7cff'],['Instalasi OS dan Aplikasi','cog','#8b5cf6'],['Dasar Jaringan','net','#14b8a6'],['Word','b-w','b'],['Excel','b-x','b'],['PowerPoint','b-p','b'],['Google Workspace','b-gd','b'],['UI/UX Design','pen','#ff8a00']],
ai:[['ChatGPT','b-gpt','b'],['Gemini','b-gem','w'],['Google AI Studio','b-gas','b'],['Claude','b-cl','w'],['Prompt Engineering','ai','#ec4899'],['Riset dan Penulisan','doc','#06b6d4'],['Otomasi Tugas','cog','#84cc16'],['Evaluasi Hasil AI','ck','#f59e0b']],
adm:[['Data Entry','doc','#3b82f6'],['Pengolahan Data','bar','#10b981'],['Pengarsipan','fol','#f59e0b'],['Pelaporan','doc','#8b5cf6'],['Toko Online','bag','#f43f5e'],['Digital Marketing','bar','#ec4899'],['Customer Service','chat','#06b6d4']],
int:[['Problem Solving','ck','#22c55e'],['Komunikasi','chat','#3b82f6'],['Negosiasi','swap','#f97316'],['Public Speaking','mic','#a855f7'],['Kepemimpinan','cap','#eab308'],['Kerja Tim','us','#ec4899'],['Manajemen Waktu','clk','#14b8a6']]};
function ic(s,c){if(c==='b')return '<svg viewBox="0 0 24 24"><use href="#'+s+'"/></svg>';
 if(c==='w')return '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="7" fill="#fff" stroke="#0003"/><use href="#'+s+'" transform="translate(4 4) scale(.67)"/></svg>';
 return '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="7" fill="'+c+'"/><g class="gl" transform="translate(5 5) scale(.58)"><use href="#'+s+'"/></g></svg>'}
$$('.chips').forEach(function(el){el.innerHTML=G[el.dataset.g].map(function(x){return '<span>'+ic(x[1],x[2])+x[0]+'</span>'}).join('')});
/* foto profil: images/foto-profil.jpg (kalau belum ada, tampil placeholder; klik untuk pratinjau) */
var lb=$('#lb');lb.onclick=function(){lb.style.display='none'};
function openLb(src){$('img',lb).src=src;lb.style.display='grid'}
$$('.vw').forEach(function(b){b.onclick=function(){openLb($('img',b).src)}});
$$('.lg img').forEach(function(i){i.style.cursor='zoom-in';i.onclick=function(){openLb(i.src)}});
/* project: pratinjau foto, placeholder kalau file belum ada */
$$('.pv,.ps').forEach(function(b){var im=$('img',b);
 function miss(){b.classList.add('no')}
 im.addEventListener('error',miss);
 if(im.complete&&im.naturalWidth===0&&im.getAttribute('src'))miss();
 b.onclick=function(){if(!b.classList.contains('no'))openLb(im.src)}});
(function(){var s=$('.slot[data-k="foto"]');if(!s)return;var im=$('img',s),f=$('input',s);
 im.onload=function(){s.classList.add('has')};im.src='images/foto-profil.png';
 f.onclick=function(e){e.stopPropagation()};
 f.onchange=function(){if(f.files[0]){im.src=URL.createObjectURL(f.files[0])}};
 s.onclick=function(){if(s.classList.contains('has'))openLb(im.src);else f.click()};
 $('.chg',s).onclick=function(e){e.stopPropagation();f.click()};})();
/* peran bergantian */
var roles=['IT Support','Administrasi dan Data Entry','Digital Marketing','UI/UX dan Web Dasar'],ri=0,role=$('#role');
setInterval(function(){ri=(ri+1)%roles.length;if(window.gsap&&!reduce){gsap.to(role,{opacity:0,y:-10,duration:.25,onComplete:function(){role.textContent=roles[ri];gsap.fromTo(role,{opacity:0,y:10},{opacity:1,y:0,duration:.35})}})}else role.textContent=roles[ri]},2600);

/* Vanta.js: latar jaring di hero, ikut tema, berhenti saat hero keluar layar */
(function(){
 var hero=$('#home'),vt=null,sd=navigator.connection&&navigator.connection.saveData;
 if(reduce||sd||!hero)return;
 function dark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
 function opt(){return {color:dark()?0xff4fa3:0x7c4dff,backgroundColor:dark()?0x0f0f14:0xffffff}}
 function start(){if(vt||!window.VANTA||!window.THREE)return;
  try{var m=innerWidth<700,o=opt();
   vt=VANTA.NET({el:hero,mouseControls:true,touchControls:false,gyroControls:false,minHeight:200,minWidth:200,scale:1,scaleMobile:1,
    color:o.color,backgroundColor:o.backgroundColor,backgroundAlpha:0,points:m?6:9,maxDistance:m?16:21,spacing:m?20:17,showDots:true})}catch(e){vt=null}}
 function stop(){if(vt){try{vt.destroy()}catch(e){}vt=null}}
 function theme(){if(vt)try{vt.setOptions(opt())}catch(e){}}
 new MutationObserver(theme).observe(root,{attributes:true,attributeFilter:['data-theme']});
 try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme)}catch(e){}
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){es[0].isIntersecting?start():stop()}).observe(hero);else start();
})();
/* Rough Notation: coretan tangan pada kata kunci, muncul saat masuk layar */
(function(){
 if(!window.RoughNotation)return;
 $$('[data-rn]').forEach(function(el){
  var ty=el.dataset.rn,a=RoughNotation.annotate(el,{type:ty,color:el.dataset.c||'#ff4fa3',strokeWidth:2.5,
   padding:el.dataset.p?+el.dataset.p:(ty==='box'?5:2),iterations:2,animationDuration:700,multiline:true,animate:!reduce}),d=reduce?0:(+el.dataset.d||0);
  function go(){setTimeout(function(){a.show()},d)}
  if(!('IntersectionObserver' in window))return go();
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();go()}},{rootMargin:'0px 0px -12% 0px'});io.observe(el)})
})();
/* Lottie: animasi dibuat langsung di kode (tanpa file JSON eksternal) */
(function(){
 if(!window.lottie)return;
 function v(k){return {a:0,k:k}}
 function an(f){return {a:1,k:f.map(function(x,i){var o={t:x[0],s:x[1]};if(i<f.length-1){o.i={x:[.58],y:[1]};o.o={x:[.42],y:[0]}}return o})}}
 function rgb(h){return [parseInt(h.substr(1,2),16)/255,parseInt(h.substr(3,2),16)/255,parseInt(h.substr(5,2),16)/255,1]}
 function fill(h){return {ty:'fl',c:v(rgb(h)),o:v(100),r:1}}
 function stk(h,w){return {ty:'st',c:v(rgb(h)),o:v(100),w:v(w),lc:2,lj:2}}
 function ell(d){return {ty:'el',p:v([0,0]),s:v([d,d]),d:1}}
 function star(r){var q=[[0,-r],[r*.2,-r*.2],[r,0],[r*.2,r*.2],[0,r],[-r*.2,r*.2],[-r,0],[-r*.2,-r*.2]],z=function(){return [0,0]};
  return {ty:'sh',ks:{a:0,k:{i:q.map(z),o:q.map(z),v:q,c:true}}}}
 function grp(it){it.push({ty:'tr',p:v([0,0]),a:v([0,0]),s:v([100,100]),r:v(0),o:v(100),sk:v(0),sa:v(0)});return {ty:'gr',it:it,nm:'g'}}
 function lay(i,sh,k,op){return {ddd:0,ind:i,ty:4,nm:'l'+i,sr:1,ks:{o:k.o||v(100),r:k.r||v(0),p:k.p||v([50,50,0]),a:v([0,0,0]),s:k.s||v([100,100,100])},ao:0,shapes:sh,ip:0,op:op,st:0,bm:0}}
 function comp(w,h,op,l){return {v:'5.7.0',fr:30,ip:0,op:op,w:w,h:h,nm:'a',ddd:0,assets:[],layers:l}}
 function play(id,data,still){var el=document.getElementById(id);if(!el)return;
  try{var a=lottie.loadAnimation({container:el,renderer:'svg',loop:!reduce,autoplay:!reduce,animationData:data});if(reduce)a.goToAndStop(still,true)}catch(e){}}
 var G='#22c55e',K='#111114';
 /* titik hijau berdenyut pada lencana "Terbuka untuk kerja" */
 play('lt-pulse',comp(100,100,60,[
  lay(1,[grp([ell(38),fill(G),stk(K,5)])],{},60),
  lay(2,[grp([ell(38),stk(G,3)])],{s:an([[0,[100,100,100]],[40,[250,250,100]],[60,[250,250,100]]]),o:an([[0,[80]],[40,[0]],[60,[0]]])},60)]),10);
 /* petunjuk gulir: mouse dengan titik bergerak turun */
 play('lt-scroll',comp(60,80,70,[
  lay(1,[grp([ell(8),fill('#ff4fa3')])],{p:an([[0,[30,26,0]],[42,[30,46,0]],[70,[30,46,0]]]),o:an([[0,[0]],[10,[100]],[30,[100]],[42,[0]],[70,[0]]])},70),
  lay(2,[grp([{ty:'rc',d:1,s:v([34,54]),p:v([0,0]),r:v(17)},stk('#7c4dff',4)])],{p:v([30,40,0])},70)]),20);
 /* kilau bintang di kartu kontak */
 play('lt-spark',comp(100,100,90,[
  lay(1,[grp([star(34),fill('#ffd23f'),stk(K,4)])],{p:v([46,58,0]),r:an([[0,[0]],[90,[90]]]),s:an([[0,[90,90,100]],[45,[118,118,100]],[90,[90,90,100]]])},90),
  lay(2,[grp([star(15),fill('#ff4fa3'),stk(K,3)])],{p:v([82,22,0]),r:an([[0,[0]],[90,[-90]]]),s:an([[0,[110,110,100]],[45,[70,70,100]],[90,[110,110,100]]])},90),
  lay(3,[grp([star(11),fill('#22d3ee'),stk(K,3)])],{p:v([16,24,0]),r:an([[0,[0]],[90,[90]]]),s:an([[0,[70,70,100]],[45,[110,110,100]],[90,[70,70,100]]])},90)]),0);
})();
if(!window.gsap||reduce)return;
/* Lenis + GSAP */
gsap.registerPlugin(ScrollTrigger);
var lenis=window.Lenis?new Lenis({lerp:.09}):null;
if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
 $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=$(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{offset:-80})}})})}
/* hero */
var nm=$('#nm');nm.innerHTML=nm.textContent.split(' ').map(function(w){return '<span style="display:inline-block;white-space:nowrap">'+w.split('').map(function(c){return '<span class="ch">'+c+'</span>'}).join('')+'</span>'}).join(' ');
gsap.from('.ch',{yPercent:110,opacity:0,rotate:8,duration:.9,ease:'back.out(1.6)',stagger:.04,delay:.1});
gsap.from(['.open','.hi','.role','.lead','.cta'],{y:26,opacity:0,duration:.8,ease:'power3.out',stagger:.1,delay:.55});
gsap.from('.ph .slot',{scale:.8,rotate:-8,opacity:0,duration:1,ease:'back.out(1.4)',delay:.35});
gsap.to('.ph',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
/* motion library: chips */
if(window.Motion&&Motion.inView){Motion.inView('.chips',function(el){Motion.animate(el.children,{opacity:[0,1],transform:['translateY(14px) scale(.9)','none']},{delay:Motion.stagger?Motion.stagger(.04):0,duration:.45})})}
/* reveal */
$$('.rv').forEach(function(e){gsap.from(e,{y:44,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}})});
/* counter: teks akhir sudah ada di HTML, animasi hanya efek tambahan */
$$('[data-n]').forEach(function(e){var fin=e.textContent,n=parseFloat(e.dataset.n),d=+e.dataset.d||0,p=e.dataset.p||'',o={v:0};
 ScrollTrigger.create({trigger:e,start:'top 92%',once:true,onEnter:function(){gsap.to(o,{v:n,duration:1.4,ease:'power2.out',onUpdate:function(){e.textContent=o.v.toFixed(d).replace('.',',')+p},onComplete:function(){e.textContent=fin}})}})});
/* progress */
var pg=$('#pg');ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){pg.style.width=(s.progress*100)+'%'}});
})();