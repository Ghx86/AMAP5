(function(){
var C={
ja:{home:"ホーム",shop:"製品",docs:"ドキュメント",faq:"Q&A",history:"購入履歴",license:"ライセンス",pub:"派戸",buy:"購入する",cq:"インストール",cf:"主要機能",cr:"動作環境",cs:"技術仕様"},
en:{home:"Home",shop:"Products",docs:"Docs",faq:"Q&A",history:"Purchases",license:"License",pub:"Hato",buy:"Buy now",cq:"Install",cf:"Features",cr:"Requirements",cs:"Specs"},
zh:{home:"首页",shop:"产品",docs:"文档",faq:"Q&A",history:"购买记录",license:"许可证",pub:"派戸",buy:"购买",cq:"安装",cf:"主要功能",cr:"运行环境",cs:"技术规格"}
};
var DL={ja:"ja",en:"en",zh:"en"};
var P=window.D||{};
var DOCS="https://hatoghx.github.io/AMAP-Studio/";
var op=document.getElementById("open"),cl=document.getElementById("close"),dr=document.getElementById("drawer"),sc=document.getElementById("scrim");
function drawer(x){dr.classList.toggle("open",x);sc.classList.toggle("open",x);dr.setAttribute("aria-hidden",x?"false":"true");if(x)dr.removeAttribute("inert");else dr.setAttribute("inert","");op.setAttribute("aria-expanded",x?"true":"false");document.documentElement.style.overflow=x?"hidden":""}
op.addEventListener("click",function(){drawer(true);cl.focus()});
cl.addEventListener("click",function(){drawer(false);op.focus()});
sc.addEventListener("click",function(){drawer(false)});
dr.addEventListener("click",function(e){if(e.target.closest("a"))drawer(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&dr.classList.contains("open")){drawer(false);op.focus()}});
var lgb=dr.querySelectorAll(".lg button");
lgb.forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-v"));drawer(false)})});
function syncDd(l){lgb.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-v")===l?"true":"false")})}
function setLang(l){
 if(!C[l])l="ja";
 var dl=document.body.getAttribute("data-docslang");
 if(dl&&DL[l]!==dl){try{localStorage.setItem("amapLang",l)}catch(e){}location.replace("../"+DL[l]+"/"+location.pathname.split("/").pop()+location.hash);return}
 document.documentElement.lang=l==="zh"?"zh-Hans":l;
 document.querySelectorAll("[data-i]").forEach(function(e){
  var k=e.getAttribute("data-i");
  var v=(P[l]&&P[l][k]!==undefined)?P[l][k]:C[l][k];
  if(v!==undefined)e.textContent=v;
 });
 document.querySelectorAll(".mk").forEach(function(m){var k=m.classList.contains("o")?"mo":m.classList.contains("tri")?"mt":"mn";if(P[l]&&P[l][k])m.setAttribute("aria-label",P[l][k])});
 document.querySelectorAll("[data-doc]").forEach(function(a){a.href=(dl?"../":DOCS)+DL[l]+"/"+(a.getAttribute("data-h")||"")});
 document.querySelectorAll("[data-store]").forEach(function(a){a.href=a.href.split("?")[0]+"?lang="+l});
 syncDd(l);
 try{localStorage.setItem("amapLang",l)}catch(e){}
}
var L=window.L||{};
document.querySelectorAll(".btn[data-k]").forEach(function(a){a.href=L[a.getAttribute("data-k")]||"#"});
var shot=document.getElementById("shot");
document.querySelectorAll(".thumbs button").forEach(function(b){
 b.addEventListener("click",function(){
  shot.src=b.getAttribute("data-s");
  document.querySelectorAll(".thumbs button").forEach(function(x){x.classList.toggle("on",x===b)});
 });
});
var links=document.querySelectorAll(".side .menu-item a,.toc-list a");
if(links.length&&"IntersectionObserver"in window){
 var map={};
 links.forEach(function(a){var id=a.getAttribute("href").slice(1);(map[id]=map[id]||[]).push(a)});
 var io=new IntersectionObserver(function(es){
  es.forEach(function(e){
   if(!e.isIntersecting)return;
   links.forEach(function(a){a.classList.remove("active")});
   (map[e.target.id]||[]).forEach(function(a){a.classList.add("active")});
  });
 },{rootMargin:"-80px 0px -70% 0px"});
 document.querySelectorAll(".doc section,.doc .hero").forEach(function(s){io.observe(s)});
}
document.querySelectorAll(".mnav a").forEach(function(a){a.addEventListener("click",function(){document.querySelector(".mnav").removeAttribute("open")})});
var crb=document.querySelector(".cr-btn"),crp=document.getElementById("cr");
if(crb&&crp){
 crb.addEventListener("click",function(){var o=crp.hidden;crp.hidden=!o;crb.setAttribute("aria-expanded",o?"true":"false")});
 document.addEventListener("click",function(e){if(!crp.hidden&&!crp.contains(e.target)&&e.target!==crb){crp.hidden=true;crb.setAttribute("aria-expanded","false")}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!crp.hidden){crp.hidden=true;crb.setAttribute("aria-expanded","false");crb.focus()}});
}
var q=null,s=null;
try{q=new URLSearchParams(location.search).get("lang")}catch(e){}
try{s=localStorage.getItem("amapLang")}catch(e){}
setLang(q||s||"ja");
})();
