
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="tousi141";
var PLATFORMS=[{name:"X / Twitter",limit:280},{name:"Instagram",limit:2200},{name:"LinkedIn",limit:3000},{name:"Facebook",limit:5000}];
var posts=[],selected={"X / Twitter":true},calCursor=new Date();calCursor.setDate(1);
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function minLimit(sel){var names=Object.keys(sel).filter(function(k){return sel[k]});
 if(!names.length)return null;
 return Math.min.apply(null,PLATFORMS.filter(function(p){return names.indexOf(p.name)>=0}).map(function(p){return p.limit}))}
function validatePost(text,sel,whenStr,now){var e=[];text=(text||"").trim();
 if(!text)e.push("Post text is empty.");
 var lim=minLimit(sel);
 if(lim===null)e.push("Pick at least one platform.");
 else if(text.length>lim)e.push("Text is "+text.length+" chars — over the "+lim+" limit of the strictest selected platform.");
 if(whenStr!==null&&whenStr!==undefined){if(!whenStr)e.push("Pick a date and time.");
  else{var t=new Date(whenStr).getTime();if(isNaN(t))e.push("That date/time is invalid.");
   else if(t<=(now||Date.now()))e.push("Scheduled time must be in the future.")}}
 return e}
function save(){try{localStorage.setItem(KEY,JSON.stringify(posts))}catch(e){}}
function load(){try{posts=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){posts=[]}
 if(!Array.isArray(posts))posts=[]}
function msg(t,cls){var m=$("msg");m.textContent=t;m.className="msg "+(cls||"")}
function logLine(t){var el=$("log");el.innerHTML+="["+new Date().toLocaleTimeString()+"] "+esc(t)+"\n";el.scrollTop=el.scrollHeight}
function renderPlats(){$("plats").innerHTML=PLATFORMS.map(function(p){
 return '<button class="plat'+(selected[p.name]?" on":"")+'" data-plat="'+esc(p.name)+'">'+esc(p.name)+" ("+p.limit+")</button>"}).join("");
 var lim=minLimit(selected),len=$("text").value.length;
 $("count").textContent=len+" characters"+(lim?" / "+lim+" limit":" — pick a platform");
 $("count").className="count"+(lim&&len>lim?" over":"")}
function renderCal(){var y=calCursor.getFullYear(),m=calCursor.getMonth();
 $("calTitle").textContent=calCursor.toLocaleString(undefined,{month:"long",year:"numeric"});
 var first=new Date(y,m,1),startDay=first.getDay(),days=new Date(y,m+1,0).getDate();
 var today=new Date();var h=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(function(d){return'<div class="dow">'+d+"</div>"}).join("");
 for(var i=0;i<startDay;i++)h+='<div class="day dim"></div>';
 for(var d=1;d<=days;d++){var isToday=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
  var dayPosts=posts.filter(function(p){var t=new Date(p.when);return t.getFullYear()===y&&t.getMonth()===m&&t.getDate()===d});
  h+='<div class="day'+(isToday?" today":"")+'"><b>'+d+"</b>"+dayPosts.map(function(p){
   return '<span class="dot'+(p.status==="published"?" pub":"")+'" title="'+esc(p.text)+'">'
   +new Date(p.when).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+" "+esc(p.text.slice(0,18))+"</span>"}).join("")+"</div>"}
 $("cal").innerHTML=h;
 var sched=posts.filter(function(p){return p.status==="scheduled"}).length;
 var pub=posts.filter(function(p){return p.status==="published"}).length;
 $("stats").textContent=sched+" scheduled · "+pub+" published (simulated)"}
function renderQueue(){var sorted=posts.slice().sort(function(a,b){return new Date(a.when)-new Date(b.when)});
 if(!sorted.length){$("queue").innerHTML='<div class="empty">Queue is empty. Compose a post on the left and schedule it — it will appear here and on the calendar.</div>';return}
 $("queue").innerHTML=sorted.map(function(p){
  return '<div class="post'+(p.status==="published"?" pub":"")+'">'
  +p.platforms.map(function(n){return'<span class="tag">'+esc(n)+"</span>"}).join("")
  +'<span class="when">'+(p.status==="published"?"Published (simulated) ":"Scheduled for ")
  +new Date(p.when).toLocaleString()+"</span><p>"+esc(p.text)+"</p>"
  +(p.status==="scheduled"?'<button class="ghost small" data-act="pub" data-id="'+p.id+'">Publish now (simulated)</button>':"")
  +'<button class="ghost small" data-act="del" data-id="'+p.id+'">Delete</button></div>'}).join("")}
function render(){renderPlats();renderCal();renderQueue()}
function publish(p){p.status="published";p.when=new Date().toISOString();
 logLine("SIMULATED publish to "+p.platforms.join(", ")+": “"+p.text.slice(0,60)+(p.text.length>60?"…":"")+"” (not posted anywhere real)");
 save();render()}
function addPost(immediate){var text=$("text").value,whenStr=immediate?null:$("when").value;
 var e=validatePost(text,selected,whenStr);
 if(e.length){msg(e.join(" "),"bad");return null}
 var p={id:Date.now()+Math.random().toString(36).slice(2,6),text:text.trim(),
  platforms:Object.keys(selected).filter(function(k){return selected[k]}),
  when:immediate?new Date().toISOString():new Date(whenStr).toISOString(),
  status:immediate?"published":"scheduled"};
 posts.push(p);save();
 if(immediate)logLine("SIMULATED publish to "+p.platforms.join(", ")+": “"+p.text.slice(0,60)+"” (not posted anywhere real)");
 else logLine("Scheduled for "+new Date(p.when).toLocaleString()+" on "+p.platforms.join(", ")+".");
 msg(immediate?"Published in simulation only — nothing was posted to any real platform."
   :"Scheduled. It will 'publish' in this simulator when its time comes (page must stay open).","good");
 $("text").value="";render();return p}
$("plats").addEventListener("click",function(ev){var b=ev.target&&ev.target.closest?ev.target.closest("[data-plat]"):null;
 if(!b)return;var n=b.getAttribute("data-plat");selected[n]=!selected[n];renderPlats()});
$("text").addEventListener("input",renderPlats);
$("scheduleBtn").addEventListener("click",function(){addPost(false)});
$("nowBtn").addEventListener("click",function(){addPost(true)});
$("prevM").addEventListener("click",function(){calCursor.setMonth(calCursor.getMonth()-1);renderCal()});
$("nextM").addEventListener("click",function(){calCursor.setMonth(calCursor.getMonth()+1);renderCal()});
$("queue").addEventListener("click",function(ev){var b=ev.target&&ev.target.closest?ev.target.closest("[data-act]"):null;
 if(!b)return;var p=posts.filter(function(x){return x.id===b.getAttribute("data-id")})[0];if(!p)return;
 if(b.getAttribute("data-act")==="pub")publish(p);
 else{posts=posts.filter(function(x){return x.id!==p.id});save();render();logLine("Deleted a "+p.status+" post.")}});
/* Simulated scheduler tick: due posts "publish" into the log only. */
setInterval(function(){var now=Date.now();
 posts.filter(function(p){return p.status==="scheduled"&&new Date(p.when).getTime()<=now})
  .forEach(function(p){p.status="published";
   logLine("Due time reached — SIMULATED publish to "+p.platforms.join(", ")+": “"+p.text.slice(0,60)+"”");
   save();render()})},5000);
load();render();
logLine("Simulator ready. "+posts.length+" post(s) loaded from this browser. No accounts connected.");
window.APP={validatePost:validatePost,minLimit:minLimit,PLATFORMS:PLATFORMS,
 getPosts:function(){return posts}};
