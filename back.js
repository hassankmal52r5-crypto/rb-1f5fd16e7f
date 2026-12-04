window.__bkHooks={
 overlays:[
  function(){var z=document.querySelector(".an-zoom");if(z){z.click();if(document.querySelector(".an-zoom"))z.remove();return true}}
 ],
 step:function(){
  var m=document.querySelectorAll(".an-modes button");
  if(m.length&&!m[0].classList.contains("is-on")){m[0].click();return true}
  return false}
};
/* phone back button: step back inside the app */
(function(){
if(window.__bk)return;
var H=window.__bkHooks;if(!H)return;
window.__bk=1;var stack=[],last=null,pop=0;
function closeTop(){var o=H.overlays||[];for(var i=0;i<o.length;i++){try{if(o[i]())return true}catch(e){}}return false}
function stepBack(){
 if(!H.key)return false;var now=H.key();
 while(stack.length){var k=stack.pop();if(k!==now&&H.ok(k)){pop=1;try{H.apply(k)}finally{pop=0}last=H.key();return true}}
 if(H.isHome&&!H.isHome()&&H.goHome){pop=1;try{H.goHome()}finally{pop=0}last=H.key();return true}
 return false}
window.__bkSync=function(){var n=H.key();if(n!==last){if(!pop&&last!==null){if(stack[stack.length-1]===n)stack.pop();else{stack.push(last);if(stack.length>60)stack.shift()}}last=n}};
function guard(){try{history.pushState({g:1},"")}catch(e){}}
try{history.replaceState({b:1},"")}catch(e){}
var armed=0,EV=["pointerup","touchend","click","keydown"];
function arm(){if(armed)return;armed=1;EV.forEach(function(t){removeEventListener(t,arm,true)});guard()}
EV.forEach(function(t){addEventListener(t,arm,true)});
addEventListener("popstate",function(){
 var s=history.state;if(s&&s.g)return;
 if(closeTop()||(H.step?H.step():stepBack())){guard();return}
 history.back()});
last=H.key?H.key():null;
if(H.wrap)H.wrap(window.__bkSync);
})();
