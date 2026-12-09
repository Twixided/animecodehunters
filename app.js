document.addEventListener("click",function(ev){
  var b=ev.target;if(!b.getAttribute||!b.getAttribute("data-c"))return;
  var t=b.getAttribute("data-c");
  function ok(){b.textContent="Copied";b.classList.add("done");setTimeout(function(){b.textContent="Copy";b.classList.remove("done")},1400)}
  function fallback(){try{var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");document.body.removeChild(a);ok()}catch(e){b.textContent="Select it"}}
  try{navigator.clipboard.writeText(t).then(ok,fallback)}catch(e){fallback()}
});
