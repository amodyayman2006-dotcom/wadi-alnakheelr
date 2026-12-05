(function(){
var CODE=[
'<!DOCTYPE html>',
'<html lang="ar" dir="rtl">',
'<head>',
'    <meta charset="UTF-8">',
'    <title>وادي النخيل</title>',
'</head>',
'<body>',
'    <h1>وادي غوير</h1>',
'    <p>وادي غوير يقع في جنوب الأردن.</p>',
'    <ol type="1">',
'        <li>يقع في جنوب الأردن.</li>',
'        <li>يبلغ طول المسار حوالي 18 كم.</li>',
'        <li>طبيعته استوائية فريدة.</li>',
'        <li>يتميز بتنوعه الحيوي والتضاريس.</li>',
'    </ol>',
'    <img src="assets/images/wadi-ghuweir-1.jpg"',
'         alt="وادي غوير في الأردن">',
'    <a href="wadi.html">https://commons.wikimedia.org/wiki/Category%3AWadi_Ghuweir_Trail?utm_source=chatgpt.com</a>',
'</body>',
'</html>'].join('\n');

function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function attrs(a){return esc(a).replace(/([\w-]+)="([^"]*)"/g,function(x,n,v){return '<span class="a">'+n+'</span><span class="p">=</span><span class="s">"'+v+'"</span>'})}
function hl(src){
  var inTag=false;
  return src.split('\n').map(function(line){
    var out='',rest=line;
    if(inTag){var m=/^([^>]*)(>?)/.exec(rest);out+=attrs(m[1]);if(m[2]){out+='<span class="p">&gt;</span>';inTag=false}rest=rest.slice(m[0].length)}
    out+=rest.replace(/<(\/?)([!\w]+)([^>]*)(>?)|([^<]+)/g,function(m,sl,tag,at,close,text){
      if(tag){
        if(!close)inTag=true;
        return '<span class="p">&lt;'+sl+'</span><span class="'+(tag.charAt(0)==='!'?'k':'t')+'">'+tag+'</span>'+attrs(at)+(close?'<span class="p">&gt;</span>':'');
      }
      var e=esc(text);
      return /[\u0600-\u06FF]/.test(text)?e.replace(/(\s*)([^<]*[\u0600-\u06FF][^<]*?)(\s*)$/,'$1<bdi dir="rtl">$2</bdi>$3'):e;
    });
    return '<span class="ln">'+(out||' ')+'</span>';
  }).join('');
}
var el=document.getElementById('code');
el.innerHTML=hl(CODE);

var cp=document.getElementById('copy');
cp.addEventListener('click',function(){
  function done(){cp.textContent='تم النسخ ✓';cp.classList.add('ok');setTimeout(function(){cp.textContent='نسخ الكود';cp.classList.remove('ok')},1800)}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(CODE).then(done,fallback)}else fallback();
  function fallback(){var t=document.createElement('textarea');t.value=CODE;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){}t.remove()}
});

var run=document.getElementById('run'),fade=document.getElementById('fade'),go=false;
run.addEventListener('click',function(e){
  if(go)return;go=true;
  var r=run.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');
  s.className='rip';s.style.width=s.style.height=d+'px';
  s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
  run.appendChild(s);
  fade.classList.add('on');
  setTimeout(function(){window.location.href='wadi.html'},650);
});
window.addEventListener('pageshow',function(){go=false;fade.classList.remove('on')});
})();
