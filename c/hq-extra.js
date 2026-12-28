/* Coach HQ extras (Dec 28): bigger taps, refresh, search, notes, Scorps shortcuts,
   Today cards (countdown, tonight, red flags, weekly recap). Coach key comes from this
   phone's saved coach code (same as the Scorps coach page). Nothing private is in this file. */
(function(){
var SHEET="https://script.google.com/macros/s/AKfycbx1NPKLJiIGyqd8VMboVVsiruSbNSO4BIWkEY58r6IEsD91cIvEXJOcESNhzwOyfdkK/exec";
var ROOT="https://scorpsbaseballjb3.github.io";
var COACH=ROOT+"/scorps/coach-82657/";
function $(s,r){return (r||document).querySelector(s)}
function key(){try{return localStorage.getItem("coachkey")||""}catch(e){return ""}}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(x){}}
function fr(u){return u+(u.indexOf('?')<0?'?':'&')+'t='+Date.now()}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var NOW=new Date(),TODAY=iso(NOW);

/* ---------- 14: bigger tap targets ---------- */
var css=document.createElement("style");css.textContent=
".tabs button{padding:14px 2px!important;font-size:15px!important;min-height:52px}"+
".sw button,.sw select{min-height:46px;font-size:15px!important;padding:8px 14px!important}"+
"#hqtools{position:fixed;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column-reverse;gap:8px;z-index:20;align-items:flex-end}"+
"#hqtools button{width:48px;height:48px;border-radius:50%;border:0;background:#1F5135;color:#fff;font-size:21px;box-shadow:0 3px 10px rgba(0,0,0,.3)}"+
"#hqtools .more{display:none;flex-direction:column;gap:8px}#hqtools.open .more{display:flex}#hqtools #hqmenu{opacity:.88}"+
"#today .w{padding-bottom:90px}"+
".hqov{position:fixed;inset:0;background:rgba(10,20,15,.55);z-index:30;display:flex;align-items:flex-start;justify-content:center;padding:calc(60px + env(safe-area-inset-top)) 12px 12px}"+
".hqov .bx{background:#fff;border-radius:18px;width:100%;max-width:560px;padding:14px;max-height:80vh;overflow:auto}"+
".hqov input,.hqov textarea{width:100%;font:500 17px system-ui;border:2px solid #1F5135;border-radius:12px;padding:12px}"+
".hqov .r{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 4px;border-bottom:1px solid #e3e9e5}"+
".hqov .r button{border:2px solid #1F5135;background:#fff;color:#1F5135;border-radius:10px;padding:8px 10px;font-weight:800;font-size:14px;min-height:44px}"+
".hqov .x{float:right;border:0;background:none;font-size:26px;line-height:1;color:#5d6b64}"+
".hqbad{background:#d93a4a!important;color:#fff!important}"+
".flag li{color:#7a0f2e}";
document.head.appendChild(css);

/* ---------- helpers to drive the existing tabs/iframes ---------- */
function goTab(t){var b=$('.tabs button[data-t='+t+']');if(b)b.click()}
function openIn(t,src){goTab(t);var f=document.getElementById('f-'+t);if(!f)return;f.removeAttribute('srcdoc');f.src=fr(src);ls('hq_'+t,src);
  document.querySelectorAll('.sw[data-g='+t+'] button').forEach(function(x){x.classList.toggle('on',x.dataset.src===src)})}

/* ---------- 1: Scorps shortcuts ---------- */
var sw=$('.sw[data-g=scorps]');
if(sw&&!$('[data-hq=chart]',sw)){var coachBtn=[].slice.call(sw.querySelectorAll('button')).filter(function(b){return /coach-82657/.test(b.dataset.src||"")})[0];
  [["chart","⚾ Bullpen chart","s-chart"],["pat","💵 Pat pay","s-pat"],["rf","📝 Reflections","s-rf"]].reverse().forEach(function(x){
    var b=document.createElement("button");b.dataset.hq=x[0];b.dataset.src=COACH+"?open="+x[2];b.textContent=x[1];
    b.onclick=function(){openIn('scorps',b.dataset.src)};if(coachBtn)coachBtn.after(b);else sw.appendChild(b)})}

/* ---------- 8: refresh (button + pull down on Today) ---------- */
var tools=document.createElement("div");tools.id="hqtools";
tools.innerHTML='<button type=button id=hqmenu aria-label="Tools">☰</button><div class=more><button type=button id=hqref aria-label="Refresh">↻</button><button type=button id=hqnotes aria-label="Notes">📝</button><button type=button id=hqsearch aria-label="Search players">🔎</button></div>';
document.body.appendChild(tools);
$('#hqmenu').onclick=function(){tools.classList.toggle('open');$('#hqmenu').textContent=tools.classList.contains('open')?'×':'☰'};
tools.addEventListener('click',function(e){if(e.target.closest('.more button')){tools.classList.remove('open');$('#hqmenu').textContent='☰'}});
$('#hqref').onclick=function(){var on=$('.pane.on');var f=on&&on.querySelector('iframe');if(f&&f.src&&f.src!=="about:blank"){var u=f.src.replace(/([?&])t=\d+/,"$1").replace(/[?&]$/,"");f.src=fr(u)}else location.reload()};
(function(){var p=document.getElementById('today'),y0=null;if(!p)return;
  p.addEventListener('touchstart',function(e){y0=p.scrollTop<=0?e.touches[0].clientY:null},{passive:true});
  p.addEventListener('touchend',function(e){if(y0!==null&&e.changedTouches[0].clientY-y0>110)location.reload();y0=null},{passive:true})})();

/* ---------- 7: player search ---------- */
var PEOPLE=[["Ryan Campion","scorps","campion-32380"],["Cam Carlisle","scorps","carlisle-41124"],["Cam Cote","scorps","cote-65569"],["Clark Davis","scorps","davis-69848"],["Tyler Doucet","scorps","doucet-26465"],["Maddux Fredericks","scorps","fredericks-39438"],["Liam Kelley","scorps","kelley-47636"],["Andrew Knychalski","scorps","knychalski-21905"],["Nick Miller","scorps","miller-77795"],["Colby Paré","scorps","pare-98755"],["Kenny Pirches","scorps","pirches-19296"],["Eli Sydney","scorps","sydney-28848"],["Cullen Tesa","scorps","tesa-89760"],["Luke Hambly","lesson","hambly-58213"],["Davis Johnson","lesson","johnson-58410"],
 ["Araujo","ccri","araujo-496847.html"],["Cook","ccri","cook-465546.html"],["Bryson Fields","ccri","fields-271604.html"],["Gallagher","ccri","gallagher-355627.html"],["Jones","ccri","jones-391385.html"],["Lopez","ccri","lopez-188628.html"],["Munger","ccri","munger-888139.html"],["Prebot","ccri","prebot-641071.html"],["Reyes","ccri","reyes-733883.html"],["Rosario","ccri","rosario-933283.html"],["Vermette","ccri","vermette-634069.html"],["Vinas","ccri","vinas-780402.html"],["Viveros","ccri","viveros-439563.html"]];
function ov(html){var o=document.createElement("div");o.className="hqov";o.innerHTML='<div class=bx>'+html+'</div>';o.onclick=function(e){if(e.target===o||e.target.closest('.x'))o.remove()};document.body.appendChild(o);return o}
$('#hqsearch').onclick=function(){var o=ov('<button class=x type=button aria-label=Close>×</button><div style="font:800 18px system-ui;margin-bottom:8px;color:#1F5135">Find a player</div><input id=hqq placeholder="Type a name" autocomplete=off><div id=hqres></div>');
  var q=$('#hqq',o),res=$('#hqres',o);
  function draw(){var v=q.value.trim().toLowerCase();var L=PEOPLE.filter(function(p){return !v||p[0].toLowerCase().indexOf(v)>-1});
    res.innerHTML=L.map(function(p,i){var slug=p[2].split("-")[0];return '<div class=r><b>'+esc(p[0])+'</b><span><button type=button data-i='+i+' data-a=page>Page</button>'+(p[1]==="scorps"?' <button type=button data-i='+i+' data-a=rec>Charts</button>':'')+'</span></div>'}).join("")||'<div style="padding:10px">No match.</div>';
    res.querySelectorAll('button').forEach(function(b){b.onclick=function(){var p=L[+b.dataset.i];o.remove();
      if(p[1]==="ccri")openIn('ccri','../'+p[2]);
      else if(b.dataset.a==="rec")openIn('scorps',COACH+"?open=s-recap&kid="+encodeURIComponent(p[2].split("-")[0]));
      else openIn('scorps',ROOT+"/scorps/"+p[2]+"/")}})}
  q.oninput=draw;draw();setTimeout(function(){q.focus()},50)};

/* ---------- 12: notes (closed until tapped, saved on phone + private sheet) ---------- */
function postDoc(path,data){var k=key();if(!k)return Promise.resolve(false);return fetch(SHEET,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({type:"doc",key:k,path:path,data:data})}).then(function(){return true}).catch(function(){return false})}
function getDoc(path){var k=key();if(!k)return Promise.resolve(null);return fetch(SHEET+"?doc="+encodeURIComponent(path)+"&key="+encodeURIComponent(k)).then(function(r){return r.json()}).then(function(j){return j&&j.exists?j.data:null}).catch(function(){return null})}
$('#hqnotes').onclick=function(){var local=ls("hq_notes")||"";
  var o=ov('<button class=x type=button aria-label=Close>×</button><div style="font:800 18px system-ui;margin-bottom:8px;color:#1F5135">📝 Notes</div><textarea id=hqn rows=12 placeholder="Quick notes. Saves as you type.">'+esc(local)+'</textarea><div id=hqns style="font:600 13px system-ui;color:#5d6b64;margin-top:6px">'+(key()?"Saved":"Saved on this phone. Open the Scorps coach page once and type your code to also save to your sheet.")+'</div>');
  var t=$('#hqn',o),st=$('#hqns',o),tm=null;
  getDoc("meta/hqnotes").then(function(d){if(d&&typeof d.text==="string"&&(d.at||"")>(ls("hq_notes_at")||"")&&t.value===local){t.value=d.text;ls("hq_notes",d.text);ls("hq_notes_at",d.at)}});
  t.oninput=function(){ls("hq_notes",t.value);var at=new Date().toISOString();ls("hq_notes_at",at);st.textContent="Saving…";clearTimeout(tm);tm=setTimeout(function(){postDoc("meta/hqnotes",{text:t.value,at:at}).then(function(ok){st.textContent=ok?"Saved":"Saved on this phone"})},800)}};

/* ---------- Scorps schedule data (same as the coach page) ---------- */
var KIDS=[["Ryan Campion","7:00","10:00",1],["Cam Carlisle","5:30","8:30"],["Cam Cote","5:30","8:30"],["Clark Davis","7:00","8:30"],["Tyler Doucet","7:00","10:00"],["Maddux Fredericks","7:00","8:30"],["Liam Kelley","7:00","10:00"],["Andrew Knychalski","5:30","8:30"],["Nick Miller","7:00","10:00"],["Colby Paré","5:30","10:00"],["Kenny Pirches","5:30","8:30"],["Eli Sydney","5:30","8:30",1],["Cullen Tesa","7:00","10:00"]];
var PEN_N={"2026-12-30":15,"2027-01-06":15,"2027-01-13":20,"2027-01-20":20,"2027-01-27":20,"2027-02-03":25,"2027-02-10":25,"2027-02-17":30,"2027-02-24":30,"2027-03-03":20};
var PEN_ORD=[["Cote","6:00","Sydney"],["Knychalski","6:08","Sydney"],["Pirches","6:15"],["Paré","6:25"],["Carlisle","6:35"],["Kelley","7:35"],["Miller","7:45"],["Davis","7:55"],["Fredericks","8:05","Campion"],["Tesa","8:15","Campion"],["Doucet","8:25","Campion"]];
var dow=NOW.getDay(),isSess=TODAY>="2026-11-04"&&TODAY<="2027-03-06"&&(dow===3||dow===6);
function at(hm){var p=hm.split(":"),d=new Date(NOW);var h=+p[0];if(dow===3&&h<12)h+=12;d.setHours(h,+p[1],0,0);return d}
var SLOTS=dow===3?[["Group 1","5:30","7:00"],["Group 2","7:00","8:30"]]:[["Group 1","8:30","10:00"],["Group 2","10:00","11:30"]];
var today=document.querySelector('#today .w');
function card(id,html){var c=document.getElementById(id);if(!c){c=document.createElement("div");c.className="c";c.id=id;today.prepend(c)}c.innerHTML=html;return c}

/* ---------- 9 + 6: countdown + tonight ---------- */
function countdown(){if(!today||!isSess)return;var n=new Date(),msg="";
  var ev=SLOTS.map(function(s){return [s[0]+" starts",at(s[1])]});if(PEN_N[TODAY])ev.push(["Bullpens start",at("6:00")],["Group 2 bullpens start",at("7:35")]);
  ev.sort(function(a,b){return a[1]-b[1]});var nx=ev.filter(function(e){return e[1]>n})[0];
  var end=at(SLOTS[1][2]);
  if(nx){var m=Math.round((nx[1]-n)/60000);msg=nx[0]+" in "+(m>=60?Math.floor(m/60)+" hr "+(m%60)+" min":m+" min")}else if(n<end)msg="Group 2 is going now";else msg="Done for tonight 👍";
  var el=document.getElementById("hqcd");if(el)el.textContent=msg}
function tonight(arm){if(!today||!isSess)return;var w=dow===3;
  var g1=KIDS.filter(function(k){return (w?k[1]:k[2])===SLOTS[0][1]}),g2=KIDS.filter(function(k){return (w?k[1]:k[2])===SLOTS[1][1]});
  var did={};(arm||[]).forEach(function(r){if(r.date===TODAY&&r.when==="Before")did[r.player]=1});
  var nm=function(k){return k[0].split(" ").slice(-1)[0]};
  var list=function(G){return G.map(function(k){return (arm?(did[k[0]]?"✅ ":"⬜ "):"")+esc(nm(k))+(k[3]?" (C)":"")}).join(" · ")};
  var pen=PEN_N[TODAY]?'<div style="margin-top:8px"><b>Bullpens ('+PEN_N[TODAY]+' pitches)</b><div class=s>'+PEN_ORD.map(function(x){return x[1]+" "+esc(x[0])+(x[2]?" (caught)":"")}).join(" · ")+'</div></div>':"";
  var miss=arm?KIDS.filter(function(k){return !did[k[0]]}).length:null;
  card("hqtonight",'<h2>🦂 Scorps tonight</h2><div style="font:800 20px system-ui;color:#1F5135" id=hqcd></div>'+
   '<div style="margin-top:8px"><b>'+SLOTS[0][0]+' · '+SLOTS[0][1]+'</b><div class=s>'+list(g1)+'</div></div><div style="margin-top:6px"><b>'+SLOTS[1][0]+' · '+SLOTS[1][1]+'</b><div class=s>'+list(g2)+'</div></div>'+pen+
   (arm?'<div class=s style="margin-top:8px">✅ = did his arm check · '+miss+' still to go</div>':'<div class=s style="margin-top:8px">Open the Scorps coach page once and type your code to see who did his arm check.</div>'));
  countdown()}
setInterval(countdown,30000);

/* ---------- 5: red flags ---------- */
function flags(arm){var since=new Date(NOW);since.setDate(since.getDate()-2);var S=iso(since);
  var F=(arm||[]).filter(function(r){return r.flag&&r.date>=S});var bt=$('.tabs button[data-t=scorps]');
  if(bt){var old=bt.querySelector('.hqfl');if(old)old.remove();if(F.length){var s=document.createElement('span');s.className='bd hqfl hqbad';s.textContent=F.length;bt.appendChild(s)}}
  var c=document.getElementById("hqflags");
  if(!F.length){if(c)c.remove();return}
  card("hqflags",'<h2 style="color:#a3122a">🛑 Arm flags</h2><ul class=flag>'+F.map(function(r){return '<li><b>'+esc(r.player)+'</b> · '+esc(r.date.slice(5).replace("-","/"))+' '+esc(r.when)+' · arm '+(r.a||"–")+', pain '+(r.p||"–")+', sore '+(r.s||"–")+(r.where?' · '+esc(r.where):'')+'</li>'}).join("")+'</ul><div class=s>Talk to them before they throw.</div>')}

/* ---------- 10: weekly recap (Sunday + Monday) ---------- */
function inT(p){var x=p.x,y=p.y;if(!(x>=1&&x<=3&&y>=1&&y<=3))return false;return p.tg==="gl"?x===3:p.tg==="ar"?x===1:p.tg==="up"?y===1:p.tg==="dn"?y===3:p.tg==="pk"?(x===p.tx&&y===p.ty):false}
function recap(arm,pens){if(!today||!(dow===0||dow===1))return;var e=new Date(NOW);e.setDate(e.getDate()-(dow===0?1:2));var s=new Date(e);s.setDate(s.getDate()-6);var A=iso(s),B=iso(e);
  var days={};(arm||[]).forEach(function(r){if(r.date>=A&&r.date<=B){(days[r.player]=days[r.player]||{})[r.date]=1}});
  var fl=(arm||[]).filter(function(r){return r.flag&&r.date>=A&&r.date<=B});
  var cm=(pens||[]).filter(function(d){return d.data&&d.data.date>=A&&d.data.date<=B}).map(function(d){var P=(d.data.p||[]).filter(function(p){return p.tg});return P.length?[d.data.kid,Math.round(100*P.filter(inT).length/P.length)]:null}).filter(Boolean);
  card("hqweek",'<h2>📊 Last week · '+A.slice(5).replace("-","/")+'–'+B.slice(5).replace("-","/")+'</h2>'+
   '<div><b>Showed up</b><div class=s>'+KIDS.map(function(k){return esc(k[0].split(" ").slice(-1)[0])+' '+Object.keys(days[k[0]]||{}).length}).join(" · ")+'</div></div>'+
   '<div style="margin-top:6px"><b>Arm flags</b><div class=s>'+(fl.length?fl.map(function(r){return esc(r.player.split(" ").slice(-1)[0])+" ("+r.date.slice(5).replace("-","/")+")"}).join(" · "):"None 👍")+'</div></div>'+
   (cm.length?'<div style="margin-top:6px"><b>Command</b><div class=s>'+cm.map(function(x){return esc(x[0].charAt(0).toUpperCase()+x[0].slice(1))+' '+x[1]+'%'}).join(" · ")+'</div></div>':''))}

/* ---------- load Scorps data ---------- */
function load(){var k=key();tonight(null);if(!k)return;
  fetch(SHEET+"?arm=1&key="+encodeURIComponent(k)).then(function(r){return r.json()}).then(function(j){if(!j||j.denied)return;var arm=j.arm||[];tonight(arm);flags(arm);
    if(dow===0||dow===1)fetch(SHEET+"?docs=pens&key="+encodeURIComponent(k)).then(function(r){return r.json()}).then(function(p){recap(arm,(p&&p.docs)||[])}).catch(function(){recap(arm,[])})}).catch(function(){})}
load();setInterval(load,120000);
})();
