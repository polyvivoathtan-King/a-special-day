'use strict';
const $ = q => document.querySelector(q);
const stage=$('#stage'), url=new URL(location.href);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pref(key, fallback){
  try{return url.searchParams.get(key)||localStorage.getItem('dec-'+key)||fallback}
  catch{return url.searchParams.get(key)||fallback}
}
let kh=pref('lang',settings.language)==='km';
const t=(en,km)=>kh?km:en;
const msg=n=>t(...messages[n]).replaceAll('LyMey',settings.nickname).replaceAll('Voath',settings.from);
let step=0,idx=0,pick=-1,blown=false,motivation=-1,busy=false;
let sand="",privateError=false,photos=[],song='',pending=true;
const audio=new Audio();
audio.loop=true;audio.volume=settings.volume;
const sound=$('#sound'),mute=$('#mute');
let requested=false;
function musicLabels(){
  sound.hidden=!song;
  mute.hidden=!song;
  sound.textContent=audio.paused?'♫':'Ⅱ';
  sound.setAttribute('aria-label',audio.paused?t('Play music','ចាក់តន្ត្រី'):t('Pause music','ផ្អាកតន្ត្រី'));
  mute.textContent=audio.muted?'♩×':'♩';
  mute.setAttribute('aria-label',audio.muted?t('Unmute','បើកសំឡេង'):t('Mute','បិទសំឡេង'));
}
function play(){requested=true;if(song)audio.play().catch(musicLabels)}
audio.onpause=audio.onplay=musicLabels;
audio.onerror=()=>{song='';musicLabels()};
sound.onclick=()=>{if(audio.paused)play();else{requested=false;audio.pause()}};
mute.onclick=()=>{audio.muted=!audio.muted;musicLabels()};

// The shared URL fragment stays in the browser. The repository contains ciphertext.
async function openKeepsake(){
  const token=url.hash.slice(1);
  if(!token)return;
  try{
    const secret=Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')+'='),c=>c.charCodeAt(0));
    const key=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['decrypt']);
    const response=await fetch('december.bin?v=dec03b');
    if(!response.ok)throw Error('Missing keepsake');
    const bytes=new Uint8Array(await response.arrayBuffer());
    const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
    const data=JSON.parse(new TextDecoder().decode(clear));
    const pictures=await Promise.all(data.photos.map(async base64=>{
      const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
      const src=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
      const img=new Image();img.src=src;await img.decode();return src;
    }));
    Object.assign(messages,data.notes);
    photos=pictures.slice(0,2);
    sand=pictures[2];
  }catch{privateError=true}
  pending=false;render();
}
// GitHub Pages generates the list during deployment. No guesses about filenames.
async function loadMedia(){
  let paths=[];
  if(location.protocol!=='file:'){
    try{
      const response=await fetch('media.json',{cache:'no-store'});
      paths=(await response.json()).filter(Boolean).sort((a,b)=>a.path.localeCompare(b.path,'en',{numeric:true}));
    }catch{}
  }
  const src=f=>f.path.split('/').slice(1).map(encodeURIComponent).join('/')+'?v='+f.version;
  const tracks=paths.filter(f=>/^\/music\/.*\.mp3$/i.test(f.path));
  const track=tracks.find(f=>/\/song\.mp3$/i.test(f.path))||tracks[0];
  song=settings.song||(track?src(track):'');
  if(song){audio.src=song;musicLabels();if(requested)play()}
  if(url.hash)return;
  const files=settings.photos.length?settings.photos:paths.filter(f=>/^\/photos\/.*\.(jpe?g|png|webp)$/i.test(f.path)).map(src);
  const ready=new Set();
  await Promise.all(files.map(path=>new Promise(done=>{
    const img=new Image();
    img.onload=()=>{
      const selected=photos[idx];
      ready.add(path);
      photos=files.filter(f=>ready.has(f));
      idx=Math.max(0,photos.indexOf(selected));
      if([1,2,4,7,8].includes(step))render();
      done();
    };
    img.onerror=()=>done();
    img.src=path;
  })));
  pending=false;
  if(step===4)render();
}
let theme = themes.find(row=>row[0].toLowerCase()===pref('color',settings.color)) || themes[0];
const panel=$('#chooser'), palette=$('#palette');
function applyTheme() {
  document.body.style.setProperty('--hue',theme[2]);
  document.body.style.setProperty('--ribbon',(theme[3]+69)+'deg');
}
function paletteLabels() {
  $('#palette strong').textContent=t('Colors','ពណ៌');
  palette.setAttribute('aria-label',t('Colors','ពណ៌'));
  $('#close').setAttribute('aria-label',t('Close','បិទ'));
  $('#choose').textContent=t('Choose a color','ជ្រើសរើសពណ៌');
  $('#copy').textContent=t('Copy link with this color','ចម្លងតំណភ្ជាប់ពណ៌នេះ');
  $('#link').hidden=true;
  $('#choices').innerHTML=themes.map(([en,km,hue],i)=>
    '<button data-id="'+i+'" aria-pressed="'+(theme===themes[i])+'"><i style="background:hsl('+hue+' 95% 72%)"></i>'+t(en,km)+'</button>').join('');
}
function showColors(open) {
  panel.hidden=!open;
  palette.setAttribute('aria-expanded',open);
}
function saveChoice(){
  try{localStorage.setItem('dec-lang',kh?'km':'en');localStorage.setItem('dec-color',theme[0].toLowerCase())}catch{}
  url.searchParams.set('color',theme[0].toLowerCase());
  url.searchParams.set('lang',kh?'km':'en');
  try{history.replaceState(null,'',url.href)}catch{}
}
palette.onclick=()=>showColors(panel.hidden);
$('#close').onclick=()=>showColors(false);
document.addEventListener('click',e=>{
  if(!panel.contains(e.target)&&!palette.contains(e.target))showColors(false);
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')showColors(false)});
$('#choices').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  theme=themes[Number(b.dataset.id)];
  applyTheme();saveChoice();paletteLabels();
  $('#choices').children[Number(b.dataset.id)].focus({preventScroll:true});
};
$('#copy').onclick=async()=>{
  saveChoice();
  try{
    await navigator.clipboard.writeText(url.href);
    $('#copy').textContent=t('Link copied ✓','បានចម្លងតំណភ្ជាប់ ✓');
  }catch{
    $('#link').hidden=false;$('#link').value=url.href;$('#link').select();
  }
};
$('#english').onclick=()=>{kh=false;saveChoice();render()};
$('#khmer').onclick=()=>{kh=true;saveChoice();render()};
applyTheme();
const action=(act,label,cls='')=>'<button class="'+cls+'" data-act="'+act+'">'+label+'</button>';
const next=(label=t('Next','បន្ត'))=>action('next',label+' <span>→</span>','primary');
const photo=(index=0)=>'<button class="frame" data-act="zoom"><img src="'+photos[index]+'" alt="'+settings.nickname+'"><b>✿</b><b>❀</b></button>';
const art=(name)=>'<img class="art '+name+'" src="'+name+'.webp" alt="">';
const title=n=>'<h2>'+msg(n)+'</h2>';
const text=s=>s.split('\n').map((p,i)=>'<p style="--delay:'+i*90+'ms">'+p+'</p>').join('');
const split=(a,b)=>'<div class="split"><div class="visual">'+a+'</div><div class="copy">'+b+'</div></div>';
const note=(s)=>'<div class="hand">'+s+'</div>';
const books='<div class="books" aria-hidden="true"><i>🎓</i><b></b><b></b><b></b>✎</div>';
const keepsake=()=>'<button class="sand" data-act="zoom"><img src="'+sand+'" alt="'+t('Birthday message in the sand','ពាក្យជូនពរថ្ងៃកំណើតលើខ្សាច់')+'"></button>';
const cake=()=>'<div class="cake '+(blown?'out':'')+'">'+art('cake')+'<div class="candles"><i></i></div><div class="date">3.12.2026</div></div>';
const galleryNav=()=>photos.length<2?'':'<div class="row">'+action('prev','‹')+(idx+1)+' / '+photos.length+action('more','›')+'</div>';
const giftLabels=()=>[t('Something I wish for you','អ្វីដែលខ្ញុំប្រាថ្នាសម្រាប់អ្នក'),t('Something I like about you','អ្វីដែលខ្ញុំចូលចិត្តពីអ្នក'),t('Something I haven’t told you','អ្វីដែលខ្ញុំមិនទាន់ប្រាប់អ្នក')];
function paper(n){
  return '<article>'+text(msg(n))+'</article>';
}
function render(){
  document.documentElement.lang=t('en','km');
  document.body.dataset.step=step;
  $('#brand').textContent=t('December wishes','ពាក្យជូនពរខែធ្នូ');
  $('#credit').textContent=t('With ♡, ','ដោយក្តីស្រឡាញ់ពី ')+settings.from;
  $('#english').setAttribute('aria-pressed',!kh);
  $('#khmer').setAttribute('aria-pressed',kh);
  $('#back').style.visibility=step?'visible':'hidden';
  $('#back').setAttribute('aria-label',t('Back','ត្រឡប់ក្រោយ'));
  $('#dismiss').setAttribute('aria-label',t('Close','បិទ'));
  $('#dots').innerHTML=Array.from({length:9},(_,i)=>'<i class="'+(i===step?'active':'')+'"></i>').join('');
  paletteLabels();musicLabels();
  let html='';
  const greeting=msg(0).split(settings.nickname)[0];
  switch(step){
    case 0:
      html=split(action('next',art('present'), 'unbox'),'<small>✧　'+t('A little surprise','កាដូតូចមួយ')+'　✧</small><h1>'+greeting+'<em>'+settings.nickname+' ♡</em></h1>'+text(msg(1)+' '+msg(2))+next(msg(3)));
      break;
    case 1:
      html=split(photos.length?photo():cake(),'<small>'+t(...settings.birthday)+' · '+settings.name+'</small>'+title(4)+text(msg(5))+next(msg(6)));
      break;
    case 2:
      html=split(books+note(motivation<0?msg(9):msg(motivation))+action('motivate',msg(10)+' ✧'),title(7)+paper(8)+next());
      break;
    case 3:
      html='<div class="letter">'+title(21)+paper(22)+note(msg(23))+next()+'</div>';
      break;
    case 4:
      if(photos.length===2){
        const pair=photos.map((_,i)=>'<figure>'+photo(i)+'<figcaption>'+msg(25+i)+'</figcaption></figure>').join('');
        html='<div class="center">'+title(24)+'<div class="duo">'+pair+'</div>'+next()+'</div>';
        break;
      }
      html='<div class="center">'+title(24)+(photos.length?photo(idx)+note(msg(25+idx%10))+galleryNav():art('present')+note(pending?t('Finding your photos…','កំពុងរករូបថត…'):t('I hope you’re smiling right now.','សង្ឃឹមថាពេលនេះអ្នកកំពុងញញឹម។')))+next()+'</div>';
      break;
    case 5:
      html=split(cake(),blown?title(38)+text(msg(39))+next():title(35)+text(msg(36))+action('blow',msg(37),'primary'));
      break;
    case 6:
      html='<div class="center"><h2>'+t('Three little surprises','កាដូតូចៗបី')+'</h2><div class="gifts">'+giftLabels().map((s,i)=>action(i,art('present')+s,pick===i?'chosen':'')).join('')+'</div>'+(pick>=0?text(msg(40+pick)):'')+next()+'</div>';
      break;
    case 7:
      html=split('<div class="festive">'+art('tree')+(photos.length?photo(photos.length-1):'')+'</div>','<small>'+t(...settings.christmas)+'</small>'+title(43)+text(msg(44))+note(msg(45))+next());
      break;
    case 8:
      html=split(sand?keepsake():(photos.length?photo():art('present')),title(46)+paper(47)+note(msg(48))+text(msg(49))+next(msg(50)));
  }
  if(privateError&&step===0)html='<p role="alert">'+t('Please reopen the full link to see the photos.','សូមបើកតំណភ្ជាប់ពេញលេញម្តងទៀត ដើម្បីមើលរូបថត។')+'</p>'+html;
  stage.innerHTML='<section>'+html+'</section>';
  if($('.unbox'))$('.unbox').setAttribute('aria-label',t('Open gift','បើកកាដូ'));
}
function go(n){
  step=n;
  if(step>8){step=idx=0;blown=false;pick=motivation=-1;audio.pause();audio.currentTime=0;requested=false}
  render();window.scrollTo(0,0);
  if(step===8)celebrate();
}
$('#back').onclick=()=>go(Math.max(0,step-1));
function slide(delta){
  idx=(idx+delta+photos.length)%photos.length;
  render();
}
let startX=0,swiped=false;
stage.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;swiped=false},{passive:true});
stage.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-startX;
  if(step===4&&photos.length>2&&Math.abs(dx)>48){swiped=true;slide(dx<0?1:-1)}
},{passive:true});
const viewer=$('dialog');
viewer.onclick=()=>viewer.close();
stage.onclick=e=>{
  const btn=e.target.closest('button');if(!btn||busy)return;
  const act=btn.dataset.act;
  if(act==='zoom'){
    if(swiped){swiped=false;return}
    $('dialog img').src=btn.querySelector('img').src;viewer.showModal();return;
  }
  if(act==='next'&&step===0){
    if(privateError){location.reload();return}
    if(url.hash&&pending){
      btn.textContent=t('Opening…','កំពុងបើក…');
      busy=true;
      ready.then(()=>{busy=false;if(!privateError)go(1)});
      play();return;
    }
    play();busy=true;$('.unbox').classList.add('opening');celebrate();
    setTimeout(()=>{busy=false;go(1)},reduce?0:540);return;
  }
  if(act==='next')return go(step+1);
  if(act==='prev'||act==='more')return slide(act==='more'?1:-1);
  if(act==='motivate'){
    let old=motivation;do{motivation=11+Math.floor(Math.random()*10)}while(motivation===old);
    $('.visual .hand').textContent=msg(motivation);return;
  }
  if(act==='blow'){blown=true;celebrate()}
  if(['0','1','2'].includes(act))pick=Number(act);
  render();
};

// Lightweight background and fireworks. Only the decorations follow theme colors.
const canvas=$('canvas'),g=canvas.getContext('2d');
let dust=[],fire=[];
function fit(){
  canvas.width=innerWidth;canvas.height=innerHeight;
  dust=Array.from({length:Math.min(110,innerWidth/8)},()=>({x:Math.random(),y:Math.random(),v:.2+Math.random()*.6}));
}
function burst(){
  for(let j=0;j<3;j++){
    const x=(.12+Math.random()*.76)*innerWidth,y=(.12+Math.random()*.48)*innerHeight;
    for(let i=0;i<48;i++){
      const a=i*Math.PI/24,v=1+Math.random()*3;
      fire.push({x,y,vx:Math.sin(a)*v,vy:Math.cos(a)*v,life:1});
    }
  }
}
function celebrate(){
  if(reduce)return;
  burst();setTimeout(burst,580);
}
function draw(ms=0){
  const w=canvas.width,h=canvas.height;
  g.clearRect(0,0,w,h);
  dust.forEach((d,i)=>{
    const a=ms*.001+i;
    g.save();g.translate(w*d.x+Math.sin(a*.55)*30,h*d.y);g.rotate(a);
    g.globalAlpha=.52+.3*Math.sin(a*1.7);
    g.fillStyle=i%3===0?'hsl('+theme[2]+' 85% 72%)':'white';
    if(step===7||i%4===1){
      g.beginPath();g.arc(0,0,1+3*d.v,0,7);g.fill();
    }else if(i%4===0){
      g.beginPath();g.ellipse(0,0,d.v*6,d.v*12,0,0,7);g.fill();
    }else{
      g.font=(10+12*d.v)+'px Georgia';g.fillText(i%9?'✦':'♡',0,0);
    }
    g.restore();d.y=(d.y+d.v/h)%1;
  });
  fire=fire.filter(p=>p.life>0);
  fire.forEach((p,i)=>{
    g.globalAlpha=p.life;g.fillStyle=i%3?'hsl('+theme[2]+' 92% 64%)':'#fff6be';
    g.fillRect(p.x+=p.vx,p.y+=p.vy,3,i%2?7:3);p.vy+=.042;p.life-=.012;
  });
  g.globalAlpha=1;
  if(!reduce)requestAnimationFrame(draw);
}
window.addEventListener('resize',()=>{fit();if(reduce)draw()});
fit();draw();render();const ready=openKeepsake();loadMedia();
