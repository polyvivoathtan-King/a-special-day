// Put your own files in the music and photos folders, then reload the page.
// For different names, edit the paths below. Missing files are skipped.
const songPath = "music/song.mp3";
const photoPaths = [
  "photos/1.jpg", "photos/2.jpg", "photos/3.jpg", "photos/4.jpg",
  "photos/5.jpg", "photos/6.jpg", "photos/7.jpg", "photos/8.jpg",
  "photos/9.jpg", "photos/10.jpg"
];

const gift = "gift.webp";
const media = { photos: [], song: songPath };
const audio = new Audio();
audio.loop = true;
audio.preload = "metadata";
audio.addEventListener("error", () => {
  media.song = "";
});
audio.src = songPath;

// Preserve the order of photos even when they load at different speeds.
const available = new Set();
for (const path of photoPaths) {
  const image = new Image();
  image.onload = () => {
    available.add(path);
    if (step < 2) {
      media.photos = photoPaths.filter(file => available.has(file));
      if (step === 1 && media.photos.length === 1) render();
    }
  };
  image.src = path;
}

// Card navigation and language
const $=q=>document.querySelector(q),stage=$('#stage'),langButton=$('#lang'),sound=$('#sound');
let kh=false,step=0,idx=0,opened=false,blown=false,picks=new Set(),pick=-1,quiet=false,ctx;

const t=(en,km)=>kh?km:en;
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const heart=icon('M12 22C-8 8 5 -3 12 6C20 -4 32 8 12 22Z'),arrow=icon('M3 12h17m-7-7 7 7-7 7'),box=icon('M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8C0 8 5 -4 12 8C19 -4 24 8 12 8');
const next=(label)=>'<button class="cta" data-act="next">'+(step===0?box:'')+label+arrow+'</button>';
function chime(i){
 if(quiet||media.song)return;
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime;o.frequency.value=[660,880,990,1175,1320][i%5];g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.09,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+1.7);o.connect(g).connect(ctx.destination);o.start();o.stop(n+1.8)}catch{}
}
function music(){
  if (quiet || !media.song) {
    audio.pause();
    return;
  }
  audio.play().catch(error => {
    if (error.name === "NotSupportedError") media.song = "";
    if (error.name === "NotAllowedError") {
      quiet = true;
      controls();
    }
  });}
function controls(){
 langButton.textContent=t('ខ្មែរ','EN');sound.innerHTML=icon('M3 9h4l5-4v14l-5-4H3z'+(quiet?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q6 7 0 14'));sound.setAttribute('aria-pressed',!quiet)
}
sound.onclick=()=>{quiet=!quiet;music();chime(1);controls()};
langButton.onclick=()=>{kh=!kh;render()};
// Each case shows one screen of the card.
function render(){
 document.documentElement.lang=t('en','km');controls();
 let html='',cls='';
 switch(step){
    case 0:
      cls='split';
      html='<div class="words"><small>'
        + t('A little surprise','កាដូតូចមួយ')+'</small><h1>'
        + t('For you,','ជូនចំពោះ')+' <br><em>LyMey'+heart+'</em></h1><p>'
        + t('A birthday wish that’s a little late, and a Christmas wish right on time.','ពាក្យជូនពរថ្ងៃកំណើតមកយឺតបន្តិច តែពាក្យជូនពរបុណ្យណូអែលមកទាន់ពេលល្មម។')+'</p>'+next(t('Open your gift','បើកកាដូ'))+'</div><button class="art" data-act="next"><img src="'+gift+'" alt="'
        + t('Open the black gift with a gold bow','បើកកាដូ')+'"></button>';
      break;
    case 1:
      html='<small>03 December　✦　Seng Rachana</small><h2>'
        + t('Happy belated birthday,','រីករាយថ្ងៃកំណើតយឺតបន្តិចណា')+'<br><em>LyMey!</em></h2><p>'
        + t('I missed December 3rd, so I saved a little corner of Christmas just for you.','ខ្ញុំខកខានមិនបានជូនពរនៅថ្ងៃទី ៣ ខែធ្នូ ដូច្នេះខ្ញុំទុកពេលមួយផ្នែកនៃថ្ងៃណូអែលនេះសម្រាប់ LyMey។')+'</p>'+next(media.photos.length?t('A few photos','មើលរូបថត'):t('A note for you','សំបុត្រជូនអ្នក'));
      break;
    case 2:
      html='<small>'
        + t('Little moments','អនុស្សាវរីយ៍')+'</small><div><button class="photo" data-act="zoom"><img alt="LyMey" src="'+media.photos[idx]+'"></button></div><div class="row"><button data-act="prev" aria-label="Previous">←</button>'+(idx+1)+' / '+media.photos.length+'<button data-act="more" aria-label="Next photo">→</button></div>'+next(t('Your letter','សំបុត្ររបស់អ្នក'));
      break;
    case 3:
      html=opened?'<article class="letter"><em>LyMey,</em><p>'
        + t('I’m sorry I missed your birthday. I kept thinking about what to send you, and a regular text felt a little too small.','សុំទោសណា ដែលខ្ញុំខកខានមិនបានជូនពរនៅថ្ងៃកំណើតរបស់ LyMey។ ខ្ញុំគិតថាគួរផ្ញើអ្វីទៅឲ្យអ្នក ព្រោះសារធម្មតាមួយហាក់ដូចជាខ្លីពេក។')+'</p><p>'
        + t('I hope this year brings you good health, time for the things you love, and plenty of reasons to smile.','សូមឲ្យឆ្នាំនេះអ្នកមានសុខភាពល្អ មានពេលធ្វើអ្វីដែលអ្នកស្រឡាញ់ និងមានរឿងល្អៗជាច្រើនដែលធ្វើឲ្យអ្នកញញឹម។')+'</p><p>'
        + t('And if you smiled even once while opening this, I’m going to count that as my Christmas present.','បើបើកកាដូនេះហើយ LyMey ញញឹម សូម្បីតែម្តង ក៏ខ្ញុំចាត់ទុកថាជាកាដូណូអែលរបស់ខ្ញុំដែរ។')+'</p><em>Voath ♡</em></article>'+next(t('Make a wish','ផ្សងប្រាថ្នា')):'<h2>'
        + t('A letter for <em>you</em>','សំបុត្រជូន <em>LyMey</em>')+'</h2><button class="envelope" data-act="letter" aria-label="Open letter"><b>♥</b></button><button data-act="letter">'
        + t('Break the seal','បើកសំបុត្រ')+'</button>';
      break;
    case 4:
      html='<h2>'+ (blown?t('Wish <em>sent!</em>','សូមឲ្យបំណងក្លាយជាការពិត!'):t('Make a <em>wish</em>','ផ្សងប្រាថ្នា'))+'</h2><div class="cake '+(blown?'off':'')+'"><div class="candle"><i class="flame"></i></div></div><p>'
        + t('Keep it a secret, even from me.','រក្សាវាជាអាថ៌កំបាំង សូម្បីតែខ្ញុំក៏កុំប្រាប់ដែរ។')+'</p>'+(blown?next(t('Three tiny gifts','កាដូតូចៗបី')):'<button class="cta" data-act="blow">'
        + t('Blow out the candle','ផ្លុំពន្លត់ទៀន')+'</button>');
      break;
    case 5:
      html='<h2>'
        + t('Pick a <em>gift</em>','ជ្រើសរើសកាដូ')+'</h2><div class="gifts">'+[0,1,2].map(i=>'<button aria-label="Gift '+(i+1)+'" class="'+(picks.has(i)?'seen':'')+'" data-act="'+i+'">'+(picks.has(i)?'♡':'<img alt="" src="'+gift+'">')+'</button>').join('')+'</div><p>'+([t('Your smile is my favorite shade of sunshine.','ស្នាមញញឹមរបស់អ្នកភ្លឺដូចពន្លឺថ្ងៃ។'),t('Seeing your name pop up on my phone makes me smile.','គ្រាន់តែឃើញឈ្មោះអ្នកលើអេក្រង់ទូរស័ព្ទ ខ្ញុំក៏ញញឹមដែរ។'),t('I’d love to hear about your birthday over a coffee sometime.','ថ្ងៃណាមួយ ខ្ញុំចង់ស្តាប់អ្នកនិយាយពីថ្ងៃកំណើតរបស់អ្នក ពេលយើងញ៉ាំកាហ្វេជាមួយគ្នា។')][pick]||t('There’s a little thought inside each one.','ក្នុងកាដូនីមួយៗមានសារខ្លីមួយ។'))+'</p>'+next(t('One last wish','ពាក្យជូនពរចុងក្រោយ'));
      break;
    default:
      html='<small>25 December</small><h2>'
        + t('Merry Christmas,','រីករាយបុណ្យណូអែល')+'<br><em>LyMey ♡</em></h2><p>'
        + t('Just thinking of you made me smile while I was making this. I hope it made you smile too.','សូមឲ្យរាត្រីនេះពោរពេញដោយភាពកក់ក្តៅ ដូចអារម្មណ៍ខ្ញុំពេលធ្វើកាដូនេះជូនអ្នក។')+'</p><p>— Voath</p>'+next(t('Open again','បើកម្តងទៀត'));
 }
 stage.innerHTML='<section class="'+cls+'">'+html+'</section>';
 if(step===2){let x;const b=$('.photo');b.ontouchstart=e=>x=e.touches[0].clientX;b.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>45){e.preventDefault();slide(d>0?1:-1)}}}
}
function slide(n){idx=(idx+n+media.photos.length)%media.photos.length;render()}
// Handle buttons inside the active screen
stage.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset.act;
 chime(step);if(a==='zoom')return b.classList.toggle('zoom');
 if(a==='prev'||a==='more')return slide(a==='prev'?-1:1);
 if(a==='next'){
 if(step===0){music();burst(.5,.48)}
 step++;if(step===2&&!media.photos.length)step++;
 if(step===6)for(let i=0;i<6;i++)setTimeout(()=>{if(step===6)burst(.15+Math.random()*.7,.15+Math.random()*.45)},i*450);
 if(step>6){step=idx=0;media.photos=photoPaths.filter(file=>available.has(file));opened=blown=false;picks.clear();pick=-1;audio.pause();audio.currentTime=0}
 }else if(a==='letter')opened=true;
 else if(a==='blow'){blown=true;burst(.5,.4)}
 else{pick=Number(a);picks.add(pick);burst(.5,.45)}
 render();scrollTo(0,0)
};
// Falling snow and celebration particles
const c=$('canvas'),g=c.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let snow=[],sparks=[];
function resize(){c.width=innerWidth;c.height=innerHeight;snow=Array.from({length:Math.min(innerWidth/6,210)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:.4+Math.random()*1.35,v:.14+Math.random()*.38}))}
function burst(x,y){if(reduce)return;for(let i=0;i<92;i++){let a=Math.random()*6.283,s=1+Math.random()*6;sparks.push({x:x*c.width,y:y*c.height,v:Math.cos(a)*s,w:Math.sin(a)*s-1,l:1})}}
function draw(time=0){g.clearRect(0,0,c.width,c.height);snow.forEach(({x,y,r,v},i)=>{g.globalAlpha=.4+.32*Math.sin(i+time*.001);g.fillStyle=i%3?'#ffdc83':'white';g.beginPath();g.arc(x,y,r,0,7);g.fill();if(i%12===0){g.fillRect(x-4,y,8,.8);g.fillRect(x,y-5,.8,10)}snow[i].y=(y+v)%c.height});sparks=sparks.filter(p=>p.l>0);for(let p of sparks){g.globalAlpha=p.l;g.fillStyle='#ffda62';g.fillRect(p.x+=p.v,p.y+=p.w,3,4);p.w+=.06;p.l-=.012}if(!reduce)requestAnimationFrame(draw)}
onresize=()=>{resize();if(reduce)draw()};resize();draw();render();
