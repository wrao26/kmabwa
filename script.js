// ─── LOADER ───
(function(){
  const bar = document.getElementById('loaderBar');
  const logo = document.querySelector('.loader-logo');
  const yr = document.querySelector('.loader-year');
  let p = 0;
  yr.style.opacity = '1';
  yr.style.transition = 'opacity 0.5s';
  logo.style.opacity = '0';
  logo.style.transition = 'opacity 0.5s 0.2s';
  setTimeout(()=>{ logo.style.opacity='1'; },100);
  const tick = setInterval(()=>{
    p += Math.random()*12+3;
    if(p>=100){ p=100; clearInterval(tick); finishLoad(); }
    bar.style.width = p+'%';
  },80);
  function finishLoad(){
    const loader = document.getElementById('loader');
    loader.style.transition = 'opacity 0.6s';
    loader.style.opacity = '0';
    setTimeout(()=>{ loader.style.display='none'; initAnimations(); },650);
  }
})();

// ─── HERO CANVAS PARTICLES ───
(function(){
  const c = document.getElementById('heroCanvas');
  if(!c) return;
  const ctx = c.getContext('2d');
  let W, H, particles=[];
  function resize(){ W=c.width=c.offsetWidth; H=c.height=c.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  for(let i=0;i<60;i++) particles.push({
    x:Math.random()*2000, y:Math.random()*1000,
    vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4,
    r:Math.random()*1.5+0.5, a:Math.random()
  });
  function draw(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(255,85,0,${p.a*0.4})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ─── SPARK PARTICLES ───
(function(){
  const container = document.getElementById('sparks');
  if(!container) return;
  function addSpark(){
    const s = document.createElement('div');
    s.className = 'spark-particle';
    s.style.left = (40+Math.random()*40)+'%';
    s.style.bottom = (20+Math.random()*30)+'%';
    const dx = (Math.random()-0.5)*80;
    const dy = -(Math.random()*60+20);
    s.style.setProperty('--dx', dx+'px');
    s.style.setProperty('--dy', dy+'px');
    s.style.animationDelay = (Math.random()*1.5)+'s';
    s.style.animationDuration = (1+Math.random())+'s';
    container.appendChild(s);
    setTimeout(()=>s.remove(), 2500);
  }
  setInterval(addSpark, 200);
})();

// ─── COUNTDOWN ───
function updateCountdown(){
  const elDays = document.getElementById('cdDays');
  if(!elDays) return; // esta página não tem contagem decrescente
  const target = new Date('2026-08-02T10:00:00').getTime();
  const now = Date.now();
  const diff = target - now;
  if(diff<=0){
    document.getElementById('cdDays').textContent='00';
    document.getElementById('cdHours').textContent='00';
    document.getElementById('cdMins').textContent='00';
    document.getElementById('cdSecs').textContent='00';
    return;
  }
  const d = Math.floor(diff/86400000);
  const h = Math.floor((diff%86400000)/3600000);
  const m = Math.floor((diff%3600000)/60000);
  const s = Math.floor((diff%60000)/1000);
  document.getElementById('cdDays').textContent = String(d).padStart(2,'0');
  document.getElementById('cdHours').textContent = String(h).padStart(2,'0');
  document.getElementById('cdMins').textContent = String(m).padStart(2,'0');
  document.getElementById('cdSecs').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown,1000);

// ─── NAV SCROLL ───
window.addEventListener('scroll',()=>{
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('scrolled', window.scrollY > 80);
});

// ─── MOBILE MENU ───
document.getElementById('navBurger').addEventListener('click',()=>{
  document.getElementById('mobileMenu').classList.add('open');
});
document.getElementById('mobileClose').addEventListener('click',()=>{
  document.getElementById('mobileMenu').classList.remove('open');
});
document.querySelectorAll('.mobile-link').forEach(a=>{
  a.addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open'));
});

// ─── SCHEDULE TABS ───
document.querySelectorAll('.sched-tab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.sched-tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.sched-pane').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('pane-'+tab.dataset.pane).classList.add('active');
  });
});

// ─── FAQ ───
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item = q.closest('.faq-item');
    const ans = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{
      i.classList.remove('open');
      i.querySelector('.faq-a').style.maxHeight='0';
    });
    if(!isOpen){
      item.classList.add('open');
      ans.style.maxHeight = ans.scrollHeight+'px';
    }
  });
});

// ─── FORMULÁRIO DE INSCRIÇÃO ───
(function(){
  const form = document.getElementById('inscForm');
  if(!form) return;

  const fsConformacao = document.getElementById('fieldsetConformacao');
  const fsSportDog = document.getElementById('fieldsetSportDog');
  const pedigreeSelect = document.getElementById('pedigreeSelect');
  const pedigreeNumWrap = document.getElementById('pedigreeNumWrap');
  const docPedigreeWrap = document.getElementById('docPedigreeWrap');

  // Toggle modalidade → mostra categoria conformação e/ou provas sport dog
  form.querySelectorAll('input[name="modalidade"]').forEach(r=>{
    r.addEventListener('change', ()=>{
      const v = form.querySelector('input[name="modalidade"]:checked')?.value;
      const showConf = (v === 'Conformação' || v === 'Ambas');
      const showSport = (v === 'Sport Dog' || v === 'Ambas');
      fsConformacao.style.display = showConf ? 'block' : 'none';
      fsSportDog.style.display = showSport ? 'block' : 'none';
      fsConformacao.querySelector('select[name="categoriaConformacao"]').required = showConf;
    });
  });

  // Toggle pedigree → mostra nº do pedigree e upload do documento
  pedigreeSelect.addEventListener('change', ()=>{
    const isSim = pedigreeSelect.value === 'Sim';
    pedigreeNumWrap.style.display = isSim ? 'block' : 'none';
    docPedigreeWrap.style.display = isSim ? 'block' : 'none';
    docPedigreeWrap.querySelector('input[type="file"]').required = isSim;
  });

  // Actualizar label de cada campo de ficheiro com o nome escolhido
  form.querySelectorAll('.file-field input[type="file"]').forEach(inp=>{
    inp.addEventListener('change', ()=>{
      const wrap = inp.closest('.file-field');
      const status = wrap.querySelector('.ff-status');
      if(inp.files && inp.files[0]){
        wrap.classList.add('has-file');
        status.textContent = inp.files[0].name.length > 22 ? inp.files[0].name.slice(0,19)+'...' : inp.files[0].name;
      } else {
        wrap.classList.remove('has-file');
        status.textContent = '';
      }
    });
  });

  // Gerar número de inscrição sequencial (guardado no navegador)
  function nextInscricaoNumber(){
    const key = 'kambwaInscricaoContador';
    let n = parseInt(localStorage.getItem(key) || '0', 10) + 1;
    localStorage.setItem(key, String(n));
    return 'KDS26-' + String(n).padStart(4,'0');
  }

  function loadInscricoes(){
    try { return JSON.parse(localStorage.getItem('kambwaInscricoes') || '[]'); }
    catch(e){ return []; }
  }
  function saveInscricoes(list){
    localStorage.setItem('kambwaInscricoes', JSON.stringify(list));
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const provas = [];
    if(fd.get('provaEscalada')) provas.push('Escalada Vertical');
    if(fd.get('provaTracao')) provas.push('Tração');
    if(fd.get('provaSalto')) provas.push('Salto Livre');

    const numero = nextInscricaoNumber();
    const registo = {
      numero: numero,
      dataInscricao: new Date().toISOString(),
      tutorNome: fd.get('tutorNome') || '',
      tutorTelefone: fd.get('tutorTelefone') || '',
      tutorWhatsapp: fd.get('tutorWhatsapp') || '',
      tutorEmail: fd.get('tutorEmail') || '',
      caoNome: fd.get('caoNome') || '',
      caoRaca: fd.get('caoRaca') || '',
      modalidade: fd.get('modalidade') || '',
      categoriaConformacao: fd.get('categoriaConformacao') || '',
      provasSportDog: provas.join(', '),
      sportEquipa: fd.get('sportEquipa') || '',
      sportAdestrador: fd.get('sportAdestrador') || '',
      estado: 'Pendente',
      pagamentoConfirmado: 'Não',
      observacoes: ''
    };

    const list = loadInscricoes();
    list.push(registo);
    saveInscricoes(list);
    renderOrgTable();

    document.getElementById('inscNumber').textContent = numero;
    form.style.display = 'none';
    document.getElementById('inscSuccess').classList.add('show');
    document.getElementById('inscSuccess').scrollIntoView({behavior:'smooth', block:'center'});
  });

  // ─── PAINEL DA ORGANIZAÇÃO ───
  const orgPanel = document.getElementById('orgPanel');
  const orgToggleBtn = document.getElementById('orgToggleBtn');
  const orgTableBody = document.getElementById('orgTableBody');
  const orgEmpty = document.getElementById('orgEmpty');
  let orgUnlocked = false;

  function renderOrgTable(){
    const list = loadInscricoes();
    orgTableBody.innerHTML = '';
    orgEmpty.style.display = list.length ? 'none' : 'block';
    list.forEach((reg, idx)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${reg.numero}</td>
        <td>${reg.tutorNome}</td>
        <td>${reg.caoNome} <span style="color:var(--gray);">(${reg.caoRaca})</span></td>
        <td>${reg.modalidade}${reg.categoriaConformacao ? ' — '+reg.categoriaConformacao : ''}${reg.provasSportDog ? ' — '+reg.provasSportDog : ''}</td>
        <td>${reg.tutorWhatsapp || reg.tutorTelefone}<br><span style="color:var(--gray);font-size:0.72rem;">${reg.tutorEmail}</span></td>
        <td><select data-idx="${idx}" data-field="estado" class="org-estado">
              <option${reg.estado==='Pendente'?' selected':''}>Pendente</option>
              <option${reg.estado==='Aprovado'?' selected':''}>Aprovado</option>
              <option${reg.estado==='Rejeitado'?' selected':''}>Rejeitado</option>
            </select></td>
        <td><select data-idx="${idx}" data-field="pagamentoConfirmado" class="org-pagamento">
              <option${reg.pagamentoConfirmado==='Sim'?' selected':''}>Sim</option>
              <option${reg.pagamentoConfirmado==='Não'?' selected':''}>Não</option>
            </select></td>
        <td><input type="text" data-idx="${idx}" data-field="observacoes" class="org-obs" value="${(reg.observacoes||'').replace(/"/g,'&quot;')}" placeholder="Notas..."></td>
      `;
      orgTableBody.appendChild(tr);
    });

    orgTableBody.querySelectorAll('select, input').forEach(el=>{
      el.addEventListener('change', ()=>{
        const list = loadInscricoes();
        const i = parseInt(el.dataset.idx,10);
        const field = el.dataset.field;
        if(list[i]) { list[i][field] = el.value; saveInscricoes(list); }
      });
    });
  }

  orgToggleBtn.addEventListener('click', ()=>{
    if(!orgUnlocked){
      const pass = prompt('Introduz a palavra-passe da organização:');
      if(pass !== 'kambwa2026'){
        if(pass !== null) alert('Palavra-passe incorrecta.');
        return;
      }
      orgUnlocked = true;
    }
    orgPanel.classList.toggle('show');
    if(orgPanel.classList.contains('show')){
      renderOrgTable();
      orgPanel.scrollIntoView({behavior:'smooth'});
    }
  });

  renderOrgTable();
})();

// ─── FORM ───
function handleForm(e){
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.textContent = '✅ Mensagem Enviada!';
  btn.style.background = '#1a8a2a';
  setTimeout(()=>{
    btn.textContent = '📩 Enviar Mensagem';
    btn.style.background = '';
    e.target.reset();
  },3000);
}

// ─── GSAP ANIMATIONS (init after loader) ───
function initAnimations(){
  if(typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  gsap.to('#heroEdition', { opacity:1, duration:0.6, delay:0.1 });
  gsap.to('#heroTitle', { opacity:1, y:0, duration:0.8, delay:0.3 });
  gsap.to('#heroSub', { opacity:1, duration:0.6, delay:0.7 });
  gsap.to('#heroCtas', { opacity:1, duration:0.6, delay:0.9 });
  gsap.to('#heroDate', { opacity:1, duration:0.6, delay:1.1 });
  gsap.to('#heroScroll', { opacity:1, duration:0.6, delay:1.4 });

  // Reveal on scroll
  gsap.utils.toArray('.reveal').forEach(el=>{
    gsap.to(el, {
      opacity:1, y:0, duration:0.7, ease:'power2.out',
      scrollTrigger:{ trigger:el, start:'top 85%', once:true }
    });
  });

  // Stagger children
  gsap.utils.toArray('.stagger-child').forEach((el,i)=>{
    gsap.to(el, {
      opacity:1, y:0, duration:0.6, ease:'power2.out',
      scrollTrigger:{ trigger:el, start:'top 88%', once:true },
      delay: (i % 6) * 0.1
    });
  });
}
