"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* رسوم توضيحية */
const svg=b=>`<svg viewBox="0 0 240 110" direction="ltr">${b}</svg>`;
const T=(x,y,t,c="#fff")=>`<text x="${x}" y="${y}" fill="${c}" font-size="13" text-anchor="middle">${t}</text>`;
const holes=svg(`<rect x="60" y="8" width="60" height="96" fill="#2bc4e8" stroke="#fff"/>`+[["أ",28],["ب",58],["ج",88]].map(([n,y])=>`<circle cx="120" cy="${y}" r="4" fill="#000"/>`+T(140,y+5,n,"#ffd54a")).join(""));
const lift=svg(`<path d="M30 40V95H210V25H150V75H60V40Z" fill="#2bc4e8" stroke="#fff"/><rect x="30" y="34" width="30" height="8" fill="#ffd54a"/><rect x="150" y="20" width="60" height="8" fill="#ffd54a"/>`+T(45,24,"A₁")+T(180,13,"A₂"));
const pipe=svg(`<path d="M10 25H80L100 45H140L160 25H230V85H160L140 65H100L80 85H10Z" fill="#2bc4e8" stroke="#fff"/>`+T(45,60,"أ","#000")+T(120,60,"ب","#000")+T(195,60,"ج","#000"));

/* المستويات: السؤال [النص, [الصحيح, خطأ, خطأ], التفسير, الرسم] */
const L=[
{n:"الضغط",ic:"📌",col:"#7b3ff2",obs:["📌","🧱","🔨"],
 ex:"الضغط هو القوة المؤثرة عمودياً في وحدة المساحة. كلما زادت القوة زاد الضغط، وكلما زادت المساحة قلّ الضغط.",
 law:"الضغط = القوة ÷ المساحة&nbsp; (P = F / A)",unit:"القوة بالنيوتن N، المساحة بالمتر المربع m²، الضغط بالباسكال Pa = N/m²",
 life:"السكين الحادة تقطع بسهولة لأن مساحة حافتها صغيرة فيكون ضغطها كبيراً.",
 g:[["أمامك أرض طينية. ماذا تلبس كي لا تغوص؟",["حذاء عريض","حذاء بكعب رفيع","حذاء بمسامير"],"المساحة الأكبر تقلل الضغط."],
    ["تريد اختراق لوح خشبي. أي أداة تختار؟",["مسمار مدبب","مسمار مفلطح الرأس","قضيب عريض"],"المساحة الصغيرة تزيد الضغط."],
    ["صندوق وزنه 200N ومساحة قاعدته 2m². ما ضغطه؟",["100 Pa","400 Pa","202 Pa"],"200 ÷ 2 = 100 Pa."]],
 z:[["وحدة قياس الضغط هي:",["الباسكال Pa","النيوتن N","الكيلوغرام kg"],"Pa = N/m²."],
    ["قوة 60N على مساحة 0.5m². الضغط يساوي:",["120 Pa","30 Pa","60.5 Pa"],"60 ÷ 0.5 = 120 Pa."],
    ["عند ثبات القوة ومضاعفة المساحة فإن الضغط:",["يقل إلى النصف","يتضاعف","لا يتغير"],"العلاقة بين الضغط والمساحة عكسية."]]},
{n:"ضغط السوائل",ic:"🌊",col:"#0d6efd",obs:["💧","🛢️","🐙"],
 ex:"يؤثر السائل بضغط في قاعدة الوعاء وجدرانه، ويزداد ضغط السائل بزيادة العمق عن سطحه.",
 law:"عمق أكبر ⬅️ ضغط أكبر",unit:"يقاس الضغط بالباسكال Pa",
 life:"تُبنى السدود بقاعدة أسمك من قمتها لأن ضغط الماء أكبر في الأسفل.",
 g:[["من أي ثقب يندفع الماء بقوة أكبر؟",["الثقب ج","الثقب أ","الثقب ب"],"الثقب ج هو الأعمق فضغط الماء عنده أكبر.",holes],
    ["تبني سداً. أين تجعل الجدار أسمك؟",["في الأسفل","في الأعلى","في المنتصف"],"الضغط أكبر عند العمق الأكبر."],
    ["غواص يريد تقليل ضغط الماء عليه. ماذا يفعل؟",["يصعد للأعلى","ينزل أعمق","يسبح أفقياً على العمق نفسه"],"كلما قل العمق قل الضغط."]],
 z:[["ضغط السائل عند نقطة داخله يزداد بزيادة:",["عمق النقطة","ارتفاع النقطة عن القاع","لون السائل"],"يعتمد على العمق عن السطح."],
    ["نقطتان على العمق نفسه في السائل نفسه. ضغطاهما:",["متساويان","الأولى أكبر دائماً","الثانية أكبر دائماً"],"العمق نفسه يعني الضغط نفسه."],
    ["يؤثر السائل الساكن بضغط في:",["قاعدة الوعاء وجدرانه","القاعدة فقط","الجدران فقط"],"جسيمات السائل تصطدم بالسطوح جميعها."]]},
{n:"قاعدة باسكال",ic:"🏗️",col:"#d63384",obs:["🔩","🛞","🚗"],
 ex:"المائع المحصور عندما يتعرض لضغط إضافي، ينتقل هذا الضغط إلى أجزاء المائع جميعها بالمقدار نفسه.",
 law:"<bdi dir='ltr'>F₁ / A₁ = F₂ / A₂</bdi>",unit:"القوة بالنيوتن N، المساحة m²، الضغط Pa",
 life:"الرافعة الهيدروليكية ترفع السيارة بقوة صغيرة، وكذلك تعمل مكابح السيارة.",
 g:[["أين تضغط بقوة صغيرة لترفع سيارة؟",["على المكبس الصغير","على المكبس الكبير","على جدار الأنبوب"],"القوة الصغيرة على المكبس الصغير تولد قوة كبيرة على الكبير.",lift],
    ["F₁=100N و A₁=1m² و A₂=5m². كم F₂؟",["500 N","20 N","100 N"],"F₂ = 100 × 5 ÷ 1 = 500 N.",lift],
    ["أي أداة تعتمد على قاعدة باسكال؟",["مكابح السيارة الهيدروليكية","البوصلة","ميزان الحرارة"],"سائل المكابح المحصور ينقل الضغط."]],
 z:[["الضغط الإضافي على مائع محصور ينتقل:",["إلى أجزائه جميعها بالمقدار نفسه","إلى الأسفل فقط","ويتناقص كلما ابتعد"],"هذا نص قاعدة باسكال."],
    ["مساحة المكبس الكبير 10 أضعاف الصغير. القوة الناتجة عليه:",["10 أضعاف","عُشر القوة","مساوية"],"الضغط نفسه على مساحة أكبر."],
    ["لرفع ثقل 2000N ومساحة مكبسه 4m²، والمكبس الصغير 1m²، نحتاج:",["500 N","8000 N","2000 N"],"2000 × 1 ÷ 4 = 500 N."]]},
{n:"مبدأ برنولي",ic:"✈️",col:"#0f9d58",obs:["🌪️","🪁","📦"],
 ex:"ضغط المائع يقل عندما تزيد سرعته.",
 law:"سرعة أكبر ⬅️ ضغط أقل",unit:"الضغط Pa، والسرعة m/s",
 life:"شكل جناح الطائرة يجعل الهواء فوقه أسرع من الهواء تحته فتنشأ قوة رفع.",
 g:[["في أي جزء من الأنبوب يكون ضغط الماء أقل؟",["الجزء ب","الجزء أ","الجزء ج"],"في الجزء الضيق تزداد السرعة فيقل الضغط.",pipe],
    ["تنفخ بين ورقتين متدليتين. ماذا يحدث لهما؟",["تقتربان","تبتعدان","لا تتحركان"],"الهواء السريع بينهما ضغطه أقل."],
    ["لترتفع الطائرة، أين يجب أن يكون الهواء أسرع؟",["فوق الجناح","تحت الجناح","السرعتان متساويتان"],"الضغط فوق الجناح يصبح أقل."]],
 z:[["حسب مبدأ برنولي، عند زيادة سرعة المائع:",["يقل ضغطه","يزيد ضغطه","يبقى ضغطه ثابتاً"],"العلاقة عكسية."],
    ["عند مرور شاحنة سريعة بجانبك تشعر أنك:",["تُدفع نحوها","تُدفع بعيداً عنها","تُرفع للأعلى"],"الهواء السريع قربها ضغطه أقل."],
    ["ريح قوية فوق سقف خفيف قد:",["ترفعه للأعلى","تضغطه للأسفل","تزيد وزنه"],"الضغط فوقه أقل من الضغط تحته."]]},
{n:"الكثافة",ic:"⚖️",col:"#e8590c",obs:["🪨","🧊","🪵"],
 ex:"الكثافة هي كتلة وحدة الحجم من المادة. السوائل المختلفة في الكثافة تترتب فوق بعضها حسب كثافاتها.",
 law:"الكثافة = الكتلة ÷ الحجم&nbsp; (D = m / V)",unit:"g/cm³ أو kg/m³",
 life:"يطفو الزيت فوق الماء لأن كثافته أقل من كثافة الماء.",
 g:[["كتلة جسم 40g وحجمه 8cm³. ما كثافته؟",["5 g/cm³","320 g/cm³","0.2 g/cm³"],"40 ÷ 8 = 5."],
    ["ماء (1) وزيت (0.9) وعسل (1.4) g/cm³. أيها يستقر في القاع؟",["العسل","الزيت","الماء"],"الأكبر كثافة يستقر في الأسفل."],
    ["مكعبان بالحجم نفسه. أيهما أكبر كثافة؟",["الأكبر كتلة","الأصغر كتلة","متساويان دائماً"],"عند ثبات الحجم تزداد الكثافة بزيادة الكتلة."]],
 z:[["وحدة من وحدات الكثافة:",["kg/m³","N/m²","kg × m"],"كتلة ÷ حجم."],
    ["مادة كثافتها 2g/cm³ وحجمها 10cm³. كتلتها:",["20 g","5 g","12 g"],"m = D × V = 20 g."],
    ["قطعنا قطعة حديد إلى نصفين. كثافة كل نصف:",["لا تتغير","تقل إلى النصف","تتضاعف"],"الكتلة والحجم ينقصان بالنسبة نفسها."]]},
{n:"الطفو وقاعدة أرخميدس",ic:"🚢",col:"#0aa2c0",obs:["⚓","🪨","🦈"],
 ex:"الجسم المغمور كلياً أو جزئياً في مائع يتأثر بقوة طفو إلى أعلى تساوي وزن المائع المزاح. إذا كانت كثافة الجسم أقل من كثافة السائل طفا، وإذا كانت أكبر انغمر، وإذا تساوتا بقي معلقاً.",
 law:"قوة الطفو = وزن المائع المزاح",unit:"قوة الطفو والوزن بالنيوتن N",
 life:"تطفو السفينة الضخمة لأن شكلها المجوف يزيح كمية كبيرة من الماء.",
 g:[["الماء كثافته 1g/cm³. أي جسم يطفو؟",["خشب 0.6","حديد 7.8","زجاج 2.5"],"كثافة الخشب أقل من كثافة الماء."],
    ["أي جسم يبقى معلقاً داخل الماء (1g/cm³)؟",["كثافته 1","كثافته 0.5","كثافته 3"],"تساوي الكثافتين يبقيه معلقاً."],
    ["جسم أزاح ماءً وزنه 15N. ما قوة الطفو؟",["15 N","30 N","7.5 N"],"قوة الطفو = وزن المائع المزاح."]],
 z:[["في الجسم الطافي تكون قوة الطفو:",["مساوية لوزنه","أقل من وزنه","صفراً"],"لذلك يستقر على السطح."],
    ["سفينة انتقلت من البحر إلى النهر. الجزء المغمور منها:",["يزداد","يقل","لا يتغير"],"ماء النهر أقل كثافة من ماء البحر."],
    ["جسم ينغمر إلى القاع، فقوة الطفو عليه:",["أقل من وزنه","أكبر من وزنه","تساوي وزنه"],"الوزن يتغلب على قوة الطفو."]]}
];

/* الحفظ */
const mem={};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=null,soundOn=true;
const key=(n,c)=>"prush:"+n+"|"+c;
const save=()=>{store.set(key(P.name,P.cls),P);store.set("prush:last",{name:P.name,cls:P.cls})};
const total=()=>Object.values(P.best).reduce((a,b)=>a+b.score,0);
const done=()=>Object.keys(P.best).length;
const unlocked=i=>i===0||!!P.best[i-1];

/* الصوت */
let ac;
function beep(f,d=.12,type="square",delay=0){
 if(!soundOn)return;
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
 o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
 o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}
}
const win=()=>[523,659,784,1047].forEach((f,i)=>beep(f,.2,"triangle",i*.12));
function confetti(){for(let i=0;i<70;i++){const d=document.createElement("div");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=`hsl(${Math.random()*360},90%,60%)`;d.style.animationDelay=Math.random()+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}}
function soundLabels(){$("soundBtn").textContent=soundOn?"🔊 الصوت يعمل":"🔇 الصوت متوقف";$("muteBtn").textContent=soundOn?"🔊":"🔇"}
$("soundBtn").onclick=$("muteBtn").onclick=()=>{soundOn=!soundOn;soundLabels()};

function show(id){
 document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));
 $("game").classList.toggle("on",id==="game");
 window.scrollTo(0,0);
}
function popup(html,buttons){
 $("popBox").innerHTML=html;
 buttons.forEach(([label,fn,alt])=>{const b=document.createElement("button");b.textContent=label;if(alt)b.className="alt";b.onclick=()=>{$("pop").style.display="none";fn()};$("popBox").appendChild(b)});
 $("pop").style.display="flex";
}

/* الدخول */
$("startBtn").onclick=()=>{
 const n=$("name").value.trim().replace(/\s+/g," "),c=$("cls").value.trim().replace(/\s+/g," ");
 if(!n||!c){$("err").textContent="⚠️ أدخل اسم الطالب والصف والشعبة أولاً";return}
 $("err").textContent="";
 P=store.get(key(n,c))||{name:n,cls:c,best:{},serial:null,date:null};
 save();beep(660);showMap();
};
$("logoutBtn").onclick=()=>{$("name").value="";$("cls").value="";show("login")};

function showMap(){
 $("who").innerHTML=`👋 أهلاً <b>${esc(P.name)}</b> (${esc(P.cls)})<br>⭐ مجموع النقاط: <b>${total()}</b> — ✅ المستويات: ${done()}/${L.length}`;
 $("levels").innerHTML="";
 L.forEach((l,i)=>{
  const b=document.createElement("button"),open=unlocked(i),r=P.best[i];
  b.className="lv";b.disabled=!open;
  b.innerHTML=`<span class="ic">${l.ic}</span><span class="t">المستوى ${i+1}: ${l.n}<small>${r?"أفضل نتيجة: "+r.score:open?"مفتوح – ابدأ الآن":"مغلق"}</small></span><span>${r?"✅":open?"▶️":"🔒"}</span>`;
  b.onclick=()=>showIntro(i);$("levels").appendChild(b);
 });
 $("resBtn").disabled=done()<L.length;
 show("map");
}

function showIntro(i){
 if(!unlocked(i))return;
 const l=L[i];
 $("intro").innerHTML=`<h2>${l.ic} المستوى ${i+1}: ${l.n}</h2>
 <div class="card"><b>📘 القاعدة</b><p>${l.ex}</p></div>
 <div class="card"><b>🧮 القانون</b><div class="law">${l.law}</div><small>${l.unit}</small></div>
 <div class="card"><b>🏠 من الحياة اليومية</b><p>${l.life}</p></div>
 <div class="card"><small>اقفز ⬆️ فوق الحاجز المنخفض، وانزلق ⬇️ تحت الحاجز العالي، وغيّر المسار لتتجنب الصندوق. 🌟 تعيد الطاقة. عند البوابة قف في مسار الإجابة الصحيحة.<br>للنجاح: 4 إجابات صحيحة من 6 على الأقل.</small></div>
 <button id="goRun">🏃 ابدأ الركض</button><button class="alt" id="goMap">🗺️ الخريطة</button>`;
 $("goRun").onclick=()=>startRun(i);$("goMap").onclick=showMap;
 show("intro");
}

/* ===== اللعب ===== */
const cv=$("cv"),X=cv.getContext("2d");
let W=0,H=0,R=null,raf=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;X.setTransform(d,0,0,d,0,0)}
addEventListener("resize",resize);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function startRun(i){
 cancelAnimationFrame(raf);
 R={i,lane:1,x:1,jump:0,slide:0,energy:100,coins:0,score:0,correct:0,wrong:0,streak:0,
    t:0,objs:[],spawn:1.2,gate:null,gi:0,nextGate:8,paused:false,last:0,flash:0,fx:[],over:false,scroll:0};
 show("game");resize();$("q").style.display="none";hud();
 raf=requestAnimationFrame(loop);
}
function hud(){
 $("hud").innerHTML=`<span>👤 ${esc(P.name)}</span><span>المستوى ${R.i+1}</span><span>المجموع ${total()}</span><span>نقاط المستوى ${R.score}</span><span>🪙 ${R.coins}</span><span>⚡ <b id="bar"><i style="width:${R.energy}%"></i></b> ${R.energy}</span>`;
}
function answer(ok){
 if(ok){R.correct++;R.score+=50;R.streak++;beep(880);beep(1320,.2,"square",.1);
  if(R.streak===3){R.score+=50;R.streak=0;return "🔥 ثلاث إجابات متتالية: مكافأة 50 نقطة!"}}
 else{R.wrong++;R.streak=0;beep(160,.3,"sawtooth")}
 return "";
}
function openGate(){
 const q=L[R.i].g[R.gi],opts=shuffle(q[1].map((t,k)=>({t,ok:k===0})));
 R.objs=[];R.gate={q,opts,d:30,dur:20,left:20};
 $("q").innerHTML=`🚪 تحدي ${R.gi+1}/3: ${q[0]}${q[3]||""}<div id="lanes"></div><div id="timer"></div><button id="cross">اعبر الآن ⚡</button>`;
 opts.forEach((o,k)=>{const b=document.createElement("button");b.textContent=o.t;b.onclick=()=>{R.lane=k;mark()};$("lanes").appendChild(b)});
 $("cross").onclick=()=>{if(R.gate&&!R.paused){R.x=R.lane;closeGate()}};
 $("q").style.display="block";mark();beep(440,.2,"sine");
}
function mark(){const b=$("lanes");if(b)[...b.children].forEach((c,k)=>c.classList.toggle("sel",k===R.lane))}
function closeGate(){
 const g=R.gate;R.gate=null;$("q").style.display="none";
 const ok=g.opts[R.lane].ok,bonus=answer(ok);
 if(!ok)R.energy=Math.max(0,R.energy-10);
 R.gi++;R.nextGate=R.t+7;R.spawn=R.t+1.5;R.paused=true;hud();
 popup(`<h2>${ok?"✅ أحسنت يا "+esc(P.name)+"! +50":"❌ حاول التركيز يا "+esc(P.name)}</h2>${ok?"":"<p>الإجابة الصحيحة: <b>"+g.q[1][0]+"</b></p>"}<p>${g.q[2]}</p><p>${bonus}</p>`,[["متابعة الركض ▶️",()=>{R.paused=false;R.last=0;checkEnergy()}]]);
}
function checkEnergy(){
 if(R.energy>0||R.over)return;
 R.over=true;R.paused=true;cancelAnimationFrame(raf);
 popup(`<h2>🔋 نفدت الطاقة!</h2><p>لا بأس يا ${esc(P.name)}، حاول مرة أخرى.</p>`,[["🔁 إعادة المستوى",()=>startRun(R.i)],["🗺️ الخريطة",showMap,1]]);
}
function spawnRow(){
 const lanes=shuffle([0,1,2]),n=Math.random()<.4?2:1;
 for(let k=0;k<n;k++){const type=["jump","slide","block"][Math.random()*3|0];R.objs.push({type,lane:lanes[k],d:30,ic:L[R.i].obs[["jump","slide","block"].indexOf(type)]})}
 const free=lanes[2],star=Math.random()<.12;
 for(let k=0;k<3;k++)R.objs.push({type:star&&k===1?"star":"coin",lane:free,d:30+k*2});
}
function act(a){
 if(!R||R.paused||!$("game").classList.contains("on"))return;
 if(a==="left")R.lane=Math.max(0,R.lane-1);
 if(a==="right")R.lane=Math.min(2,R.lane+1);
 if(a==="jump"&&R.jump<=0){R.jump=.75;R.slide=0;beep(500,.08,"sine")}
 if(a==="slide"){R.slide=.75;R.jump=0;beep(260,.08,"sine")}
 mark();
}
function update(dt){
 R.flash=Math.max(0,R.flash-dt);R.jump=Math.max(0,R.jump-dt);R.slide=Math.max(0,R.slide-dt);
 R.x+=(R.lane-R.x)*Math.min(1,dt*14);
 R.fx.forEach(f=>f.t-=dt);R.fx=R.fx.filter(f=>f.t>0);
 if(R.gate){
  R.scroll+=dt*4;R.gate.left-=dt;R.gate.d=30*R.gate.left/R.gate.dur;
  const t=$("timer");if(t)t.style.width=Math.max(0,100*R.gate.left/R.gate.dur)+"%";
  if(R.gate.left<=0)closeGate();
  return;
 }
 const speed=10+R.i*.7;
 R.t+=dt;R.scroll+=dt*speed;
 if(R.gi<3&&R.t>=R.nextGate&&!R.objs.some(o=>o.type!=="coin"&&o.type!=="star"&&o.d>0)){openGate();return}
 if(R.gi>=3&&R.t>=R.nextGate){endRun();return}
 if(R.t>=R.spawn&&R.t<R.nextGate-2){spawnRow();R.spawn=R.t+1.5}
 for(const o of R.objs){
  const before=o.d;o.d-=speed*dt;
  if(before>0&&o.d<=0&&o.lane===Math.round(R.x)){
   if(o.type==="coin"){R.coins++;R.score+=10;o.dead=1;beep(1200,.07);R.fx.push({t:.7,s:"+10",lane:o.lane});hud()}
   else if(o.type==="star"){R.energy=Math.min(100,R.energy+15);o.dead=1;beep(1500,.15,"sine");R.fx.push({t:.7,s:"⚡+15",lane:o.lane});hud()}
   else if(!((o.type==="jump"&&R.jump>0)||(o.type==="slide"&&R.slide>0))){R.energy=Math.max(0,R.energy-15);R.flash=.35;o.dead=1;beep(110,.25,"sawtooth");hud();checkEnergy()}
  }
 }
 R.objs=R.objs.filter(o=>!o.dead&&o.d>-2);
}
function proj(lane,d){
 const hz=H*.3,gy=H-130,s=6/(6+Math.max(d,-1.5)),lw=Math.min(W*.3,170);
 return{x:W/2+(lane-1)*lw*s,y:hz+(gy-hz)*s,s,lw:lw*s};
}
function poly(pts,fill){X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fillStyle=fill;X.fill()}
function box(x,y,w,h,c){X.fillStyle=c;X.fillRect(x-w/2,y-h,w,h);poly([[x-w/2,y-h],[x-w/2+w*.12,y-h-w*.12],[x+w/2+w*.12,y-h-w*.12],[x+w/2,y-h]],"#ffffff66");poly([[x+w/2,y-h],[x+w/2+w*.12,y-h-w*.12],[x+w/2+w*.12,y-w*.12],[x+w/2,y]],"#00000055")}
function emoji(t,x,y,s){X.font=s+"px sans-serif";X.textAlign="center";X.textBaseline="middle";X.fillStyle="#fff";X.fillText(t,x,y)}
function runner(g,x,y,u,phase,jump,slide){
 const lift=jump>0?Math.sin(Math.PI*(1-jump/.75))*u*1.5:0;
 g.save();g.fillStyle="#0006";g.beginPath();g.ellipse(x,y,u*.5,u*.13,0,0,7);g.fill();
 g.translate(x,y-lift);if(slide>0)g.scale(1.15,.52);
 const sw=Math.sin(phase)*u*.18;g.lineCap="round";
 const line=(a,b,c,d,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 line(-u*.15,-u*.7,-u*.2,-u*.08-Math.max(0,sw),u*.2,"#26306b");line(u*.15,-u*.7,u*.2,-u*.08-Math.max(0,-sw),u*.2,"#26306b");
 line(-u*.3,-u*1.2,-u*.55,-u*.8+sw,u*.15,"#ffcc99");line(u*.3,-u*1.2,u*.55,-u*.8-sw,u*.15,"#ffcc99");
 const gr=g.createLinearGradient(-u*.35,0,u*.35,0);gr.addColorStop(0,"#ff9f1a");gr.addColorStop(1,"#d6336c");
 line(0,-u*1.15,0,-u*.8,u*.66,gr);
 line(0,-u*1.1,0,-u*.85,u*.34,"#2bc4e8");
 const h=g.createRadialGradient(-u*.1,-u*1.78,u*.05,0,-u*1.68,u*.34);h.addColorStop(0,"#ffe0bd");h.addColorStop(1,"#e0a070");
 g.fillStyle=h;g.beginPath();g.arc(0,-u*1.68,u*.3,0,7);g.fill();
 g.fillStyle="#3b2412";g.beginPath();g.arc(0,-u*1.73,u*.31,Math.PI*.9,Math.PI*2.1);g.fill();
 g.restore();
}
function draw(){
 const l=L[R.i],hz=H*.3;
 const sky=X.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#080822");sky.addColorStop(.35,l.col);sky.addColorStop(1,"#0b0b2a");
 X.fillStyle=sky;X.fillRect(0,0,W,H);
 for(let k=0;k<40;k++){X.fillStyle="#ffffff99";X.fillRect((k*97+R.scroll*(k%3+1))%W,(k*53)%hz,2,2)}
 for(let k=0;k<12;k++){const h=30+(k*37)%70,w=W/12;X.fillStyle="#0d0d33cc";X.fillRect(k*w,hz-h,w-4,h);X.fillStyle="#5ef2ff88";for(let y=hz-h+8;y<hz-6;y+=14)X.fillRect(k*w+6,y,4,5)}
 const a=proj(-.55,60),b=proj(2.55,60),c=proj(2.55,-1.5),e=proj(-.55,-1.5);
 poly([[a.x,a.y],[b.x,b.y],[c.x,c.y],[e.x,e.y]],"#2a2a55");
 for(const ln of [-.5,.5,1.5,2.5]){const p=proj(ln,60),q=proj(ln,-1.5);X.strokeStyle="#5ef2ff";X.lineWidth=2;X.beginPath();X.moveTo(p.x,p.y);X.lineTo(q.x,q.y);X.stroke()}
 for(let k=0;k<10;k++){const z=(k*3-R.scroll%3);const p=proj(-.5,z),q=proj(2.5,z);X.strokeStyle="#ffffff2a";X.beginPath();X.moveTo(p.x,p.y);X.lineTo(q.x,q.y);X.stroke();
  for(const s of [-1.1,3.1]){const m=proj(s,z);emoji(l.ic,m.x,m.y-40*m.s,Math.max(8,46*m.s))}}
 for(const o of R.objs.slice().sort((a,b)=>b.d-a.d)){
  const p=proj(o.lane,o.d),w=p.lw*.75;
  if(o.type==="coin"){X.fillStyle="#ffd54a";X.beginPath();X.ellipse(p.x,p.y-w*.35,w*.2*(Math.abs(Math.cos(R.scroll))*.6+.4),w*.2,0,0,7);X.fill()}
  else if(o.type==="star")emoji("🌟",p.x,p.y-w*.4,w*.55);
  else if(o.type==="jump"){box(p.x,p.y,w,w*.35,"#ff7a00");emoji(o.ic,p.x,p.y-w*.45,w*.35);emoji("⬆️",p.x,p.y-w*.17,w*.25)}
  else if(o.type==="slide"){X.fillStyle="#ccc";X.fillRect(p.x-w/2,p.y-w*1.5,w*.08,w*1.5);X.fillRect(p.x+w*.42,p.y-w*1.5,w*.08,w*1.5);box(p.x,p.y-w*.8,w,w*.6,"#e63977");emoji(o.ic,p.x-w*.2,p.y-w*1.1,w*.32);emoji("⬇️",p.x+w*.2,p.y-w*1.1,w*.32)}
  else{box(p.x,p.y,w,w*1.25,"#6b4bd8");emoji(o.ic,p.x,p.y-w*.8,w*.5);emoji("⛔",p.x,p.y-w*.25,w*.3)}
 }
 if(R.gate)for(let k=0;k<3;k++){const p=proj(k,R.gate.d),w=p.lw*.9;X.strokeStyle=k===R.lane?"#ffd54a":"#5ef2ff";X.lineWidth=Math.max(2,w*.07);X.strokeRect(p.x-w/2,p.y-w*1.3,w,w*1.3);emoji(["①","②","③"][k],p.x,p.y-w*1.5,Math.max(10,w*.28))}
 const me=proj(R.x,0);
 runner(X,me.x,me.y,Math.min(W*.13,60),R.scroll*1.6,R.jump,R.slide);
 R.fx.forEach(f=>{const p=proj(f.lane,0);emoji(f.s,p.x,p.y-130-(0.7-f.t)*70,24)});
 if(R.flash>0){X.fillStyle=`rgba(255,0,0,${R.flash})`;X.fillRect(0,0,W,H)}
}
function loop(ts){
 if(!R||R.over)return;
 raf=requestAnimationFrame(loop);
 const dt=R.last?Math.min(.05,(ts-R.last)/1000):0;R.last=ts;
 if(!R.paused)update(dt);
 if(!R.over)draw();
}
addEventListener("keydown",e=>{
 const m={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"jump",ArrowDown:"slide",KeyA:"left",KeyD:"right",KeyW:"jump",KeyS:"slide",Space:"jump"}[e.code];
 if(m&&$("game").classList.contains("on")){e.preventDefault();act(m)}
});
let tp=null;
cv.addEventListener("pointerdown",e=>tp=[e.clientX,e.clientY]);
cv.addEventListener("pointerup",e=>{if(!tp)return;const dx=e.clientX-tp[0],dy=e.clientY-tp[1];tp=null;if(Math.max(Math.abs(dx),Math.abs(dy))<25)return;act(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy<0?"jump":"slide"))});
document.querySelectorAll("#pad button").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();act(b.dataset.a)}));
function pause(){
 if(!R||R.paused||R.over||!$("game").classList.contains("on"))return;
 R.paused=true;
 popup("<h2>⏸ استراحة</h2>",[["▶️ متابعة",()=>{R.paused=false;R.last=0}],["🗺️ الخريطة",()=>{R.over=true;showMap()},1]]);
}
$("pauseBtn").onclick=pause;
document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});

/* ===== الاختبار القصير ===== */
function endRun(){
 R.over=true;cancelAnimationFrame(raf);R.zi=0;
 popup(`<h2>🏁 وصلت يا ${esc(P.name)}!</h2><p>بقي الاختبار القصير.</p>`,[["📝 ابدأ الاختبار",showQuiz]]);
}
function showQuiz(){
 const q=L[R.i].z[R.zi],box=$("quiz");let locked=false;
 box.innerHTML=`<h2>📝 اختبار المستوى ${R.i+1} — سؤال ${R.zi+1}/3</h2><div class="card"><b>${q[0]}</b></div><div id="opts"></div><div id="fb" class="card" hidden></div>`;
 shuffle(q[1].map((t,k)=>({t,ok:k===0}))).forEach(o=>{
  const b=document.createElement("button");b.className="opt";b.textContent=o.t;if(o.ok)b.dataset.ok=1;
  b.onclick=()=>{
   if(locked)return;locked=true;
   const bonus=answer(o.ok);
   b.classList.add(o.ok?"good":"bad");
   box.querySelector("[data-ok]").classList.add("good");
   $("fb").hidden=false;
   $("fb").innerHTML=`<p>${o.ok?"✅ ممتاز يا "+esc(P.name)+"! +50":"❌ ليست صحيحة."} ${q[2]}</p><p>${bonus}</p><button id="next">التالي</button>`;
   $("next").onclick=()=>{R.zi++;R.zi<3?showQuiz():finishLevel()};
  };
  $("opts").appendChild(b);
 });
 show("quiz");
}
function finishLevel(){
 const passed=R.correct>=4,i=R.i;
 if(passed){
  R.score+=100;
  const old=P.best[i];
  if(!old||R.score>old.score||(R.score===old.score&&R.correct>old.correct))P.best[i]={score:R.score,correct:R.correct,wrong:R.wrong,coins:R.coins};
  if(done()===L.length&&!P.serial){
   const d=new Date();
   P.date=`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")}`;
   P.serial=`PR-${d.getFullYear()}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  }
  save();win();confetti();
 }
 const last=i===L.length-1;
 $("levelEnd").innerHTML=`<h2>${passed?"🎉 اجتزت المستوى يا "+esc(P.name)+"!":"💪 اقتربت يا "+esc(P.name)}</h2>
 <div class="card">الإجابات الصحيحة: ${R.correct} من 6<br>العملات: ${R.coins}<br>نقاط هذه المحاولة: <b>${R.score}</b><br>أفضل نتيجة: ${P.best[i]?P.best[i].score:"—"}<br>المجموع الكلي: <b>${total()}</b></div>
 ${passed?"":"<p>تحتاج 4 إجابات صحيحة على الأقل.</p>"}
 ${passed&&!last?'<button id="nx">المستوى التالي ⏭️</button>':""}
 ${done()===L.length?'<button id="fin">🏆 النتائج النهائية</button>':""}
 <button class="alt" id="re">🔁 إعادة المستوى</button><button class="alt" id="mp">🗺️ الخريطة</button>`;
 if($("nx"))$("nx").onclick=()=>showIntro(i+1);
 if($("fin"))$("fin").onclick=showResults;
 $("re").onclick=()=>showIntro(i);$("mp").onclick=showMap;
 show("levelEnd");
}

/* ===== النتائج والشهادة ===== */
function stats(){
 const v=Object.entries(P.best);
 const c=v.reduce((a,[,r])=>a+r.correct,0),w=v.reduce((a,[,r])=>a+r.wrong,0);
 const pct=c+w?100*c/(c+w):0;
 const best=v.slice().sort((a,b)=>b[1].correct-a[1].correct||b[1].score-a[1].score)[0];
 const grade=pct>=90?"عالم فيزياء متميز":pct>=80?"خبير في الفيزياء":pct>=70?"مستكشف فيزيائي":"باحث في طريق التميز";
 return{c,w,pct,grade,best:best?L[best[0]].n:"—"};
}
function showResults(){
 if(done()<L.length)return;
 const s=stats();
 const row=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
 $("results").innerHTML=`<h2>🏆 مبارك يا ${esc(P.name)}!</h2><div class="card"><table>
 ${row("اسم الطالب",esc(P.name))}${row("الصف والشعبة",esc(P.cls))}${row("مجموع النقاط",total())}${row("المستويات المكتملة",done()+" / "+L.length)}
 ${row("الإجابات الصحيحة",s.c)}${row("الإجابات الخاطئة",s.w)}${row("نسبة الإجابات الصحيحة",Math.floor(s.pct)+"%")}${row("أفضل مستوى أداءً",s.best)}${row("التقدير النهائي",s.grade)}</table></div>
 <button id="ct">🎓 شهادة الإنجاز والطباعة</button><button id="sh">📤 مشاركة النتيجة</button><button class="alt" id="mp2">🗺️ الخريطة</button>`;
 $("ct").onclick=showCert;$("sh").onclick=shareResult;$("mp2").onclick=showMap;
 show("results");win();confetti();
}
$("resBtn").onclick=showResults;

let certCanvas=null;
function drawCert(){
 const c=document.createElement("canvas");c.width=2339;c.height=1654;
 const g=c.getContext("2d"),W2=c.width,mid=W2/2,s=stats();
 g.fillStyle="#fffdf6";g.fillRect(0,0,W2,c.height);
 [["#14275c",36,50],["#c9a227",12,92],["#14275c",4,116]].forEach(([col,lw,m])=>{g.strokeStyle=col;g.lineWidth=lw;g.strokeRect(m,m,W2-2*m,c.height-2*m)});
 for(const [x,y] of [[92,92],[W2-92,92],[92,c.height-92],[W2-92,c.height-92]]){g.fillStyle="#c9a227";g.beginPath();g.arc(x,y,34,0,7);g.fill()}
 const atom=(x,y,r)=>{g.save();g.translate(x,y);g.strokeStyle="#2b7fb855";g.lineWidth=5;for(let k=0;k<3;k++){g.beginPath();g.ellipse(0,0,r,r*.36,k*Math.PI/3,0,7);g.stroke()}g.fillStyle="#c9a22799";g.beginPath();g.arc(0,0,r*.13,0,7);g.fill();g.restore()};
 atom(320,320,130);atom(W2-320,320,130);
 g.fillStyle="#2b7fb833";g.font="bold 80px serif";g.textAlign="center";
 g.fillText("P = F / A",330,640);g.fillText("D = m / V",W2-330,640);
 g.direction="rtl";
 const tx=(t,y,size,col="#222",bold=false,x=mid,max=1900)=>{g.font=`${bold?"bold ":""}${size}px "Traditional Arabic","Noto Naskh Arabic","Geeza Pro",Tahoma,Arial`;g.fillStyle=col;g.textAlign="center";g.fillText(t,x,y,max)};
 tx("المملكة الأردنية الهاشمية",220,60,"#14275c",true);
 tx("وزارة التربية والتعليم وتنمية الموارد البشرية",300,52,"#14275c",true);
 tx("مدرسة حرثا الثانوية للبنين",378,50,"#14275c");
 tx("شهادة إنجاز وتميز في عالم الفيزياء",510,90,"#9a7410",true);
 tx("تُمنح هذه الشهادة للطالب:",600,48);
 tx(P.name,715,92,"#14275c",true);
 tx("من الصف: "+P.cls,805,48);
 tx("تقديراً لمشاركته المتميزة وإتمامه مستويات لعبة PHYSICS RUSH، ونجاحه في تطبيق",895,44);
 tx("القواعد والمفاهيم الفيزيائية، وتحقيقه مجموع:",960,44);
 tx(total()+" نقطة",1055,70,"#9a7410",true);
 tx("بتقدير: "+s.grade,1140,56,"#14275c",true);
 tx("مع تمنياتنا له بمزيد من النجاح والإبداع والتميز.",1220,44);
 const col=(x,a,b)=>{tx(a,1300,40,"#9a7410",true,x,600);tx(b,1365,44,"#14275c",true,x,600)};
 col(W2-480,"تصميم اللعبة وتطويرها:","الطالب عمرو ثامر عبيدات");
 col(mid,"بإشراف المعلمين:","لينا مصاروه – إبراهيم الطيار");
 col(480,"بمتابعة مدير المدرسة:","محمد عبيدات");
 tx("مدرسة حرثا الثانوية للبنين",1432,40,"#14275c",true);
 tx("تاريخ الإصدار: "+P.date,1500,32,"#555",false,W2-520);
 g.direction="ltr";tx("Serial: "+P.serial,1500,32,"#555",false,520);
 return c;
}
function showCert(){
 if(done()<L.length)return;
 certCanvas=drawCert();
 const url=certCanvas.toDataURL("image/jpeg",.93);
 $("certImg").src=url;$("printImg").src=url;
 show("cert");
}
function makePdf(canvas){
 const bin=atob(canvas.toDataURL("image/jpeg",.93).split(",")[1]);
 const content="q 841.89 0 0 595.28 0 0 cm /Im0 Do Q";
 const objs=["<</Type/Catalog/Pages 2 0 R>>","<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>",
  `<</Type/XObject/Subtype/Image/Width ${canvas.width}/Height ${canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bin.length}>>\nstream\n${bin}\nendstream`,
  `<</Length ${content.length}>>\nstream\n${content}\nendstream`];
 let pdf="%PDF-1.4\n";const off=[];
 objs.forEach((o,k)=>{off.push(pdf.length);pdf+=`${k+1} 0 obj\n${o}\nendobj\n`});
 const x=pdf.length;
 pdf+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
 const bytes=new Uint8Array(pdf.length);for(let k=0;k<pdf.length;k++)bytes[k]=pdf.charCodeAt(k)&255;
 return new Blob([bytes],{type:"application/pdf"});
}
$("pdfBtn").onclick=()=>{
 const a=document.createElement("a");a.href=URL.createObjectURL(makePdf(certCanvas));a.download="physics-rush-certificate.pdf";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$("printBtn").onclick=()=>window.print();
$("backBtn").onclick=showMap;

/* مشاركة النتيجة */
function shareText(){
 const s=stats();
 return `🏆 أنهيت لعبة PHYSICS RUSH\n👤 ${P.name} (${P.cls})\n⭐ مجموع النقاط: ${total()}\n✅ نسبة الإجابات الصحيحة: ${Math.floor(s.pct)}%\n🎓 التقدير: ${s.grade}\n🏫 مدرسة حرثا الثانوية للبنين`;
}
function shareResult(){
 if(done()<L.length)return;
 const text=shareText(),t=encodeURIComponent(text),card=drawCert();
 const bytes=Uint8Array.from(atob(card.toDataURL("image/jpeg",.93).split(",")[1]),c=>c.charCodeAt(0));
 const file=new File([bytes],"physics-rush-result.jpg",{type:"image/jpeg"});
 const link=(href,label)=>`<a href="${href}" target="_blank" rel="noopener"><button type="button">${label}</button></a>`;
 popup(`<h2>📤 شارك نتيجتك</h2><textarea id="shareTxt" readonly rows="6" style="width:100%;font:inherit;border-radius:10px;padding:8px">${esc(text)}</textarea>
 <div><button id="nativeShare" hidden>📲 مشاركة صورة الشهادة</button></div>
 ${link("https://wa.me/?text="+t,"واتساب")}${link("https://twitter.com/intent/tweet?text="+t,"X")}
 <button id="copyTxt">📋 نسخ النص</button><button id="saveImg">🖼️ حفظ الصورة</button>
 <p><small>لفيسبوك وإنستغرام: احفظ الصورة ثم ارفعها في منشور.</small></p>`,[["إغلاق",()=>{},1]]);
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  $("nativeShare").hidden=false;
  $("nativeShare").onclick=()=>navigator.share({files:[file],text}).catch(()=>{});
 }
 $("copyTxt").onclick=()=>{
  const fallback=()=>{$("shareTxt").select();$("copyTxt").textContent=document.execCommand("copy")?"✅ تم النسخ":"حدّد النص وانسخه"};
  navigator.clipboard?navigator.clipboard.writeText(text).then(()=>$("copyTxt").textContent="✅ تم النسخ",fallback):fallback();
 };
 $("saveImg").onclick=()=>{
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=file.name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
}
$("shareCert").onclick=shareResult;

/* بدء */
soundLabels();
(function(){
 const last=store.get("prush:last");if(last){$("name").value=last.name;$("cls").value=last.cls}
 const h=$("hero").getContext("2d");let p=0;
 (function anim(){
  requestAnimationFrame(anim);if(!$("login").classList.contains("on"))return;
  p+=.12;h.clearRect(0,0,300,220);
  h.strokeStyle="#5ef2ff";h.lineWidth=2;for(let k=0;k<3;k++){h.beginPath();h.ellipse(150,110,130,45,k*Math.PI/3+p*.08,0,7);h.stroke()}
  runner(h,150,190,70,p,0,0);
  ["⚖️","🚢","✈️"].forEach((e,k)=>{h.font="28px sans-serif";h.textAlign="center";h.fillText(e,150+Math.cos(p*.2+k*2.1)*120,115+Math.sin(p*.2+k*2.1)*80)});
 })();
})();
