
  // ---- hero terminal type-in ----
  (function typeHero(){
    const el = document.getElementById('heroType');
    const before = 'Collins Emmanuel Chinonso — Web Developer ';
    const version = 'v1.4.0';
    const full = before + version;
    let i = 0;
    el.innerHTML = '';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){
      el.innerHTML = before + '<span class="ver">' + version + '</span>';
      return;
    }
    const tick = () => {
      if(i <= full.length){
        const slice = full.slice(0, i);
        if(slice.length > before.length){
          el.innerHTML = before + '<span class="ver">' + slice.slice(before.length) + '</span><span class="cursor">&nbsp;</span>';
        } else {
          el.innerHTML = slice + '<span class="cursor">&nbsp;</span>';
        }
        i++;
        setTimeout(tick, 55);
      } else {
        el.innerHTML = before + '<span class="ver">' + version + '</span><span class="cursor">&nbsp;</span>';
      }
    };
    tick();
  })();

  // ---- scroll reveal for changelog entries ----
  const revealTargets = document.querySelectorAll('.log-entry, .pkg-row');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: 0.2 });
  revealTargets.forEach(t => io.observe(t));

  // ---- dependencies list ----
  const deps = [
    { ns:'frontend/', name:'html',       ver:'advanced',     fill:88, hint:'structure, every project'},
    { ns:'frontend/', name:'css',        ver:'advanced',     fill:85, hint:'responsive layouts, animation'},
    { ns:'frontend/', name:'javascript', ver:'intermediate', fill:62, hint:'interactivity, DOM'},
    { ns:'backend/',  name:'python',     ver:'intermediate', fill:55, hint:'app logic'},
    { ns:'backend/',  name:'flask',      ver:'developing',   fill:42, hint:'web apps, APIs'},
    { ns:'db/',       name:'mysql',      ver:'intermediate', fill:58, hint:'app data layer'},
    { ns:'design/',   name:'figma',      ver:'intermediate', fill:55, hint:'UI/UX design'},
    { ns:'tools/',    name:'git',        ver:'developing',   fill:40, hint:'version control'},
  ];
  const pkgBody = document.getElementById('pkgBody');
  deps.forEach(d => {
    const row = document.createElement('div');
    row.className = 'pkg-row';
    row.style.setProperty('--fill', d.fill + '%');
    row.innerHTML = `
      <div class="pkg-name"><span class="ns">${d.ns}</span>${d.name}</div>
      <div class="pkg-right">
        <span class="pkg-ver">${d.ver}</span>
        <div class="pkg-bar-track"><div class="pkg-bar-fill"></div></div>
      </div>
      <div class="diff-hint">${d.hint}</div>
    `;
    pkgBody.appendChild(row);
  });
  document.querySelectorAll('.pkg-row').forEach(r => io.observe(r));

  // ---- click-to-copy contact fields ----
  document.querySelectorAll('.copy-field').forEach(el => {
    el.addEventListener('click', async () => {
      const val = el.getAttribute('data-copy');
      try{
        await navigator.clipboard.writeText(val);
      }catch(e){ /* clipboard may be unavailable; fail silently */ }
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1400);
    });
  });

  const cmdEl = document.getElementById('installCmd');
  // ---- install command "execute" ----
  const outEl = document.getElementById('installOut');
  let ran = false;
  cmdEl.style.cursor = 'pointer';
  cmdEl.title = 'click to run';
  cmdEl.addEventListener('click', () => {
    if(ran) return;
    ran = true;
    cmdEl.textContent = 'npm install collins-chinonso --save ✓';
    setTimeout(() => outEl.classList.add('show'), 200);
  });
  // auto-run when scrolled into view, so keyboard/touch users see it too
  const installIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting && !ran){
        ran = true;
        setTimeout(() => {
          cmdEl.textContent = 'npm install collins-chinonso --save ✓';
          outEl.classList.add('show');
        }, 900);
      }
    });
  }, { threshold: 0.6 });
  installIo.observe(document.getElementById('install'));
