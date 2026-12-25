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
const $=q=>document.querySelector(q),stage=$('#stage'),sound=$('#sound');
const url = new URL(location.href);
let kh=url.searchParams.get('lang') === 'km',step=0,idx=0,opened=false,blown=false,picks=new Set(),pick=-1,quiet=false,ctx;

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
 $('#english').setAttribute('aria-pressed', !kh);
 $('#khmer').setAttribute('aria-pressed', kh);
 $('#brand').textContent=t('December wishes','ពាក្យជូនពរខែធ្នូ');
 $('footer').innerHTML=t('<span>03 Dec　<b>✧</b>　25 Dec</span><span>Made with <b>♡</b> by Voath</span>', '<span>៣ ធ្នូ　<b>✧</b>　២៥ ធ្នូ</span><span>ធ្វើដោយក្តីស្រឡាញ់ពី Voath ♡</span>');
 sound.setAttribute('aria-label',t('Toggle sound','បើក ឬបិទសំឡេង'));
 paletteLabels();
 sound.innerHTML=icon('M3 9h4l5-4v14l-5-4H3z'+(quiet?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q6 7 0 14'));sound.setAttribute('aria-pressed',!quiet)
}
sound.onclick=()=>{quiet=!quiet;music();chime(1);controls()};

// Name, Khmer label, background hue and gift ribbon rotation
const themes = [
  ['Pink','ផ្កាឈូក',334,-69], ['Red','ក្រហម',355,-44], ['Peach','ប៉េស',18,-22],
  ['Gold','មាស',44,0], ['Lime','បៃតងខ្ចី',85,42], ['Emerald','បៃតង',145,95],
  ['Mint','បៃតងមីន',169,126], ['Sky','ផ្ទៃមេឃ',195,149], ['Blue','ខៀវ',218,176],
  ['Indigo','ខៀវចាស់',240,201], ['Lilac','ស្វាយខ្ចី',270,228], ['Orchid','ស្វាយ',302,256]
];
let theme = themes.find(row=>row[0].toLowerCase()===url.searchParams.get('color')) || themes[0];
const panel=$('#chooser'), palette=$('#palette');
function applyTheme() {
  document.body.style.setProperty('--hue',theme[2]);
  document.body.style.setProperty('--ribbon',theme[3]+'deg');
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
        + t('There’s something I’ve wanted to tell you. I finally found the words this Christmas.','មានរឿងមួយដែលខ្ញុំចង់ប្រាប់ LyMey យូរហើយ។ ដល់បុណ្យណូអែលនេះ ទើបខ្ញុំរកពាក្យនិយាយបាន។')+'</p>'+next(t('Open your gift','បើកកាដូ'))+'</div><button class="art" data-act="next"><img src="'+gift+'" alt="'
        + t('Open the gift with a ribbon','បើកកាដូ')+'"></button>';
      break;
    case 1:
      html='<small>'+t('03 December','ថ្ងៃទី ៣ ខែធ្នូ')+'　✦　Seng Rachana</small><h2>'
        + t('Happy belated birthday,','សូមជូនពររីករាយថ្ងៃកំណើតយឺតបន្តិចណា')+'<br><em>LyMey!</em></h2><p>'
        + t('I’m sorry I missed December 3rd. If I could go back, I’d stay up until midnight just to be the first to wish you a happy birthday.','សុំទោសណា ដែលខ្ញុំខកខានមិនបានជូនពរ LyMey កាលពីថ្ងៃទី ៣ ខែធ្នូ។ បើអាចត្រឡប់ទៅថ្ងៃនោះវិញ ខ្ញុំនឹងនៅចាំដល់ម៉ោង ១២ យប់ ដើម្បីបានជូនពរអ្នកមុនគេ។')+'</p>'+next(media.photos.length?t('A few photos','មើលរូបថត'):t('A note for you','សំបុត្រជូនអ្នក'));
      break;
    case 2:
      html='<small>'
        + t('Little moments','អនុស្សាវរីយ៍')+'</small><div><button class="photo" data-act="zoom"><img alt="LyMey" src="'+media.photos[idx]+'"></button></div><div class="row"><button data-act="prev" aria-label="'+t('Previous','រូបមុន')+'">←</button>'+(idx+1)+' / '+media.photos.length+'<button data-act="more" aria-label="'+t('Next photo','រូបបន្ទាប់')+'">→</button></div>'+next(t('Your letter','សំបុត្ររបស់អ្នក'));
      break;
    case 3:
      html=opened?'<article class="letter"><em>LyMey,</em><p>'
        + t('Sometimes I finish talking to you, put my phone down, and realize I’m still smiling. I wonder if you know how long that feeling stays with me.','ពេលខ្លះ និយាយជាមួយ LyMey ចប់ ដាក់ទូរស័ព្ទចុះហើយ ទើបខ្ញុំដឹងថាខ្លួនឯងនៅតែញញឹម។ មិនដឹងថា LyMey ដឹងអត់ថា អារម្មណ៍ល្អនោះនៅជាមួយខ្ញុំបានយូរប៉ុណ្ណា។')+'</p><p>'
        + t('I think that’s when I knew I liked you. Even on an ordinary day, when something funny happens, my first thought is, “I can’t wait to tell LyMey.”','ប្រហែលជាពេលនោះហើយដែលខ្ញុំដឹងថា ខ្ញុំចូលចិត្ត LyMey។ សូម្បីតែថ្ងៃធម្មតា ពេលជួបរឿងអីកំប្លែងបន្តិច រឿងដំបូងដែលខ្ញុំគិតគឺ «ចង់ប្រាប់ LyMey ឥឡូវនេះតែម្តង»។')+'</p><p>'
        + t('For your birthday, I hope you have someone who listens just as closely on the days you can barely find the words as on the days you can’t stop laughing. I’d love to be that person for you.','ក្នុងថ្ងៃកំណើតនេះ ខ្ញុំសូមជូនពរឲ្យ LyMey មានមនុស្សម្នាក់ដែលចាំស្តាប់អ្នក ទាំងថ្ងៃដែលអ្នកសើចមិនឈប់ និងថ្ងៃដែលអ្នកពិបាកចិត្តរហូតរកពាក្យនិយាយមិនចេញ។ ខ្ញុំចង់ធ្វើជាមនុស្សម្នាក់នោះសម្រាប់អ្នក។')+'</p><em>Voath ♡</em></article>'+next(t('Make a wish','ផ្សងប្រាថ្នា')):'<h2>'
        + t('A letter for <em>you</em>','សំបុត្រជូន<em>អ្នក</em>')+'</h2><button class="envelope" data-act="letter" aria-label="'+t('Open letter','បើកសំបុត្រ')+'"><b>♥</b></button><button data-act="letter">'
        + t('Open your letter','បើកសំបុត្រ')+'</button>';
      break;
    case 4:
      html='<h2>'+ (blown?t('Wish <em>made!</em>','បានផ្សងប្រាថ្នាហើយ!'):t('Make a <em>wish</em>','ផ្សងប្រាថ្នា'))+'</h2><div class="cake '+(blown?'off':'')+'"><div class="candle"><i class="flame"></i></div></div><p>'
        + (blown ? t('I hope it comes true, LyMey.','សូមឲ្យបំណងរបស់ LyMey ក្លាយជាការពិតណា។') : t('Close your eyes. Think of the one thing you wish for when no one else is listening.','បិទភ្នែកបន្តិចណា ហើយនឹកដល់បំណងមួយដែល LyMey តែងតែប្រាថ្នាស្ងាត់ៗក្នុងចិត្ត។'))+'</p>'+(blown?next(t('Three tiny gifts','កាដូតូចៗបី')):'<button class="cta" data-act="blow">'
        + t('Blow out the candle','ផ្លុំពន្លត់ទៀន')+'</button>');
      break;
    case 5:
      html='<h2>'
        + t('Pick a <em>gift</em>','ជ្រើសរើសកាដូ')+'</h2><div class="gifts">'+[0,1,2].map(i=>'<button aria-label="'+t('Gift ','កាដូទី ')+(i+1)+'" class="'+(picks.has(i)?'seen':'')+'" data-act="'+i+'">'+(picks.has(i)?'♡':'<img alt="" src="'+gift+'">')+'</button>').join('')+'</div><p>'+([t('My favorite part of a conversation with you is when we’re about to say goodbye and find one more thing to talk about.','ខ្ញុំចូលចិត្តបំផុត ពេលយើងរៀបនឹងលាគ្នាហើយ ស្រាប់តែមានរឿងមួយទៀតឲ្យយើងនិយាយបន្ត។'),t('On the days you feel tired, I hope you know you can come to me exactly as you are. You don’t have to put on a smile.','ថ្ងៃណាដែល LyMey ហត់ចិត្ត អ្នកអាចមកនិយាយជាមួយខ្ញុំបានណា។ មិនបាច់បង្ខំខ្លួនឯងឲ្យញញឹមទេ។'),t('If I could give you one more gift, it would be a moment to see yourself through my eyes. You’d understand why I smile.','បើខ្ញុំអាចជូនកាដូមួយទៀត ខ្ញុំចង់ឲ្យ LyMey បានឃើញខ្លួនឯងតាមកែវភ្នែកខ្ញុំមួយភ្លែត។ ពេលនោះអ្នកនឹងយល់ថា ហេតុអ្វីបានជាខ្ញុំញញឹម។')][pick]||t('There’s a little thought inside each one.','ក្នុងកាដូនីមួយៗមានសារខ្លីមួយ។'))+'</p>'+next(t('One last wish','ពាក្យជូនពរចុងក្រោយ'));
      break;
    default:
      html='<small>'+t('25 December','ថ្ងៃទី ២៥ ខែធ្នូ')+'</small><h2>'
        + t('Merry Christmas,','រីករាយបុណ្យណូអែល')+'<br><em>LyMey ♡</em></h2><p>'
        + t('I asked you to make a wish. I made one too. Next December 3rd, I hope I get to say “Happy birthday” to you in person and see you smile.','ខ្ញុំបានឲ្យ LyMey ផ្សងប្រាថ្នា។ ខ្ញុំក៏បានផ្សងមួយដែរ។ នៅថ្ងៃទី ៣ ខែធ្នូ ឆ្នាំក្រោយ ខ្ញុំសង្ឃឹមថានឹងបាននិយាយថា «សូមជូនពររីករាយថ្ងៃកំណើតយឺតបន្តិចណា LyMey» នៅចំពោះមុខអ្នក ហើយបានឃើញអ្នកញញឹម។')+'</p><p>— Voath</p>'+next(t('Open again','បើកម្តងទៀត'));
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
function draw(time=0){g.clearRect(0,0,c.width,c.height);snow.forEach(({x,y,r,v},i)=>{g.globalAlpha=.4+.32*Math.sin(i+time*.001);g.fillStyle=i%3?'hsl('+theme[2]+' 95% 83%)':'white';g.beginPath();g.arc(x,y,r,0,7);g.fill();if(i%12===0){g.fillRect(x-4,y,8,.8);g.fillRect(x,y-5,.8,10)}snow[i].y=(y+v)%c.height});sparks=sparks.filter(p=>p.l>0);for(let p of sparks){g.globalAlpha=p.l;g.fillStyle='hsl('+theme[2]+' 95% 74%)';g.fillRect(p.x+=p.v,p.y+=p.w,3,4);p.w+=.06;p.l-=.012}if(!reduce)requestAnimationFrame(draw)}
onresize=()=>{resize();if(reduce)draw()};resize();draw();render();
