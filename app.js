// Text: [English, Simplified Chinese, Kids English, Kids Chinese]. Kids slots fall back to the normal text.
const T = {
  tScroll:["Scroll art","古卷"], tKids:["Kids","童趣"],
  vtitle:["隋唐史","隋唐史"],
  kicker:["Chapter Four","第四章","Chapter Four · Time-Travel Adventure!","第四章 · 穿越时空大冒险！"],
  subtitle:["The Sui and Tang Dynasties","隋唐两朝"],
  years:["581 — 907 AD","公元 581 — 907 年","Let's travel back more than 1,400 years!","一起回到一千四百多年前吧！"],
  scroll:["SCROLL ↓","向下滑动 ↓","Scroll down to start ↓","往下滑，出发啦 ↓"],
  seal:["隋唐","隋唐","糖","糖"],
  prologue:["After nearly three centuries of division, one dynasty gathered the empire back together — and the next showed the world what a united China could become.",
            "历经近三百年的分裂，一个王朝将天下重新统一；而下一个王朝，向世界展示了统一的中国能够成就怎样的辉煌。",
            "Long, long ago, China was broken into pieces like a jigsaw puzzle. Then two dynasties put it back together — and made it shine!",
            "很久很久以前，中国像一幅被打散的拼图。后来，两个王朝把它重新拼好——还让它闪闪发光！"],
  hello:["","",
         "<b>Hi! I'm Tangtang 糖糖</b>, a royal cat from Chang'an. Follow me on a 300-year adventure — look out for my <b>Did you know?</b> notes, and there's a quiz at the end!",
         "<b>你好！我是糖糖</b>，来自长安城的御猫。跟我一起踏上三百年的大冒险吧！留意我的<b>“你知道吗？”</b>小贴士，最后还有小测验哦！"],
  dyk:["Did you know?","你知道吗？","Did you know?","你知道吗？"],
  r1:["Sui founded","隋朝建立"], r2:["China reunited","南北统一"], r3:["Grand Canal era","大运河时代"], r4:["Tang founded","唐朝建立"],
  r5:["Wei River pact","渭水之盟"], r6:["Turks defeated","大破东突厥"], r7:["Wencheng to Tubo","文成公主入藏"], r8:["Wu Zetian's Zhou","武周建立"],
  r9:["An Lushan revolts","安禄山起兵"], r10:["Tang falls","唐朝灭亡"],
  suiSub:["The Sui · 581–618","隋朝 · 581–618"],
  h1:['One Empire Again <span class="alt">統一</span>','天下一统 <span class="alt">One Empire Again</span>',
      'Putting China Back Together <span class="alt">统一</span>','把中国拼回来 <span class="alt">Reunification</span>'],
  p1:["Yang Jian — Emperor Wen — crossed the Yangtze and took Jiankang. North and south were united for the first time since 316.",
      "杨坚（隋文帝）挥师渡江，攻克建康。自公元316年以来，南北第一次重归一统。",
      "Emperor Wen of Sui sailed his big boats across the Yangtze River. After almost 300 years apart, north and south China became one family again!",
      "隋文帝带着大船渡过长江。分开了将近三百年的南方和北方，终于又成了一家人！"],
  fk1:["","","Before the Sui, China had been split for almost 300 years. That's about ten generations of grandparents!","在隋朝之前，中国分裂了将近三百年——差不多是十代人的时间！"],
  d2:["EMPEROR YANG · 604–618","隋炀帝 · 604–618","EMPEROR YANG · 604–618","隋炀帝 · 604–618"],
  h2:['The Grand Canal <span class="alt">大運河</span>','大运河 <span class="alt">The Grand Canal</span>',
      'The Giant Water Road <span class="alt">大运河</span>','超长的水上公路 <span class="alt">The Grand Canal</span>'],
  p2:["Old waterways linked into one artery, carrying southern rice to the northern capitals — a lifeline every later dynasty kept alive.",
      "旧有的河道被连成一条大动脉，把南方的稻米运往北方都城——此后历代王朝都悉心维护这条命脉。",
      "Emperor Yang joined many rivers into one super-long canal. Boats carried rice from the rainy south to the busy north — a delivery route made of water!",
      "隋炀帝把许多条河连成一条超长的运河。小船把南方的大米运到北方——这是一条用水做成的快递路线！"],
  fk2:["","","The Grand Canal is the longest canal in the world, and boats still sail on parts of it today!","大运河是世界上最长的运河，今天还有船在部分河段上航行呢！"],
  h3:['A Brief, Brilliant Dynasty <span class="alt">隋亡</span>','短暂而辉煌的王朝 <span class="alt">The Fall of the Sui</span>',
      'Too Much Hard Work! <span class="alt">隋亡</span>','太累啦！ <span class="alt">The Fall of the Sui</span>'],
  p3:["Forced labour and failed wars against Goguryeo broke the people's patience. Emperor Yang died at Jiangdu; his cousin Li Yuan founded the Tang.",
      "繁重的劳役和远征高句丽的失败耗尽了百姓的耐心。隋炀帝死于江都，他的表兄李渊建立了唐朝。",
      "Emperor Yang made people build too much and fight too many wars. Everyone grew tired and upset, and the Sui lasted only 37 years. Then Li Yuan started the Tang!",
      "隋炀帝让百姓干太多活、打太多仗，大家又累又不开心，隋朝只维持了37年。接着，李渊建立了唐朝！"],
  qinhan:["QIN · HAN","秦 · 汉"], suitang:["SUI · TANG","隋 · 唐"],
  parallel:["A short-lived unifier lays the foundations; a long-lived successor builds the civilisation.",
            "短命的统一者奠定基础，长久的继承者成就文明。",
            "Big lesson: being strong isn't enough — a good ruler must take care of the people too!",
            "小道理：光有力量还不够，好的君主还要照顾好百姓！"],
  tangSub:["The Tang · 618–907","唐朝 · 618–907"],
  h4:['The Reign of Zhenguan <span class="alt">貞觀之治</span>','贞观之治 <span class="alt">The Reign of Zhenguan</span>',
      'The Emperor Who Listened <span class="alt">贞观之治</span>','会听意见的皇帝 <span class="alt">The Reign of Zhenguan</span>'],
  p4:["Emperor Taizong (Li Shimin) chose able ministers and welcomed criticism — above all from the blunt Wei Zheng. The Tang Code and imperial examinations took shape.",
      "唐太宗李世民任用贤能、虚心纳谏，尤其倚重直言敢谏的魏征。《唐律》与科举制度在这一时期逐步成形。",
      "Emperor Taizong let his minister Wei Zheng tell him when he was wrong. Would you dare tell an emperor he made a mistake? Wei Zheng did — and Taizong was grateful!",
      "唐太宗允许大臣魏征指出他的错误。你敢对皇帝说“你错了”吗？魏征就敢——而太宗还很感激他！"],
  fk3:["","","When Wei Zheng died, Taizong said he had lost a mirror — one that showed him his own mistakes.","魏征去世后，唐太宗说自己失去了一面“镜子”——一面能照出自己过错的镜子。"],
  h5:['Patience, then Power <span class="alt">渭水之盟</span>','先和后战 <span class="alt">The Wei River Alliance</span>',
      'A Promise on the Bridge <span class="alt">渭水之盟</span>','桥上的约定 <span class="alt">The Wei River Alliance</span>'],
  p5:['With Jieli Khan\'s cavalry near Chang\'an, Taizong rode out and won a truce sealed with a white horse. Four years later, Li Jing\'s army crushed the Eastern Turks — and Taizong became the "Heavenly Khagan" <span class="zh">天可汗</span>.',
      "颉利可汗的骑兵逼近长安，唐太宗亲临渭水，以白马为誓订立和约。四年后，李靖大破东突厥，太宗被尊为“天可汗”。",
      'When a huge army came near the capital, Taizong bravely rode out to talk instead of fight. They made a promise with a white horse. Four years later the Tang was strong enough to win — and Taizong got a super title: "Heavenly Khagan"!',
      "大军逼近都城时，唐太宗勇敢地骑马出去谈判，而不是打仗。双方用一匹白马立下约定。四年后，唐朝变得足够强大，打了胜仗——太宗还得到一个超酷的称号：“天可汗”！"],
  h6:['Princess Wencheng <span class="alt">文成公主</span>','文成公主 <span class="alt">Princess Wencheng</span>',
      'A Princess Builds a Bridge <span class="alt">文成公主</span>','公主架起友谊桥 <span class="alt">Princess Wencheng</span>'],
  p6:["Sent across the mountains to marry Songtsen Gampo of Tubo, she carried Tang crafts and learning to Lhasa — a bridge built by diplomacy, not armies.",
      "她翻山越岭，远嫁吐蕃赞普松赞干布，把唐朝的工艺与学问带到拉萨——这是一座由外交而非武力架起的桥梁。",
      "Princess Wencheng crossed snowy mountains to marry King Songtsen Gampo of Tibet. She brought books, seeds and crafts — making friends instead of enemies!",
      "文成公主翻过雪山，远嫁吐蕃的松赞干布。她带去了书籍、种子和手艺——用友谊代替了战争！"],
  d7:["THE GOLDEN AGE","大唐盛世","THE GOLDEN AGE","金色时代"],
  h7:['Chang\'an &amp; the Silk Road <span class="alt">絲綢之路</span>','长安与丝绸之路 <span class="alt">Chang\'an &amp; the Silk Road</span>',
      'The Busiest City on Earth <span class="alt">长安</span>','全世界最热闹的城市 <span class="alt">Chang\'an</span>'],
  p7:["One of the world's great cities — Persians, Sogdians, Koreans and Japanese trading silk, spices and ideas beneath its gates.",
      "当时世界上最伟大的城市之一——波斯人、粟特人、朝鲜人和日本人在它的城门下交换丝绸、香料与思想。",
      "Camels, silk, spices and visitors from faraway lands! Chang'an was like a giant party where people came to trade and share ideas.",
      "骆驼、丝绸、香料，还有来自远方的客人！长安就像一场超大的聚会，大家都来这里做买卖、交朋友。"],
  fk4:["","","Chang'an may have had about a million people — one of the biggest cities on Earth at the time!","长安城可能住着大约一百万人，是当时地球上最大的城市之一！"],
  s1:["years of Tang rule","年唐朝国祚","years the Tang lasted","年：唐朝延续的时间"],
  s2:["teachings: Confucian, Daoist, Buddhist","种学说：儒、道、佛","big ideas: Confucian, Daoist, Buddhist","种学说：儒、道、佛"],
  s3:["empress who ruled in her own name","位以自己名义称帝的女皇","woman emperor — ever!","位女皇帝——史上唯一！"],
  s4:["neighbours shaped by the Tang Code — Korea, Japan, Vietnam","个受《唐律》影响的邻国：朝鲜、日本、越南","neighbours who copied Tang laws: Korea, Japan, Vietnam","个学习唐朝法律的邻国：朝鲜、日本、越南"],
  f1:["The Poets","诗人","Poetry Superstars","诗歌巨星"], f1s:["李白 · 杜甫 · 王維","李白 · 杜甫 · 王维","李白 · 杜甫 · 王维","李白 · 杜甫 · 王维"],
  f1p:["Li Bai's moonlit freedom, Du Fu's compassion for the suffering, Wang Wei's painterly stillness.","李白的月下逍遥，杜甫的悲悯百姓，王维的诗中有画。",
       "Li Bai wrote about the moon, Du Fu about people's feelings, Wang Wei about nature. Children in China still learn their poems today!","李白写月亮，杜甫写百姓的心情，王维写大自然。今天的中国小朋友还在背他们的诗呢！"],
  f2:["Xuanzang","玄奘","The Super-Long Walk","最远的一次远足"], f2s:["玄奘 · 602–664","602–664","玄奘 Xuanzang","玄奘 · 602–664"],
  f2p:["Walked to India for the sutras and spent his life translating them — later the seed of <i>Journey to the West</i>.","西行印度求取真经，毕生翻译佛典——后来成为《西游记》的灵感来源。",
       "Xuanzang walked all the way to India to find Buddhist books. His trip inspired the Monkey King story, <i>Journey to the West</i>!","玄奘一路走到印度去取佛经。他的旅程后来启发了孙悟空的故事——《西游记》！"],
  f3:["Wu Zetian","武则天","The Only Woman Emperor","唯一的女皇帝"], f3s:["武則天 · r. 690–705","690–705 年在位","武则天 Wu Zetian","武则天 · 690–705"],
  f3p:["China's only woman to rule as emperor in her own right, proclaiming her own Zhou dynasty.","中国历史上唯一正式称帝的女性，建立了自己的周朝。",
       "Wu Zetian became emperor herself — the only woman in all of Chinese history to do it!","武则天自己当上了皇帝——她是中国历史上唯一的女皇帝！"],
  fk5:["","","Xuanzang's journey took about 17 years, and he carried home hundreds of scrolls!","玄奘的旅程大约花了17年，他带回了几百部经书！"],
  h8:['The An Lushan Rebellion <span class="alt">安史之亂</span>','安史之乱 <span class="alt">The An Lushan Rebellion</span>',
      'A Big Storm <span class="alt">安史之乱</span>','一场大风暴 <span class="alt">The An Lushan Rebellion</span>'],
  p8:["The court fled Chang'an. The rebellion was put down, but power slipped to regional governors — the golden age never returned.",
      "朝廷被迫逃离长安。叛乱虽被平定，权力却落入地方节度使手中——盛世从此一去不复返。",
      "A general named An Lushan rebelled, and the emperor had to leave the capital. Peace came back, but the Tang was never as strong again.",
      "一位叫安禄山的将军起兵造反，皇帝只好离开都城。后来虽然恢复了和平，唐朝却再也没有以前那么强大了。"],
  qTitle:["","","Quiz Time with Tangtang!","糖糖小测验！"],
  qLead:["","","Tap an answer. How many can you get right?","点一点答案，看看你能答对几题？"],
  e1:["907 — the Tang falls; the Five Dynasties begin.","907 年，唐朝灭亡，五代十国开始。","In 907, the Tang story came to an end.","907年，唐朝的故事结束了。"],
  e2:["The Sui gave China back its unity.<br>The Tang gave that unity its grandeur.","隋朝让中国重归统一，<br>唐朝让统一焕发辉煌。",
      "But its poems, stories and ideas are still with us.<br>History never really disappears!","但它的诗歌、故事和思想一直陪伴着我们。<br>历史从来不会真正消失！"],
  e3:["盛世長存","盛世长存","盛世长存","盛世长存"],
  footer:['Adapted from <i>Chapter Four: The Sui and Tang Dynasties 隋唐史</i>','改编自《第四章：隋唐史》']
};
const ALT = {
  "01-changan":["Chang'an at dusk","黄昏时的长安城"],"02-reunification":["Sui fleet crossing the Yangtze","隋军渡江"],
  "03-grand-canal":["Grain boats on the Grand Canal","大运河上的运粮船"],"04-fall-of-sui":["The last days of the Sui","隋朝末年"],
  "05-taizong-court":["Emperor Taizong hears a frank minister","唐太宗虚心纳谏"],"06-wei-river":["The meeting at the Wei River","渭水之盟"],
  "07-wencheng":["Princess Wencheng's journey to Tibet","文成公主入藏"],"08-silk-road":["The market of Chang'an","长安的集市"],
  "09-li-bai":["A Tang poet toasts the moon","唐代诗人举杯邀月"],"10-xuanzang":["Xuanzang crossing the desert","玄奘穿越沙漠"],
  "11-wu-zetian":["Wu Zetian on the throne","武则天登基"],"12-an-lushan":["The court leaves Chang'an","朝廷离开长安"],
  "13-ruins":["A Tang palace terrace at sunset","夕阳下的唐宫遗址"]
};
const QUIZ = [
  {q:["Which dynasty put China back together in 589?","589年，是哪个王朝重新统一了中国？"], a:[["Sui","隋朝"],["Han","汉朝"],["Song","宋朝"]], r:0},
  {q:["What did boats on the Grand Canal mostly carry north?","大运河上的船主要把什么运往北方？"], a:[["Gold","黄金"],["Rice","大米"],["Snow","雪"]], r:1},
  {q:["Which animal sealed the promise at the Wei River?","渭水之盟用什么动物来立誓？"], a:[["A panda","熊猫"],["A dragon","龙"],["A white horse","白马"]], r:2},
  {q:["Who crossed snowy mountains to make friends with Tibet?","谁翻过雪山，与吐蕃结下友谊？"], a:[["Princess Wencheng","文成公主"],["Li Bai","李白"],["Emperor Yang","隋炀帝"]], r:0},
  {q:["Whose journey inspired the Monkey King story?","谁的旅程启发了孙悟空的故事？"], a:[["Wei Zheng","魏征"],["Xuanzang","玄奘"],["An Lushan","安禄山"]], r:1},
  {q:["Who was China's only woman emperor?","谁是中国唯一的女皇帝？"], a:[["Wu Zetian","武则天"],["Princess Wencheng","文成公主"],["Yang Jian","杨坚"]], r:0}
];
const QMSG = {
  right:["Yes! Great job!","答对啦！真棒！"], wrong:["Not quite — the right answer is glowing green.","差一点点——正确答案已经亮成绿色啦。"],
  score:(n,t,i)=>i? `你答对了 ${n} / ${t} 题！${n===t?"🎉 你是隋唐小专家！":"再读一读，试试全部答对！"}`
                  : `You got ${n} out of ${t}! ${n===t?"🎉 You're a Sui–Tang expert!":"Read the story again and try for full marks!"}`
};

const state={lang:"en",style:"scroll"}, quiz={answered:{},right:0};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const q=new URLSearchParams(location.search);
state.lang = ["zh","en"].includes(q.get("lang")) ? q.get("lang") : (store.get("cnst-lang")||"en");
state.style = ["kids","scroll"].includes(q.get("style")) ? q.get("style") : (store.get("cnst-style")||"scroll");
const L=()=>state.lang==="zh"?1:0;

function txt(k){const v=T[k]; if(!v) return null; const i=L(); return (state.style==="kids" && v[i+2]) ? v[i+2] : v[i];}
function renderQuiz(){
  const box=document.getElementById("qbox"); if(!box) return; const i=L();
  box.innerHTML="";
  QUIZ.forEach((item,n)=>{
    const c=document.createElement("div"); c.className="qcard";
    c.innerHTML=`<h4>${n+1}. ${item.q[i]}</h4><div class="qopts"></div><div class="qfb" aria-live="polite"></div>`;
    const opts=c.querySelector(".qopts"), fb=c.querySelector(".qfb");
    item.a.forEach((a,j)=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=a[i];
      const done=quiz.answered[n];
      if(done!==undefined){ if(j===item.r) b.classList.add("right"); if(j===done && done!==item.r) b.classList.add("wrong"); }
      b.addEventListener("click",()=>{
        if(quiz.answered[n]!==undefined) return;
        quiz.answered[n]=j; if(j===item.r) quiz.right++;
        renderQuiz();
      });
      opts.appendChild(b);
    });
    if(quiz.answered[n]!==undefined){ const ok=quiz.answered[n]===item.r; fb.className="qfb "+(ok?"ok":"no"); fb.textContent=ok?QMSG.right[i]:QMSG.wrong[i]; }
    box.appendChild(c);
  });
  const done=Object.keys(quiz.answered).length;
  document.getElementById("score").textContent = done===QUIZ.length ? QMSG.score(quiz.right,QUIZ.length,i) : "";
}
function applyText(){
  const i=L();
  document.documentElement.lang = i?"zh-Hans":"en";
  document.title = i ? "隋唐 · 隋唐两朝" : "隋唐 · The Sui and Tang Dynasties";
  document.querySelectorAll("[data-k]").forEach(el=>{const v=txt(el.dataset.k); if(v!==null) el.innerHTML=v;});
  document.querySelectorAll("img[data-img]").forEach(im=>{const a=ALT[im.dataset.img]; if(a) im.alt=a[i];});
  renderQuiz();
}
function applyStyle(animate){
  document.body.classList.toggle("kids", state.style==="kids");
  const dir = state.style==="kids" ? "img/kids/" : "img/";
  document.querySelectorAll("img[data-img]").forEach(im=>{
    const src=dir+im.dataset.img+".jpg";
    if(im.getAttribute("src")===src) return;
    if(!animate){ im.src=src; return; }
    im.classList.add("fading");
    const pre=new Image(); pre.onload=pre.onerror=()=>{ im.src=src; requestAnimationFrame(()=>im.classList.remove("fading")); };
    pre.src=src;
  });
}
function sync(){
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.lang===state.lang)));
  document.querySelectorAll("[data-style]").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.style===state.style)));
  const p=new URLSearchParams(location.search);
  state.lang==="zh"?p.set("lang","zh"):p.delete("lang");
  state.style==="kids"?p.set("style","kids"):p.delete("style");
  const s=p.toString(); try{history.replaceState(null,"",location.pathname+(s?"?"+s:"")+location.hash)}catch(e){}
  store.set("cnst-lang",state.lang); store.set("cnst-style",state.style);
}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{state.lang=b.dataset.lang;applyText();sync();}));
document.querySelectorAll("[data-style]").forEach(b=>b.addEventListener("click",()=>{state.style=b.dataset.style;applyStyle(true);applyText();sync();}));
applyStyle(false); applyText(); sync();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const vt=document.getElementById("vtitle"), hero=document.querySelector(".hero");
addEventListener("scroll",()=>vt.classList.toggle("on",scrollY>hero.offsetHeight*.8),{passive:true});

// Event analytics (GoatCounter). Safe no-op if the counter is blocked or not loaded.
function track(name){ try{ if(window.goatcounter && window.goatcounter.count) window.goatcounter.count({path:"event/"+name, title:name, event:true}); }catch(e){} }
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>track("lang-"+b.dataset.lang)));
document.querySelectorAll("[data-style]").forEach(b=>b.addEventListener("click",()=>track("style-"+b.dataset.style)));
document.getElementById("qbox")?.addEventListener("click",()=>{ if(Object.keys(quiz.answered).length===QUIZ.length && !quiz.sent){ quiz.sent=true; track("quiz-done-"+quiz.right+"of"+QUIZ.length); } });
