
(function(){
  var de=document.documentElement; de.classList.remove('no-js');
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vh=function(){return window.innerHeight};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var tracks=[].slice.call(document.querySelectorAll('.track')),nav=document.getElementById('nav'),
      bar=document.querySelector('.paintbar'),phs=[].slice.call(document.querySelectorAll('.ph')),
      prs=[].slice.call(document.querySelectorAll('[data-pr]')),
      steps=document.getElementById('steps'),stepLis=steps?[].slice.call(steps.children):[],rows=[].slice.call(document.querySelectorAll('.row2'));
  var ticking=false, holds=[];
  function mk(el,frac,kind){if(kind==='tx')return;
    var w;
    if(kind==='ph'){w=el;var pin=document.createElement('div');pin.className='pin';while(el.firstChild)pin.appendChild(el.firstChild);el.appendChild(pin);w.classList.add('hold');var sp=document.createElement('div');el.appendChild(sp);holds.push({w:w,pin:pin,sp:sp,f:frac,k:kind});return}
    w=document.createElement('div');w.className='hold';el.parentNode.insertBefore(w,el);w.appendChild(el);el.classList.add('pin');var sp=document.createElement('div');w.appendChild(sp);holds.push({w:w,pin:el,sp:sp,f:frac,k:kind});
  }
  if(!rm){
    [].slice.call(document.querySelectorAll('.ph')).forEach(function(e){mk(e,.8,'ph')});
    [].slice.call(document.querySelectorAll('.prep .top,.roof .top')).forEach(function(e){mk(e,.45,'tx')});
    var sv=document.querySelector('.svc .wrap');
    if(sv){var sg=document.createElement('div');sg.appendChild(sv.querySelector('h2'));sg.appendChild(sv.querySelector('p.lede'));sv.insertBefore(sg,sv.firstChild);mk(sg,.3,'tx');}
    [].slice.call(document.querySelectorAll('[data-hold]')).forEach(function(e){mk(e,.4,'tx')});
    [].slice.call(document.querySelectorAll('.row2')).forEach(function(e){mk(e,.32,'tx')});
    var a2=document.querySelector('.area .sub2');if(a2)mk(a2,.4,'tx');
  }
  function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  function frame(){
    ticking=false;
    var y=window.scrollY, H=vh();
    var max=document.documentElement.scrollHeight-H;
    bar.style.setProperty('--pg',max>0?(y/max):0);
    nav.classList.toggle('solid',!document.querySelector('.hero')||y>H*.5);
    var dy=y-(window.__ly||0);if(Math.abs(dy)>6){nav.classList.toggle('away',dy>0&&y>H*.3&&!nav.contains(document.activeElement));window.__ly=y}
    if(y<H*.1)nav.classList.remove('away');
    if(!rm){
      tracks.forEach(function(tr){
        var st=tr.querySelector('.stage'), top=tr.getBoundingClientRect().top+y, span=tr.offsetHeight-H;
        var t=clamp((y-top)/span,0,1), p=clamp((t-.03)/.93,0,1);
        st.style.setProperty('--p',p.toFixed(4));
        var sh=Math.max(0,1-Math.abs(p-(st.classList.contains('s-hero')?.355:.345))/.07);
        st.style.setProperty('--sh',(sh*sh*(3-2*sh)).toFixed(3));
      });
      holds.forEach(function(h){
        var pr=h.pin.offsetHeight,pt=Math.max(76,(H-pr)/2),hp=H*h.f;
        h.pin.style.top=pt+'px';h.sp.style.height=hp+'px';
        var q=clamp((pt-h.w.getBoundingClientRect().top)/hp,0,1);
        if(h.k==='ph'){h.w.style.setProperty('--p',ease(clamp(q/.8,0,1)).toFixed(4))}
        else{[].slice.call(h.pin.querySelectorAll('[data-pr]')).forEach(function(el,i){el.style.setProperty('--r',clamp((q-i*.1)/.4,0,1).toFixed(3))})}
      });
      prs.forEach(function(el){
        if(el.closest('.hold'))return;
        var r=el.getBoundingClientRect();
        el.style.setProperty('--r',clamp((H*.8-r.top)/(H*.3),0,1).toFixed(3));
      });
    }
    if(steps){var r=steps.getBoundingClientRect(), sp=clamp((H*.78-r.top)/(Math.max(r.height,200)+H*.2),0,1);
    steps.style.setProperty('--sp',sp.toFixed(3));
    stepLis.forEach(function(li,i){li.classList.toggle('on',sp>=(i+.4)/6)});}
    [].slice.call(document.querySelectorAll('.strip')).forEach(function(el){var b=el.getBoundingClientRect();el.style.setProperty('--sp',clamp((H*.9-(b.top+b.height/2))/(H*.4),0,1).toFixed(3))});
    [].slice.call(document.querySelectorAll('.pan')).forEach(function(el){var b=el.getBoundingClientRect();el.style.setProperty('--sp',clamp((H*.95-(b.top+b.height/2))/(H*.5),0,1).toFixed(3))});
    rows.forEach(function(el){var b=el.getBoundingClientRect();el.classList.toggle('vis',b.top<H*.78&&b.bottom>H*.1)});
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();

  // roof compare
  var cmp=document.getElementById('cmp'),cr=document.getElementById('cmpr');
  if(cmp){cr.addEventListener('input',function(){cmp.style.setProperty('--x',cr.value+'%')});
  // intro nudge once
  if(!rm){var s=0,go=function(){s+=1;var v=50+Math.sin(Math.min(s,60)/60*Math.PI*2)*18;if(s<=60){cmp.style.setProperty('--x',v+'%');cr.value=v;requestAnimationFrame(go)}};
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();setTimeout(function(){requestAnimationFrame(go)},300)}})},{threshold:.6});io.observe(cmp)}}

  // suburbs painted in
  var cols=["#1796A6","#C9421A","#3E7FB5","#5E9A6B","#B8861B","#44535B"];
  var sb=document.getElementById('sb');
  if(sb){
  var spans=[].slice.call(sb.children);
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=spans.indexOf(e.target);setTimeout(function(){e.target.classList.add('on')},rm?0:(i%6)*90);io2.unobserve(e.target)}})},{threshold:.6});
  spans.forEach(function(s){io2.observe(s)});}

  // Enquiry forms (every page). Posts to /api/lead, which emails Max and
  // copies freddie@ekomedia.co.nz. The optional scoper picks are summarised
  // into the message so Max sees the shape of the job.
  var EMAIL=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  [].slice.call(document.querySelectorAll('form[data-lead]')).forEach(function(f){
    var out=f.querySelector('[data-out]');
    function pick(){
      var kind=(f.querySelector('input[name=kind]:checked')||{}).value,
          areas=[].slice.call(f.querySelectorAll('input[name=area]:checked')).map(function(i){return i.value}),
          size=(f.querySelector('input[name=size]:checked')||{}).value;
      var a=areas.length?(areas.length>1?areas.slice(0,-1).join(', ')+' and '+areas.slice(-1):areas[0]):'';
      return {kind:kind,areas:a,size:size,text:[kind?'Scope: '+kind:'',a?'Areas: '+a:'',size?'Size: '+size:''].filter(Boolean).join('. ')};
    }
    if(out){f.addEventListener('change',function(){
      var p=pick();
      if(!p.kind){out.textContent='Pick a job type to start, or just fill in your details below.';out.classList.remove('ready');return}
      out.innerHTML='Max will see <em>'+p.kind+'</em>'+(p.areas?' covering <em>'+p.areas+'</em>':'')+(p.size?', at about <em>'+p.size+'</em>':'')+'.';out.classList.add('ready');
    })}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var el=f.elements,msg=f.querySelector('.lmsg'),btn=f.querySelector('button[type=submit]');
      var attr={};try{attr=JSON.parse(sessionStorage.getItem('mh_attr')||'{}')}catch(x){}
      var p=pick(),lines=[];
      if(el.job&&el.job.value)lines.push('Job: '+el.job.value);
      if(el.suburb&&el.suburb.value.trim())lines.push('Suburb: '+el.suburb.value.trim());
      if(p.text)lines.push(p.text);
      if(el.details&&el.details.value.trim())lines.push(el.details.value.trim());
      var payload={name:el.name.value.trim(),email:el.email.value.trim(),phone:el.phone.value.trim(),
        details:lines.join('\n'),company_url:el.company_url.value,source:f.getAttribute('data-source')||'website',attr:attr};
      if(!payload.name||!EMAIL.test(payload.email)){msg.hidden=false;msg.textContent='Please add your name and a valid email.';return}
      var label=btn.textContent;btn.disabled=true;btn.textContent='Sending\u2026';
      fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)})
        .then(function(r){if(!r.ok)throw new Error('bad status');location.href='/thank-you/'})
        .catch(function(){msg.hidden=false;msg.textContent="Sorry, that didn't send. Please call us on 020 4076 7979.";btn.disabled=false;btn.textContent=label});
    });
  });
})();
