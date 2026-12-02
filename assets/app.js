/* Despliegue · 2º DAW — motor de la aplicación (no hace falta tocarlo para editar contenido) */
(function () {
  'use strict';

  const CFG = window.CONFIG || { unidades: [] };
  const UNIDADES = {};
  window.DAW = { unidad(u) { if (u && u.id) UNIDADES[u.id] = u; } };

  /* ---------- utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function el(tag, props, ...kids) {
    const e = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      e.append(k.nodeType ? k : document.createTextNode(String(k)));
    }
    return e;
  }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const LETRAS = 'abcdefghij';

  /* Markdown mínimo: **negrita**, *cursiva*, `código`, [enlace](url), listas y párrafos */
  function inl(s) {
    const codes = [];
    let t = String(s == null ? '' : s).replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    t = esc(t);
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]*)\)/g, (m, txt, url) => '<a href="' + url + '"' + (url[0] === '#' ? '' : ' target="_blank" rel="noopener"') + '>' + txt + '</a>');
    return t.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + esc(codes[+i]) + '</code>');
  }
  function md(text) {
    if (Array.isArray(text)) text = text.join('\n\n');
    if (!text) return '';
    const fences = [];
    text = String(text).replace(/```[a-z]*\n?([\s\S]*?)```/g, (m, code) => { fences.push(code.replace(/^\n+|\s+$/g, '')); return '\n\n@@FENCE' + (fences.length - 1) + '@@\n\n'; });
    return text.trim().split(/\n\s*\n/).map((par) => {
      const f = par.trim().match(/^@@FENCE(\d+)@@$/);
      if (f) return '<pre class="mdpre">' + esc(fences[+f[1]]) + '</pre>';
      const lines = par.split('\n');
      if (lines.every((l) => /^\s*[-•]\s+/.test(l))) return '<ul>' + lines.map((l) => '<li>' + inl(l.replace(/^\s*[-•]\s+/, '')) + '</li>').join('') + '</ul>';
      if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) return '<ol>' + lines.map((l) => '<li>' + inl(l.replace(/^\s*\d+[.)]\s+/, '')) + '</li>').join('') + '</ol>';
      if (/^###\s/.test(par)) return '<h3>' + inl(par.replace(/^###\s/, '')) + '</h3>';
      return '<p>' + lines.map(inl).join('<br>') + '</p>';
    }).join('');
  }
  const mdEl = (text, cls) => el('div', { class: cls || 'md', html: md(text) });

  async function copiar(txt, btn) {
    let ok = true;
    try { await navigator.clipboard.writeText(txt); }
    catch (e) {
      try {
        const ta = el('textarea', { style: 'position:fixed;left:-9999px' }); ta.value = txt; document.body.append(ta); ta.select();
        ok = document.execCommand('copy'); ta.remove();
      } catch (e2) { ok = false; }
    }
    if (btn) { const o = btn.textContent; btn.textContent = ok ? 'Copiado ✓' : 'Selecciónalo y cópialo'; setTimeout(() => { btn.textContent = o; }, 1600); }
  }

  /* ---------- progreso (localStorage, solo en este navegador) ---------- */
  const KEY = 'despliegue-daw.v1';
  let S = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  S.hecho = S.hecho || {}; S.test = S.test || {}; S.modo = S.modo || 'aprobar';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento: seguimos sin guardar */ } };
  const done = (k) => !!S.hecho[k];
  const mark = (k) => { if (!S.hecho[k]) { S.hecho[k] = Date.now(); save(); } };

  function estadoSeccion(u, s) {
    if (done(u.id + ':' + s.id + ':leida') || done(u.id + ':' + s.id + ':tutor')) return 'full';
    if (done(u.id + ':' + s.id + ':visita')) return 'half';
    return '';
  }
  function progresoUnidad(u) {
    if (!u || !u.secciones || !u.secciones.length) return 0;
    return Math.round(100 * u.secciones.filter((s) => estadoSeccion(u, s) === 'full').length / u.secciones.length);
  }

  /* ---------- prompts para una IA externa ---------- */
  const REGLA_IA = 'Importante: no voy a pegarte contraseñas, claves privadas, tokens ni certificados; si en algo que te pegue aparece algo parecido, avísame para que lo quite.';
  function ctx(u, s) {
    const cu = CFG.unidades.find((x) => x.id === u.id) || {};
    return 'Soy alumno de 2º de DAW (FP de grado superior, España), módulo «Despliegue de aplicaciones web». Estoy estudiando la UT' + cu.num + ' «' + cu.titulo + '», apartado «' + s.titulo + '». En clase usamos como ejemplo la empresa ficticia Náutica Bahía S.L. (tienda y alquiler de material náutico en Puerto de Mazarrón). Trabajo en Windows con Git Bash y Docker Desktop.';
  }
  const P = {
    explica(u, s, tema) {
      return ctx(u, s) + '\n\nActúa como mi profesor particular. Explícame «' + tema + '» de otra forma:\n1. Primero, con una analogía de la vida cotidiana (máximo 4 frases).\n2. Después, con un ejemplo técnico aplicado a Náutica Bahía.\n3. Termina con UNA pregunta corta para comprobar si lo he entendido y espera mi respuesta antes de seguir.\n\nReglas: máximo 250 palabras, sin tecnicismos que no expliques, y si no estás seguro de algo dilo en lugar de inventarlo.\n' + REGLA_IA;
    },
    corrige(u, s, pregunta, claves, respuesta) {
      return ctx(u, s) + '\n\nActúa como profesor que corrige una pregunta de examen. NO me des la respuesta completa: quiero aprender a mejorarla yo.\n\nPregunta: ' + pregunta + '\n\nPuntos que debería contener una buena respuesta (úsalos como rúbrica, pero no me los copies literalmente):\n' + claves.map((c) => '- ' + c).join('\n') + '\n\nMi respuesta:\n"""\n' + (respuesta || '(escribe aquí tu respuesta)') + '\n"""\n\nDevuélveme:\n1. Una nota orientativa de 0 a 10.\n2. Qué está bien (en una o dos frases).\n3. Qué falta o es incorrecto, en forma de pistas o preguntas que me hagan pensar.\n4. Una sola frase de ejemplo de cómo empezaría una respuesta de 10 (sin completarla).';
    },
    examina(u, s) {
      return ctx(u, s) + '\n\nHazme un repaso tipo examen de este apartado. Conceptos que entran:\n' + (s.claves || []).map((c) => '- ' + c).join('\n') + '\n\nCómo quiero que lo hagas:\n- Hazme 6 preguntas de UNA EN UNA (mezcla tipo test de 4 opciones y preguntas cortas de razonar).\n- Espera siempre mi respuesta antes de pasar a la siguiente.\n- Si fallo, no me des la solución a la primera: dame una pista y déjame intentarlo otra vez.\n- Al final, dime qué conceptos debo repasar.\n- Cíñete a los conceptos de la lista; si te sales del temario, avísame.';
    },
    error(u, s, practica) {
      return ctx(u, s) + '\n\nEstoy haciendo esta práctica: «' + practica.titulo + '».\nObjetivo: ' + (practica.objetivo || '') + '\n\nEl comando que he ejecutado es:\n(pega aquí el comando)\n\nY el resultado o error que me sale es:\n"""\n(pega aquí el error; antes, borra contraseñas, tokens o datos personales)\n"""\n\nAyúdame a diagnosticarlo como lo haría un técnico con experiencia, pero sin darme la solución hecha:\n1. Explícame qué significa el error en lenguaje sencillo.\n2. Dime qué 2 o 3 comprobaciones haría primero (y con qué comando), por orden.\n3. Cuando te diga el resultado de esas comprobaciones, seguimos.\n' + REGLA_IA;
    }
  };
  function iaBox(texto, prompt, label) {
    const pre = el('div', { class: 'ia-prompt', hidden: true }, prompt);
    const b = el('button', { class: 'btn small', onclick: (e) => copiar(prompt, e.currentTarget) }, label || 'Copiar prompt');
    const v = el('button', { class: 'btn small ghost', onclick: () => { pre.hidden = !pre.hidden; } }, 'Ver');
    return el('div', null, el('div', { class: 'ia-box' }, el('p', { html: '🤖 ' + inl(texto) }), el('div', { class: 'row' }, v, b)), pre);
  }

  /* ---------- bloques de contenido ---------- */
  function codeBlock(b) {
    const code = String(b.code || '').replace(/\n$/, '');
    const lines = code.split('\n');
    const hasPrompt = lines.some((l) => l.startsWith('$ '));
    const toCopy = hasPrompt ? lines.filter((l) => l.startsWith('$ ')).map((l) => l.slice(2)).join('\n') : code;
    const html = lines.map((l) => {
      let t = esc(l);
      if (l.startsWith('$ ')) t = '<span class="c-prompt">$ </span>' + esc(l.slice(2));
      if (!/\.md$/.test(b.titulo || '')) t = t.replace(/(^|\s)(#\s.*)$/, (m, sp, c) => sp + '<span class="c-com">' + c + '</span>');
      return t;
    }).join('\n');
    return el('div', { class: 'code' },
      el('div', { class: 'code-h' }, el('span', null, b.titulo || b.lang || ''), el('button', { class: 'copy', onclick: (e) => copiar(toCopy, e.currentTarget) }, 'Copiar')),
      el('pre', { html }));
  }
  function tabla(b) {
    return el('div', { class: 'tbl-wrap' }, el('table', null,
      el('thead', null, el('tr', null, b.cab.map((c) => el('th', { html: inl(c) })))),
      el('tbody', null, b.filas.map((f) => el('tr', null, f.map((c) => el('td', { html: inl(c) })))))));
  }
  function flujo(b) {
    const parts = [];
    b.nodos.forEach((n, i) => {
      parts.push(el('div', { class: 'node' + (n.hl ? ' hl' : '') }, el('b', null, n.b), n.s ? el('small', null, n.s) : null));
      if (i < b.nodos.length - 1) parts.push(el('div', { class: 'arrow' }, (b.flechas && b.flechas[i]) || ''));
    });
    return el('div', null, el('div', { class: 'flow' }, parts), b.pie ? el('p', { class: 'flow-cap' }, b.pie) : null);
  }
  function exWrap(tipo, id, body) {
    const tag = el('span', { class: 'done' }, id && done(id) ? '✓ hecho' : '');
    const box = el('div', { class: 'ex' }, el('div', { class: 'ex-h' }, el('span', null, tipo), tag), el('div', { class: 'ex-b' }, body));
    box._ok = () => { if (id) { mark(id); tag.textContent = '✓ hecho'; } };
    return box;
  }

  function exTest(b, id, opts = {}) {
    const fb = el('div');
    const order = shuffle(b.o.map((txt, i) => ({ txt, i })));
    let box;
    const buttons = order.map((o, k) => el('button', {
      class: 'opt', onclick: (e) => {
        const btn = e.currentTarget;
        const ok = o.i === b.c;
        btn.classList.add(ok ? 'ok' : 'bad');
        const fbt = (b.fb && b.fb[o.i]) || '';
        if (ok) {
          buttons.forEach((x) => { x.disabled = true; });
          fb.className = 'fb ok'; fb.innerHTML = md('**Correcto.** ' + fbt + (b.e ? '\n\n' + b.e : ''));
          box._ok();
          if (opts.onDone) opts.onDone(!btn._tried);
        } else {
          btn.disabled = true; buttons.forEach((x) => { x._tried = true; });
          fb.className = 'fb bad'; fb.innerHTML = md('**No es esa.** ' + (fbt || 'Piensa otra vez y prueba con otra opción.'));
          if (opts.noRetry) {
            buttons.forEach((x) => { x.disabled = true; });
            const right = buttons[order.findIndex((q) => q.i === b.c)]; right.classList.add('ok');
            fb.innerHTML += md('La correcta es la marcada en verde.' + (b.e ? ' ' + b.e : ''));
            if (opts.onDone) opts.onDone(false);
          }
        }
      }
    }, el('span', { class: 'k' }, LETRAS[k] + ')'), el('span', { html: inl(o.txt) })));
    box = exWrap(opts.tipo || 'Comprueba', id, [el('p', { class: 'q', html: inl(b.p) }), el('div', { class: 'opts' }, buttons), fb]);
    return box;
  }

  function exOrdenar(b, id) {
    const pool = el('div', { class: 'order-pool' });
    const ans = el('div', { class: 'order-ans' });
    const fb = el('div');
    let box;
    const reset = () => {
      pool.innerHTML = ''; ans.innerHTML = ''; fb.className = ''; fb.innerHTML = '';
      shuffle(b.items.map((t, i) => ({ t, i }))).forEach((it) => {
        const c = el('button', { class: 'chip', html: inl(it.t) });
        c._i = it.i;
        c.onclick = () => { (c.parentNode === pool ? ans : pool).append(c); };
        pool.append(c);
      });
    };
    const check = () => {
      const kids = [...ans.children];
      if (kids.length !== b.items.length) { fb.className = 'fb info'; fb.innerHTML = md('Coloca todos los elementos antes de comprobar.'); return; }
      let ok = true;
      kids.forEach((c, k) => { const good = c._i === k; c.classList.toggle('ok', good); c.classList.toggle('bad', !good); if (!good) ok = false; });
      fb.className = 'fb ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = md(ok ? '**¡Perfecto!** ' + (b.e || '') : 'Hay elementos fuera de su sitio (en rojo). Pulsa uno para devolverlo arriba y vuelve a probar.');
      if (ok) box._ok();
    };
    reset();
    box = exWrap('Ordena', id, [el('p', { class: 'q', html: inl(b.p) }), pool, ans,
      el('div', { class: 'row' }, el('button', { class: 'btn small primary', onclick: check }, 'Comprobar'), el('button', { class: 'btn small ghost', onclick: reset }, 'Empezar de nuevo')), fb]);
    return box;
  }

  function exRelacionar(b, id) {
    const derechas = shuffle([...new Set(b.pares.map((p) => p[1]))]);
    const sels = [];
    const fb = el('div');
    let box;
    const grid = el('div', { class: 'match' }, b.pares.map((p) => {
      const s = el('select', null, el('option', { value: '' }, 'Elige…'), derechas.map((d) => el('option', { value: d }, d)));
      s._good = p[1]; sels.push(s);
      return [el('div', { html: inl(p[0]) }), s];
    }));
    const check = () => {
      let ok = true;
      sels.forEach((s) => { const g = s.value === s._good; s.classList.toggle('ok', g); s.classList.toggle('bad', !g); if (!g) ok = false; });
      fb.className = 'fb ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = md(ok ? '**¡Bien!** ' + (b.e || '') : 'Revisa las marcadas en rojo.');
      if (ok) box._ok();
    };
    box = exWrap('Relaciona', id, [el('p', { class: 'q', html: inl(b.p) }), grid, el('div', { class: 'row', style: 'margin-top:.8rem' }, el('button', { class: 'btn small primary', onclick: check }, 'Comprobar')), fb]);
    return box;
  }

  function exCompletar(b, id) {
    const norm = (s) => String(s).trim().replace(/\s+/g, ' ').toLowerCase();
    const inputs = [];
    const partes = String(b.texto).split('___');
    const line = el('div', { class: 'fill code', style: 'background:var(--sand);color:var(--ink);padding:.7rem .9rem;font-family:var(--mono);font-size:.9rem;line-height:2.2;white-space:pre-wrap' });
    partes.forEach((p, i) => {
      line.append(document.createTextNode(p));
      if (i < partes.length - 1) { const inp = el('input', { type: 'text', 'aria-label': 'hueco ' + (i + 1), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }); inputs.push(inp); line.append(inp); }
    });
    const fb = el('div');
    let box;
    const check = () => {
      let ok = true;
      inputs.forEach((inp, i) => { const g = (b.r[i] || []).some((r) => norm(r) === norm(inp.value)); inp.classList.toggle('ok', g); inp.classList.toggle('bad', !g); if (!g) ok = false; });
      fb.className = 'fb ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = md(ok ? '**¡Correcto!** ' + (b.e || '') : (b.pista ? 'Pista: ' + b.pista : 'Revisa los huecos en rojo.'));
      if (ok) box._ok();
    };
    const sol = el('details', { class: 'reveal' }, el('summary', null, 'Ver solución'), el('p', { html: inl('Solución: ' + b.r.map((r) => '`' + r[0] + '`').join(' · ')) }));
    box = exWrap('Completa', id, [el('p', { class: 'q', html: inl(b.p) }), line, el('div', { class: 'row', style: 'margin-top:.6rem' }, el('button', { class: 'btn small primary', onclick: check }, 'Comprobar')), fb, sol]);
    return box;
  }

  function exAbierta(b, id, u, s, opts = {}) {
    const ta = el('textarea', { placeholder: 'Escribe tu respuesta con tus palabras. Explicarlo es la mejor forma de comprobar que lo entiendes.' });
    const res = el('div');
    let box;
    const ver = () => {
      res.innerHTML = '';
      const checks = el('ul', { class: 'checks' }, b.claves.map((c) => el('li', null, el('input', { type: 'checkbox' }), el('span', { html: inl(c) }))));
      res.append(
        el('div', { class: 'fb info' }, el('p', null, el('strong', null, 'Respuesta modelo')), mdEl(b.modelo)),
        el('p', { style: 'margin:.8rem 0 .2rem;font-weight:600' }, 'Autoevalúate: ¿tu respuesta incluía…?'), checks,
        iaBox('¿Quieres una corrección personalizada? Copia este prompt (ya lleva tu respuesta) y pégalo en tu IA.', P.corrige(u, s, b.p, b.claves, ta.value), 'Copiar prompt con mi respuesta'));
      box._ok();
      if (opts.onDone) opts.onDone();
    };
    box = exWrap('Explica con tus palabras', id, [el('p', { class: 'q', html: inl(b.p) }), ta, el('div', { class: 'row', style: 'margin-top:.6rem' }, el('button', { class: 'btn small primary', onclick: ver }, 'Ver respuesta modelo y autoevaluarme')), res]);
    return box;
  }

  function exPractica(b, id, u, s, opts = {}) {
    const body = [];
    if (b.objetivo) body.push(el('p', { html: '<strong>Objetivo:</strong> ' + inl(b.objetivo) }));
    if (b.antes) body.push(el('div', { class: 'call', html: '<span class="lbl">Antes de empezar</span>' + md(b.antes) }));
    body.push(el('ol', { class: 'steps' }, b.pasos.map((p) => el('li', null, p.md ? mdEl(p.md) : null, p.cmd ? codeBlock({ code: p.cmd, titulo: p.titulo || 'Git Bash' }) : null))));
    if (b.esperado) body.push(el('div', { class: 'fb info', html: '<strong>Qué deberías ver:</strong> ' + md(b.esperado) }));
    if (b.comprobar && b.comprobar.length) {
      body.push(el('p', { style: 'margin:.9rem 0 .2rem;font-weight:600' }, 'Comprueba que lo has conseguido:'));
      body.push(el('ul', { class: 'checks' }, b.comprobar.map((c) => el('li', null, el('input', { type: 'checkbox' }), el('span', { html: inl(c) })))));
    }
    if (b.problemas && b.problemas.length) {
      body.push(el('details', { class: 'trouble' }, el('summary', null, 'Si algo falla'), el('ul', null, b.problemas.map((p) => el('li', { html: '<strong>' + inl(p[0]) + '</strong>: ' + inl(p[1]) })))));
    }
    body.push(iaBox('¿Atascado con un error? Este prompt hace que tu IA te guíe sin darte la solución hecha.', P.error(u, s, b), 'Copiar prompt de diagnóstico'));
    let box;
    const fin = el('button', { class: 'btn small primary', onclick: () => { box._ok(); fin.textContent = 'Práctica completada ✓'; if (opts.onDone) opts.onDone(); } }, id && done(id) ? 'Práctica completada ✓' : 'He terminado la práctica');
    body.push(el('div', { class: 'row', style: 'margin-top:.6rem' }, fin));
    box = exWrap('En tu portátil · ' + (b.titulo || 'Práctica'), id, body);
    return box;
  }

  /* ---------- simulador HTTP (UT3) ---------- */
  function simHttp() {
    const st = { metodo: 'GET', ruta: '/index.html', nginx: true, tomcat: true, host: true, tokens: true };
    const rutas = [
      ['/index.html', 'Página estática (la sirve Nginx)'], ['/', 'Raíz del sitio'], ['/no-existe', 'Un archivo que no existe'],
      ['/app/hora.jsp', 'Página dinámica (JSP en Tomcat)'], ['/app/', 'Raíz de la aplicación Java'], ['/app/WEB-INF/web.xml', 'Intentar leer el descriptor privado']
    ];
    const sel = (opts, key) => { const s = el('select', { onchange: () => { st[key] = s.value; run(); } }, opts.map((o) => el('option', { value: o[0] }, o[0] + (o[1] ? ' — ' + o[1] : '')))); s.value = st[key]; return s; };
    const tg = (key, label) => { const c = el('input', { type: 'checkbox', onchange: () => { st[key] = c.checked; run(); } }); c.checked = st[key]; return el('label', { class: 'tg' }, c, label); };
    const flow = el('div');
    const req = el('pre'); const resp = el('pre'); const log = el('pre');
    const expl = el('div', { class: 'sim-expl' });
    const cmd = el('div');
    const fecha = () => { const d = new Date(); const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]; const p = (n) => String(n).padStart(2, '0'); return p(d.getDate()) + '/' + m + '/' + d.getFullYear() + ':' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + ' +0100'; };

    function run() {
      const { metodo, ruta } = st;
      const server = st.tokens ? 'nginx' : 'nginx/1.27.3';
      const dinamica = ruta.startsWith('/app/');
      let r = { code: 0, text: '', headers: [], body: '', expl: '', nodes: [], error: '' };
      const req0 = [metodo + ' ' + ruta + ' HTTP/1.1', 'Host: localhost:8090', 'User-Agent: curl/8.5.0', 'Accept: */*'];
      if (metodo === 'POST') req0.push('Content-Type: application/x-www-form-urlencoded', 'Content-Length: 21', '', 'producto=kayak&dias=2');
      const html = (len) => ['Content-Type: text/html', 'Content-Length: ' + len];
      if (!st.nginx) {
        r.error = 'curl: (7) Failed to connect to localhost port 8090 after 2 ms: Connection refused';
        r.expl = '**No hay respuesta HTTP.** Nadie escucha en el puerto 8090, así que la conexión TCP se rechaza antes de poder enviar la petición. Fíjate en que **no hay ningún código de estado**: un 404 o un 502 los envía un servidor que *sí* está funcionando. Comprobaciones típicas: `docker ps` (¿está el contenedor arrancado?) y ¿estoy usando el puerto correcto?';
      } else if (!dinamica) {
        if (ruta === '/no-existe') {
          r.code = 404; r.text = 'Not Found'; r.headers = ['Server: ' + server, ...html(312)]; r.body = '<!DOCTYPE html>\n<html lang="es"><title>Página no encontrada</title>\n<h1>Vaya, aquí no hay nada</h1>\n<p><a href="/">Volver a Náutica Bahía</a></p>';
          r.expl = '**404 Not Found** es un error **del cliente** (familia 4xx): ha pedido algo que no existe. El servidor funciona perfectamente. Como el `default.conf` tiene `error_page 404 /404.html;`, Nginx devuelve nuestra página de error personalizada en lugar de la suya por defecto.';
        } else if (metodo === 'POST') {
          r.code = 405; r.text = 'Not Allowed'; r.headers = ['Server: ' + server, ...html(157)]; r.body = '<html>\n<head><title>405 Not Allowed</title></head>\n<body><center><h1>405 Not Allowed</h1></center>\n<hr><center>' + server + '</center></body></html>';
          r.expl = '**405**: un archivo estático no sabe qué hacer con datos enviados por POST. Nginx solo *entrega* archivos; para procesar un formulario hace falta código en el servidor (un servidor de aplicaciones como Tomcat, o PHP). Es justo la diferencia entre **servidor web** y **servidor de aplicaciones**.';
        } else {
          r.code = 200; r.text = 'OK'; r.headers = ['Server: ' + server, ...html(1204), 'Last-Modified: Mon, 16 Nov 2026 09:12:40 GMT', 'Accept-Ranges: bytes'];
          r.body = '<!DOCTYPE html>\n<html lang="es">\n<head><title>Náutica Bahía</title>…\n<h1>Náutica Bahía</h1>\n<p>Alquiler de kayaks y paddle surf</p>…';
          r.expl = '**200 OK**. Es un archivo **estático**: Nginx lo lee del disco (`/usr/share/nginx/html`) y lo envía tal cual. **Tomcat no interviene**: puedes apagarlo y esta página seguirá funcionando.' + (ruta === '/' ? ' Al pedir `/`, Nginx entrega el archivo indicado en la directiva `index` (`index.html`).' : '');
        }
        r.nodes = ['c', 'n'];
      } else {
        r.nodes = ['c', 'n', 't'];
        if (!st.tomcat) {
          r.code = 502; r.text = 'Bad Gateway'; r.headers = ['Server: ' + server, ...html(157)]; r.body = '<html>\n<head><title>502 Bad Gateway</title></head>\n<body><center><h1>502 Bad Gateway</h1></center>\n<hr><center>' + server + '</center></body></html>';
          r.expl = '**502 Bad Gateway** es un error **del servidor** (5xx), pero fíjate en quién responde: **Nginx funciona** (por eso hay respuesta HTTP y la cabecera `Server: nginx`). El problema está *detrás*: Nginx intenta reenviar la petición a `tomcat:8080` y nadie contesta. En el registro de errores de Nginx verás `connect() failed (111: Connection refused) while connecting to upstream`. Solución: arrancar Tomcat (`docker compose start tomcat`) y, si sigue igual, reiniciar Nginx.';
          r.err = '[error] 29#29: *7 connect() failed (111: Connection refused) while connecting to upstream, upstream: "http://172.18.0.2:8080/nautica' + ruta.slice(4) + '"';
        } else if (ruta.includes('WEB-INF')) {
          r.code = 404; r.text = 'Not Found'; r.headers = ['Server: ' + server, 'Content-Type: text/html;charset=utf-8', 'Content-Language: es', 'Content-Length: 682'];
          r.body = '<!doctype html><html lang="es"><head><title>Estado HTTP 404 – No encontrado</title>…\n<h1>Estado HTTP 404 – No encontrado</h1>\n<p><b>Descripción</b> El recurso requerido no está disponible.</p>…';
          r.expl = 'El archivo `web.xml` **existe**, pero Tomcat responde **404**: todo lo que hay dentro de `WEB-INF` es **privado** y el navegador nunca puede descargarlo. Allí van la configuración, las clases compiladas y las librerías. Por eso es un buen sitio para lo que no debe ver nadie… aunque los secretos (contraseñas) siguen sin ir en el paquete: van en variables de entorno.';
        } else if (ruta === '/app/') {
          r.code = 200; r.text = ''; r.headers = ['Server: ' + server, 'Content-Type: text/html;charset=UTF-8', 'Transfer-Encoding: chunked', 'Set-Cookie: JSESSIONID=4F1C0A9B7E2D…; Path=/nautica; HttpOnly'];
          r.body = '<html><body>\n<h1>Náutica Bahía</h1>\n<p>Hora del servidor: ' + new Date().toString().slice(0, 24) + '</p>\n<p>Host recibido: ' + (st.host ? 'localhost' : 'tomcat:8080') + '</p>\n</body></html>';
          r.expl = 'Has pedido la raíz de la aplicación: Tomcat busca en `web.xml` la lista `welcome-file-list` y entrega el primer archivo de bienvenida que exista (aquí, `hora.jsp`). Por eso **no hace falta escribir el nombre del archivo**.';
        } else {
          r.code = 200; r.text = ''; r.headers = ['Server: ' + server, 'Content-Type: text/html;charset=UTF-8', 'Transfer-Encoding: chunked', 'Set-Cookie: JSESSIONID=4F1C0A9B7E2D…; Path=/nautica; HttpOnly'];
          r.body = '<html><body>\n<h1>Náutica Bahía</h1>\n<p>Hora del servidor: ' + new Date().toString().slice(0, 24) + '</p>\n<p>Host recibido: ' + (st.host ? 'localhost' : 'tomcat:8080') + '</p>\n</body></html>';
          r.expl = '**200**, pero esta vez el contenido es **dinámico**: Nginx no tiene `hora.jsp`; reenvía la petición (`proxy_pass`) a Tomcat, que **ejecuta** la JSP y genera el HTML en ese momento (recarga y verás otra hora). La cabecera `Set-Cookie: JSESSIONID` la pone Tomcat al crear una **sesión**: así recuerda al usuario aunque HTTP sea *sin estado*.' +
            (st.host ? ' Con `proxy_set_header Host $host` Tomcat sabe que el cliente pidió **localhost**.' : ' **Ojo:** sin `proxy_set_header Host $host`, Tomcat cree que le han pedido `tomcat:8080`. Si la aplicación genera enlaces o redirecciones absolutas, enviará al usuario a una dirección interna que no existe fuera de Docker.');
          if (metodo === 'POST') r.expl += ' Con POST, los datos del formulario (`producto=kayak&dias=2`) viajan en el **cuerpo** de la petición, no en la URL.';
        }
      }
      if (metodo === 'HEAD' && r.code) { r.body = ''; r.expl += ' Con **HEAD** recibes exactamente las mismas cabeceras que con GET, pero **sin cuerpo**: sirve para comprobar algo sin descargarlo (es lo que hace `curl -I`).'; }
      // pintar
      const nodo = (k, b, s) => el('div', { class: 'node' + (r.nodes.includes(k) ? ' hl' : '') + ((k === 'n' && !st.nginx) || (k === 't' && !st.tomcat) ? ' off' : '') }, el('b', null, b), el('small', null, s));
      flow.innerHTML = '';
      flow.append(el('div', { class: 'flow' }, nodo('c', 'Cliente', 'curl o navegador'), el('div', { class: 'arrow' }, ':8090'), nodo('n', 'Nginx', 'servidor web · proxy'), el('div', { class: 'arrow' }, dinamica ? 'proxy_pass' : ''), nodo('t', 'Tomcat', 'servidor de aplicaciones · :8080 interno')));
      req.textContent = req0.join('\n');
      resp.innerHTML = r.error ? '<span style="color:#ff9b8a">' + esc(r.error) + '</span>' : esc(['HTTP/1.1 ' + r.code + (r.text ? ' ' + r.text : ''), ...r.headers, '', r.body].join('\n'));
      const lines = [];
      if (r.code) lines.push('# access.log de Nginx', '172.18.0.1 - - [' + fecha() + '] "' + metodo + ' ' + ruta + ' HTTP/1.1" ' + r.code + ' ' + (metodo === 'HEAD' ? 0 : (r.code === 200 ? 1204 : 157)) + ' "-" "curl/8.5.0"');
      if (r.err) lines.push('', '# error.log de Nginx', r.err);
      if (!r.code) lines.push('# No se escribe nada en los registros:', '# la petición nunca llegó a ningún servidor.');
      log.textContent = lines.join('\n');
      const fam = r.code ? String(r.code)[0] : '0';
      expl.innerHTML = '<p><span class="status-pill s' + fam + '">' + (r.code ? r.code + (r.text ? ' ' + r.text : ' OK') : 'sin respuesta') + '</span></p>' + md(r.expl);
      const c = 'curl ' + (metodo === 'HEAD' ? '-I' : '-i') + (metodo === 'POST' ? ' -X POST -d "producto=kayak&dias=2"' : '') + ' http://localhost:8090' + ruta;
      cmd.innerHTML = ''; cmd.append(codeBlock({ code: '$ ' + c, titulo: 'Comando equivalente (cuando montes el laboratorio de la práctica)' }));
    }
    const box = el('div', { class: 'sim' }, el('div', { class: 'sim-h' }, 'Simulador · Nginx delante de Tomcat'), el('div', { class: 'sim-b' },
      el('p', { style: 'margin-top:0;font-size:.92rem;color:var(--ink-2)' }, 'Cambia la petición o apaga servidores y observa qué ocurre. Es el mismo montaje que harás en tu portátil con Docker: Nginx publicado en el puerto 8090 y Tomcat solo en la red interna.'),
      el('div', { class: 'sim-ctrl' },
        el('span', null, 'Método'), sel([['GET', ''], ['HEAD', ''], ['POST', '']], 'metodo'),
        el('span', null, 'Ruta'), sel(rutas, 'ruta'),
        el('span', null, 'Escenario'), el('div', null, tg('nginx', 'Nginx encendido'), tg('tomcat', 'Tomcat encendido'), tg('host', 'proxy_set_header Host'), tg('tokens', 'server_tokens off'))),
      flow,
      el('div', { class: 'sim-out' },
        el('div', { class: 'code' }, el('div', { class: 'code-h' }, el('span', null, 'Petición (lo que envía el cliente)')), req),
        el('div', { class: 'code' }, el('div', { class: 'code-h' }, el('span', null, 'Respuesta (lo que vuelve)')), resp)),
      expl,
      el('div', { class: 'code', style: 'margin-top:.8rem' }, el('div', { class: 'code-h' }, el('span', null, 'Registros del servidor')), log),
      cmd));
    run();
    return box;
  }

  /* ---------- explorador de un WAR (UT3) ---------- */
  function warExplorer() {
    let ctxName = 'nautica';
    const T = [
      { n: 'index.html', d: 'Página estática de la aplicación. Tomcat la entrega tal cual, igual que haría un servidor web.', pub: true },
      { n: 'hora.jsp', d: 'Página **JSP**: HTML con trocitos de Java. La primera vez que se pide, Tomcat la traduce a un servlet, la compila (el resultado queda en la carpeta `work/` de Tomcat) y la ejecuta. Cada petición genera un HTML nuevo.', pub: true },
      { n: '404.html', d: 'Página de error personalizada. `web.xml` la asocia al código 404 con `<error-page>`.', pub: true },
      { n: 'css/', d: 'Carpeta pública con recursos estáticos.', pub: true, kids: [{ n: 'estilos.css', d: 'Hoja de estilos: recurso estático.', pub: true }] },
      { n: 'META-INF/', d: 'Metadatos del archivo comprimido (lo crea la herramienta `jar`). Tampoco se sirve al navegador.', priv: true, kids: [{ n: 'MANIFEST.MF', d: 'Manifiesto: versión del formato y herramienta que creó el paquete.', priv: true }] },
      {
        n: 'WEB-INF/', d: '**Carpeta privada.** Tomcat nunca entrega nada de aquí al navegador, aunque se escriba la URL exacta: responde 404. Contiene lo que la aplicación necesita para funcionar pero no debe ver el usuario.', priv: true, kids: [
          { n: 'web.xml', d: '**Descriptor de despliegue**: le dice a Tomcat cómo tratar la aplicación (archivos de bienvenida, páginas de error, servlets y sus rutas, duración de la sesión…).', priv: true },
          { n: 'classes/', d: 'Clases Java **compiladas** (.class) de la aplicación: servlets, modelos, servicios…', priv: true, kids: [{ n: 'com/nautica/ReservaServlet.class', d: 'Un servlet compilado. En `web.xml` (o con la anotación `@WebServlet`) se asocia a una ruta, por ejemplo `/reservas`.', priv: true }] },
          { n: 'lib/', d: 'Librerías **.jar** de las que depende la aplicación (las dependencias de Maven acaban aquí).', priv: true, kids: [{ n: 'mysql-connector-j-8.4.0.jar', d: 'El driver para conectarse a MySQL. Va dentro del paquete porque la aplicación lo necesita.', priv: true }] }
        ]
      }
    ];
    const info = el('div', { class: 'war-info' });
    const tree = el('ul', { class: 'tree' });
    let current = null;
    const show = (node, path, btn) => {
      if (current) current.classList.remove('on'); btn.classList.add('on'); current = btn;
      const base = 'http://localhost:8092' + (ctxName === 'ROOT' ? '' : '/' + ctxName);
      const url = base + '/' + path;
      info.innerHTML = '<h4>' + esc(path || node.n) + '</h4>' + md(node.d) +
        (node.pub ? md('**¿Accesible desde el navegador?** Sí: `' + url + '`') : md('**¿Accesible desde el navegador?** No. Si alguien pide `' + url + '`, Tomcat responde **404**.'));
    };
    const build = (nodes, parent, prefix) => {
      nodes.forEach((n) => {
        const path = prefix + n.n;
        const b = el('button', { class: n.priv ? 'priv' : '' }, (n.kids ? '📁 ' : '📄 ') + n.n + (n.priv && n.kids ? '  (privado)' : ''));
        b.onclick = () => show(n, path, b);
        const li = el('li', null, b);
        if (n.kids) { const ul = el('ul'); build(n.kids, ul, path); li.append(ul); }
        parent.append(li);
      });
    };
    const rootBtn = el('button', null, '📦 nautica.war');
    const renderTree = () => {
      tree.innerHTML = '';
      rootBtn.textContent = '📦 ' + ctxName + '.war';
      const ul = el('ul'); build(T, ul, '');
      tree.append(el('li', null, rootBtn, ul));
    };
    rootBtn.onclick = () => show({ n: ctxName + '.war', d: 'Un **WAR** (Web Application Archive) es un ZIP con una estructura fija. Al copiarlo en la carpeta `webapps/` de Tomcat, este lo descomprime y publica la aplicación. **El nombre del archivo decide la ruta**: `' + ctxName + '.war` se publica en `' + (ctxName === 'ROOT' ? '/' : '/' + ctxName) + '`.', pub: true }, '', rootBtn);
    const sw = el('select', { onchange: () => { ctxName = sw.value; renderTree(); rootBtn.click(); } }, el('option', { value: 'nautica' }, 'nautica.war'), el('option', { value: 'ROOT' }, 'ROOT.war'));
    renderTree();
    const box = el('div', { class: 'sim' }, el('div', { class: 'sim-h' }, 'Explorador · Dentro de un WAR'), el('div', { class: 'sim-b' },
      el('p', { style: 'margin-top:0;font-size:.92rem;color:var(--ink-2)' }, 'Pulsa cada archivo para ver qué es y si el navegador puede pedirlo. Tomcat está publicado en el puerto 8092.'),
      el('div', { class: 'row', style: 'margin-bottom:.8rem;font-size:.9rem' }, 'Nombre del paquete:', sw),
      el('div', { class: 'war' }, tree, info)));
    rootBtn.click();
    return box;
  }

  /* ---------- render de una lista de bloques ---------- */
  function profundiza(b, u, s, id) {
    const det = el('details', { class: 'profundiza' },
      el('summary', { html: '<span class="ico">🔍</span> ' + esc(b.titulo || '¿Quieres profundizar?') }),
      el('div', { class: 'profundiza-body' }, renderBlocks(b.bloques || [], u, s, id + ':pf'))
    );
    det.addEventListener('toggle', () => { if (det.open) mark('pf:' + id); });
    return det;
  }

  function renderBlocks(blocks, u, s, prefix) {
    const out = [];
    (blocks || []).forEach((b, i) => {
      const id = prefix + ':' + i;
      switch (b.t) {
        case 'md': out.push(mdEl(b.md)); break;
        case 'h': out.push(el('h2', { html: inl(b.txt) })); break;
        case 'h3': out.push(el('h3', { html: inl(b.txt) })); break;
        case 'idea': case 'cuidado': case 'ejemplo': case 'empresa': {
          const lbl = b.titulo || { idea: 'Idea clave', cuidado: 'Cuidado', ejemplo: 'Ejemplo', empresa: 'En la empresa' }[b.t];
          out.push(el('div', { class: 'call ' + b.t, html: '<span class="lbl">' + esc(lbl) + '</span>' + md(b.md) })); break;
        }
        case 'code': out.push(codeBlock(b)); break;
        case 'tabla': out.push(tabla(b)); break;
        case 'flujo': out.push(flujo(b)); break;
        case 'test': out.push(exTest(b, id)); break;
        case 'ordenar': out.push(exOrdenar(b, id)); break;
        case 'relacionar': out.push(exRelacionar(b, id)); break;
        case 'completar': out.push(exCompletar(b, id)); break;
        case 'abierta': out.push(exAbierta(b, id, u, s)); break;
        case 'practica': out.push(exPractica(b, id, u, s)); break;
        case 'sim-http': out.push(simHttp()); break;
        case 'war': out.push(warExplorer()); break;
        case 'ia': out.push(iaBox(b.md, b.prompt || P.explica(u, s, b.tema || s.titulo), 'Copiar prompt')); break;
        case 'profundiza': out.push(profundiza(b, u, s, id)); break;
        default: out.push(el('p', { style: 'color:var(--bad)' }, 'Bloque desconocido: ' + b.t));
      }
    });
    return out;
  }

  /* ---------- vistas ---------- */
  const app = () => $('#app');
  const unidadesAbiertas = () => CFG.unidades.filter((x) => x.estado !== 'bloqueada' && UNIDADES[x.id]);
  function setNav(active) {
    const nav = $('#topNav'); nav.innerHTML = '';
    nav.append(el('a', { href: '#/', class: active === 'inicio' ? 'on' : '' }, 'Inicio'));
    unidadesAbiertas().forEach((cu) => nav.append(el('a', { href: '#/' + cu.id, class: active === cu.id ? 'on' : '', title: cu.titulo }, 'UT' + cu.num)));
    nav.append(el('a', { href: '#/ia', class: active === 'ia' ? 'on' : '' }, 'Usar la IA'));
    if (CFG.modoPro) {
      const sw = el('div', { class: 'mode-switch', role: 'group', 'aria-label': 'Modo' },
        el('button', { class: S.modo === 'aprobar' ? 'on' : '', onclick: () => { S.modo = 'aprobar'; save(); route(); } }, 'Aprobar'),
        el('button', { class: S.modo === 'pro' ? 'on' : '', onclick: () => { S.modo = 'pro'; save(); route(); } }, 'Pro'));
      nav.append(sw);
    }
  }
  function render(view, active) { setNav(active); const a = app(); a.innerHTML = ''; a.append(view); window.scrollTo(0, 0); }

  function vistaInicio() {
    const actual = CFG.unidades.find((x) => x.estado === 'actual');
    const cards = CFG.unidades.map((cu) => {
      const u = UNIDADES[cu.id];
      const abierta = cu.estado !== 'bloqueada' && u;
      const pct = abierta ? progresoUnidad(u) : 0;
      const best = S.test[cu.id] ? S.test[cu.id].mejor : null;
      const badge = (cu.estado !== 'bloqueada' && !u) ? el('span', { class: 'badge' }, 'En preparación') : cu.estado === 'actual' ? el('span', { class: 'badge actual' }, 'Unidad actual') : cu.estado === 'repaso' ? el('span', { class: 'badge repaso' }, 'Repaso') : el('span', { class: 'badge' }, '🔒 Próximamente');
      const inner = [el('span', { class: 'num' }, 'UT' + cu.num + ' · ' + cu.ra), el('h3', null, cu.titulo), badge,
        abierta ? el('div', { class: 'bar', title: pct + '% estudiado' }, el('i', { style: 'width:' + pct + '%' })) : null,
        el('div', { class: 'meta' }, el('span', null, abierta ? pct + '% estudiado' : cu.sesiones + ' sesiones'), best != null ? el('span', null, 'Autoevaluación: ' + best.toFixed(1)) : null)];
      return abierta ? el('a', { class: 'ucard ' + cu.estado, href: '#/' + cu.id }, inner) : el('div', { class: 'ucard bloqueada', 'aria-disabled': 'true' }, inner);
    });
    const cuA = actual && UNIDADES[actual.id] ? actual : null;
    return el('div', null,
      el('section', { class: 'hero' },
        el('h1', null, 'Despliegue de Aplicaciones Web'),
        el('p', null, 'Apuntes interactivos para estudiar a tu ritmo. Cada tema tiene tres formas de trabajar: leer los apuntes resolviendo los ejercicios que van apareciendo, estudiar una sección con el tutor paso a paso, y comprobar si estás preparado con la autoevaluación tipo examen.'),
        el('p', null, 'Los ejercicios marcados «En tu portátil» se hacen de verdad, con Git Bash y Docker. Leer no basta: hay que ejecutar.'),
        cuA ? el('div', { class: 'cta' }, el('a', { class: 'btn primary', href: '#/' + cuA.id }, 'Continuar con la UT' + cuA.num), el('a', { class: 'btn', href: '#/' + cuA.id + '/test' }, 'Autoevaluación UT' + cuA.num)) : null),
      el('h2', { class: 'section-title' }, 'Unidades del curso'),
      el('div', { class: 'grid-units' }, cards),
      el('p', { style: 'margin-top:1.5rem;font-size:.85rem;color:var(--ink-3)' }, 'Tu progreso se guarda solo en este navegador. Si cambias de ordenador o borras los datos del navegador, empezarás de cero (las notas de verdad están en Classroom).'));
  }

  function listaSecciones(u, activa, cls) {
    return el('ol', { class: cls }, u.secciones.map((s, i) => {
      const e = estadoSeccion(u, s);
      return el('li', null, el('a', { href: '#/' + u.id + '/' + s.id, class: s.id === activa ? 'on' : '' }, el('span', { class: 'dot ' + e }, e === 'full' ? '✓' : ''), el('span', null, (i + 1) + '. ' + s.titulo)));
    }));
  }
  function lateral(u, cu, activa) {
    const best = S.test[u.id];
    const items = [el('div', { class: 'ut' }, 'UT' + cu.num + ' · ' + cu.ra), el('h2', null, cu.titulo), listaSecciones(u, activa), el('div', { class: 'sep' }),
      el('ol', null, el('li', null, el('a', { href: '#/' + u.id + '/test', class: activa === 'test' ? 'on' : '' }, el('span', { class: 'dot' + (best ? ' full' : '') }, best ? '✓' : ''), el('span', null, 'Autoevaluación' + (best ? ' · mejor: ' + best.mejor.toFixed(1) : '')))))];
    const side = el('aside', { class: 'side' }, items);
    const mob = el('details', { class: 'side-mobile' }, el('summary', null, 'UT' + cu.num + ' · Secciones y autoevaluación'), listaSecciones(u, activa),
      el('ol', null, el('li', null, el('a', { href: '#/' + u.id + '/test' }, el('span', { class: 'dot' + (best ? ' full' : '') }), el('span', null, 'Autoevaluación')))));
    return { side, mob };
  }

  function vistaSeccion(u, cu, s) {
    mark(u.id + ':' + s.id + ':visita');
    const idx = u.secciones.indexOf(s);
    const { side, mob } = lateral(u, cu, s.id);
    const prev = u.secciones[idx - 1], next = u.secciones[idx + 1];
    const leida = done(u.id + ':' + s.id + ':leida');
    const markBtn = el('button', { class: 'btn' + (leida ? '' : ' primary'), onclick: () => { mark(u.id + ':' + s.id + ':leida'); markBtn.textContent = 'Sección estudiada ✓'; markBtn.classList.remove('primary'); const d = side.querySelector('a.on .dot'); if (d) { d.className = 'dot full'; d.textContent = '✓'; } } }, leida ? 'Sección estudiada ✓' : 'Marcar sección como estudiada');
    const notes = el('article', { class: 'notes' },
      el('div', { class: 'crumbs' }, 'UT' + cu.num + ' · Sección ' + (idx + 1) + ' de ' + u.secciones.length),
      el('h1', null, s.titulo),
      s.objetivos ? el('div', { class: 'goals' }, el('strong', null, 'En esta sección'), el('ul', null, s.objetivos.map((o) => el('li', { html: inl(o) })))) : null,
      s.tutor ? el('div', { class: 'tutor-cta' }, el('p', { html: '<strong>¿Prefieres que te lo explique paso a paso?</strong> El tutor te hace unas preguntas para ver de dónde partes, te lo explica por partes comprobando que lo entiendes y terminas con un reto.' }), el('a', { class: 'btn primary', href: '#/' + u.id + '/' + s.id + '/tutor' }, 'Estudiar con el tutor')) : null,
      renderBlocks(s.bloques, u, s, u.id + ':' + s.id),
      el('div', { class: 'sec-end' },
        iaBox('¿Quieres que una IA te haga un repaso tipo examen de esta sección?', P.examina(u, s), 'Copiar prompt de repaso'),
        el('div', { class: 'row' }, markBtn, s.tutor ? el('a', { class: 'btn', href: '#/' + u.id + '/' + s.id + '/tutor' }, 'Repasarla con el tutor') : null),
        el('div', { class: 'pager' },
          prev ? el('a', { class: 'btn ghost', href: '#/' + u.id + '/' + prev.id }, '← ' + prev.titulo) : el('span'),
          next ? el('a', { class: 'btn ghost', href: '#/' + u.id + '/' + next.id }, next.titulo + ' →') : el('a', { class: 'btn primary', href: '#/' + u.id + '/test' }, 'Ir a la autoevaluación →'))));
    S.ultima = S.ultima || {}; S.ultima[u.id] = s.id; save();
    return el('div', null, mob, el('div', { class: 'unit' }, side, notes));
  }

  /* ---------- tutor guiado ---------- */
  function vistaTutor(u, cu, s) {
    const T = s.tutor;
    const chat = el('div', { class: 'chat', 'aria-live': 'polite' });
    const total = (T.pasos || []).length + 2;
    const barI = el('i', { style: 'width:0%' });
    const prog = el('div', { class: 'tprog' }, el('div', { class: 'bar' }, barI));
    let paso = 0;
    const avanza = () => { paso++; barI.style.width = Math.min(100, Math.round(100 * paso / total)) + '%'; };
    let alive = true;
    const view = el('div', { class: 'tutor' },
      el('div', { class: 'tutor-h' }, el('div', null, el('p', { class: 'crumbs' }, 'UT' + cu.num + ' · Tutor'), el('h1', null, s.titulo)), el('a', { class: 'btn small', href: '#/' + u.id + '/' + s.id }, '← Volver a los apuntes')),
      prog, chat);
    view._stop = () => { alive = false; };
    const scroll = (n) => { if (n && n.scrollIntoView) n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    const push = (n) => { if (!alive) throw new Error('cancelado'); chat.append(n); scroll(n); return n; };
    const say = async (text, extra) => {
      const typing = push(el('div', { class: 'msg typing' }, el('span', null, '●'), ' ', el('span', null, '●'), ' ', el('span', null, '●')));
      await sleep(Math.min(900, 250 + String(Array.isArray(text) ? text.join(' ') : (text || '')).length * 2));
      typing.remove();
      return push(el('div', { class: 'msg' }, el('span', { class: 'who' }, 'Tutor'), text ? mdEl(text) : null, extra || null));
    };
    const me = (text) => push(el('div', { class: 'msg me', html: md(text) }));
    const choose = (opciones) => new Promise((res) => {
      const bar = push(el('div', { class: 'actions' }, opciones.map((o, i) => el('button', { class: 'btn' + (i === 0 ? ' primary' : ''), onclick: () => { bar.remove(); res(i); } }, o))));
    });
    const mc = (q, retry) => new Promise((res) => {
      let first = true;
      const order = shuffle(q.o.map((txt, i) => ({ txt, i })));
      const wrap = el('div', { class: 'opts', style: 'margin-top:.6rem' });
      const fb = el('div');
      const btns = order.map((o, k) => el('button', {
        class: 'opt', onclick: (e) => {
          const ok = o.i === q.c;
          const fbt = (q.fb && q.fb[o.i]) || '';
          e.currentTarget.classList.add(ok ? 'ok' : 'bad');
          if (ok || !retry) {
            btns.forEach((b) => { b.disabled = true; });
            if (!ok) btns[order.findIndex((x) => x.i === q.c)].classList.add('ok');
            fb.className = 'fb ' + (ok ? 'ok' : 'bad');
            fb.innerHTML = md((ok ? '**¡Eso es!** ' : '**No es esa.** ') + fbt + (q.e ? '\n\n' + q.e : ''));
            scroll(fb);
            setTimeout(() => res(ok && first), 300);
          } else {
            first = false; e.currentTarget.disabled = true;
            fb.className = 'fb bad'; fb.innerHTML = md('**No es esa.** ' + (fbt || 'Vuelve a pensarlo: tienes otra oportunidad.'));
            scroll(fb);
          }
        }
      }, el('span', { class: 'k' }, LETRAS[k] + ')'), el('span', { html: inl(o.txt) })));
      wrap.append(...btns);
      say(q.p, [wrap, fb]).catch(() => {});
    });

    async function flujoTutor() {
      try {
        await say(T.intro || ('Hola. Vamos a trabajar **' + s.titulo + '**. Antes de explicarte nada, ' + (T.diagnostico.length) + ' preguntas rápidas para ver de dónde partes. No cuentan para nada: responde lo que creas, sin mirar los apuntes.'));
        let aciertos = 0;
        for (const q of T.diagnostico) { if (await mc(q, false)) aciertos++; }
        avanza();
        const rapido = aciertos === T.diagnostico.length;
        if (rapido) {
          await say('Has acertado todas: ya tienes una buena base. Iré más rápido y me centraré en lo que suele caer en el examen y en los errores típicos. ¿Te parece?');
          const r = await choose(['Sí, ve rápido', 'Prefiero el recorrido completo']);
          me(r === 0 ? 'Sí, ve rápido' : 'Prefiero el recorrido completo');
          if (r === 1) { await recorrido(false); } else { await recorrido(true); }
        } else {
          await say(aciertos === 0 ? 'Ninguna acertada, pero tranquilo: para eso estamos. Empezamos desde el principio y vamos comprobando cada paso.' : 'Has acertado ' + aciertos + ' de ' + T.diagnostico.length + '. Haremos el recorrido completo, explicando con calma lo que todavía no tienes claro.');
          await recorrido(false);
        }
        // reto
        avanza();
        if (T.reto) await reto(T.reto);
        mark(u.id + ':' + s.id + ':tutor');
        barI.style.width = '100%';
        const next = u.secciones[u.secciones.indexOf(s) + 1];
        await say('**Sección completada.** Para fijarlo: ' + (T.cierre || 'repasa los ejercicios de los apuntes de esta sección y, cuando termines la unidad, haz la autoevaluación.'),
          el('div', { class: 'row', style: 'margin-top:.7rem' },
            el('a', { class: 'btn', href: '#/' + u.id + '/' + s.id }, 'Volver a los apuntes'),
            next ? el('a', { class: 'btn primary', href: '#/' + u.id + '/' + next.id + '/tutor' }, 'Siguiente: ' + next.titulo) : el('a', { class: 'btn primary', href: '#/' + u.id + '/test' }, 'Hacer la autoevaluación')));
      } catch (e) { if (e.message !== 'cancelado') { console.error(e); } }
    }
    async function recorrido(rapido) {
      for (const p of T.pasos) {
        if (rapido && p.base) { avanza(); continue; }
        if (p.t === 'explica') {
          const extra = p.bloques ? renderBlocks(p.bloques, u, s, u.id + ':' + s.id + ':tutorb') : null;
          await say(p.md, extra);
          const r = await choose(['Entendido, sigue', 'No lo he pillado']);
          me(r === 0 ? 'Entendido, sigue' : 'No lo he pillado');
          if (r === 1) {
            if (p.otra) await say(p.otra);
            await say('Si todavía no lo ves claro, pídeselo a tu IA con este prompt, o pregúntamelo en clase:', iaBox('Explicación alternativa con otra analogía y una pregunta de comprobación.', P.explica(u, s, p.tema || s.titulo), 'Copiar prompt'));
            const r2 = await choose(['Ahora sí, sigue']); me(['Ahora sí, sigue'][r2]);
          }
        } else if (p.t === 'test') {
          await mc(p, true);
        } else if (p.t === 'abierta') {
          await new Promise((res, rej) => { say(p.intro || null, exAbierta(p, null, u, s, { onDone: res })).catch(rej); });
          const r = await choose(['Sigo']); me(['Sigo'][r]);
        } else if (p.t === 'practica') {
          if (p.md) await say(p.md);
          await say(null, exPractica(p, u.id + ':' + s.id + ':tp:' + T.pasos.indexOf(p), u, s));
          const r = await choose(['Hecho, sigo', 'La haré luego, sigo']); me(r === 0 ? 'Hecho, sigo' : 'La haré luego, sigo');
        }
        avanza();
      }
    }
    async function reto(R) {
      const box = el('div', null,
        el('div', { class: 'call ejemplo', html: '<span class="lbl">Reto final · ' + esc(R.titulo || '') + '</span>' + md(R.md) }),
        R.criterios ? el('div', null, el('p', { style: 'margin:.6rem 0 .2rem;font-weight:600' }, 'Lo has superado si:'), el('ul', { class: 'checks' }, R.criterios.map((c) => el('li', null, el('input', { type: 'checkbox' }), el('span', { html: inl(c) }))))) : null,
        R.pista ? el('details', { class: 'reveal' }, el('summary', null, 'Necesito una pista'), mdEl(R.pista)) : null,
        R.solucion ? el('details', { class: 'reveal' }, el('summary', null, 'Ver una solución (cuando lo hayas intentado)'), mdEl(R.solucion)) : null);
      await say('Último paso: un reto para comprobar que sabes aplicarlo, no solo reconocerlo.', box);
      const r = await choose(['Reto terminado', 'Lo dejo para luego']);
      me(r === 0 ? 'Reto terminado' : 'Lo dejo para luego');
    }
    flujoTutor();
    return view;
  }

  /* ---------- autoevaluación ---------- */
  /* autoevaluación en una sola pantalla: todas las preguntas a la vez, corrección al terminar */
  function vistaTestUnaPagina(u, cu) {
    const pool = u.cuestionario || [];
    const N = pool.length;
    const { side, mob } = lateral(u, cu, 'test');
    const wrap = el('div', { class: 'quiz', style: 'max-width:none' });
    const hist = S.test[u.id];
    const intro = () => {
      wrap.innerHTML = '';
      wrap.append(el('div', { class: 'card' },
        el('h1', null, 'Autoevaluación · UT' + cu.num),
        el('p', null, N + ' preguntas, todas en la misma pantalla y en el orden de los apuntes. Contesta las que quieras y, al terminar, pulsa «Corregir». Se puntúa como en el examen: acierto +1, fallo −1/3, en blanco 0. Si no sabes una, mejor dejarla en blanco que adivinar.'),
        el('p', null, 'Al corregir verás cuáles has acertado y, en las que fallas o dejas en blanco, la respuesta correcta con su explicación y la sección que debes repasar. Cada intento baraja las opciones.'),
        hist ? el('p', { style: 'color:var(--ink-2)' }, 'Tu mejor nota: ', el('strong', null, hist.mejor.toFixed(2)), ' · Última: ' + hist.ultima.toFixed(2) + ' · Intentos: ' + hist.intentos) : null,
        el('button', { class: 'btn primary', onclick: start, disabled: N === 0 }, N ? 'Empezar' : 'Todavía no hay preguntas')));
    };
    function start() {
      const orden = u.secciones.map((x) => x.id);
      const rank = (q) => { const i = orden.indexOf(q.s); return i < 0 ? orden.length : i; };
      const qs = [];
      orden.concat([undefined]).forEach((sid, r) => {
        shuffle(pool.filter((q) => rank(q) === r)).forEach((q) => qs.push({ q, ord: shuffle(q.o.map((t, i) => ({ t, i }))), ans: null }));
      });
      const count = el('span', null);
      const bar = el('i', { style: 'width:0%' });
      const upd = () => { const n = qs.filter((x) => x.ans != null).length; count.textContent = n + ' de ' + N + ' respondidas'; bar.style.width = Math.round(100 * n / N) + '%'; };
      const blocks = qs.map((it, n) => {
        const btns = it.ord.map((o, j) => {
          const b = el('button', { class: 'opt', onclick: () => {
            it.ans = it.ans === j ? null : j;
            btns.forEach((x, y) => { const on = it.ans === y; x.style.borderColor = on ? 'var(--teal)' : ''; x.style.background = on ? 'var(--teal-soft)' : ''; });
            upd();
          } }, el('span', { class: 'k' }, LETRAS[j] + ')'), el('span', { html: inl(o.t) }));
          return b;
        });
        return el('div', { class: 'card', style: 'padding:1.1rem 1.4rem' },
          el('p', { class: 'q', style: 'font-weight:600;margin:0 0 .6rem', html: (n + 1) + '. ' + inl(it.q.p) }),
          el('div', { class: 'opts' }, btns));
      });
      wrap.innerHTML = '';
      wrap.append(
        el('div', { class: 'tprog', style: 'top:54px;padding:.5rem 0' }, el('div', { class: 'row', style: 'justify-content:space-between;font-size:.85rem;color:var(--ink-3)' }, el('span', null, 'Autoevaluación · UT' + cu.num), count), el('div', { class: 'bar', style: 'margin:.4rem 0 0' }, bar)),
        el('p', { style: 'font-size:.85rem;color:var(--ink-3);margin:0 0 .8rem' }, 'Pulsa otra vez una opción marcada para dejarla en blanco.'),
        ...blocks,
        el('div', { class: 'card' }, el('button', { class: 'btn primary', onclick: (e) => { const b = e.currentTarget; const bl = qs.filter((x) => x.ans == null).length; if (bl && !b._sure) { b._sure = true; b.textContent = 'Hay ' + bl + ' en blanco. Pulsa otra vez para corregir'; return; } finish(qs); } }, 'Corregir')));
      upd();
      window.scrollTo(0, 0);
    }
    function finish(qs) {
      let ok = 0, bad = 0, blank = 0;
      qs.forEach((x) => { if (x.ans == null) blank++; else if (x.ord[x.ans].i === x.q.c) ok++; else bad++; });
      const nota = Math.max(0, (ok - bad / 3) / qs.length * 10);
      const h = S.test[u.id] || { mejor: 0, intentos: 0 };
      h.intentos++; h.ultima = nota; h.mejor = Math.max(h.mejor || 0, nota); S.test[u.id] = h; save();
      const secName = (id) => { const s = u.secciones.find((x) => x.id === id); return s ? s.titulo : null; };
      const fallos = {};
      qs.forEach((x) => { if (x.ans == null || x.ord[x.ans].i !== x.q.c) if (x.q.s) fallos[x.q.s] = (fallos[x.q.s] || 0) + 1; });
      const repasar = Object.entries(fallos).sort((a, b) => b[1] - a[1]);
      let soloFallos = false;
      const ul = el('ul', { class: 'review' }, qs.map((x, n) => {
        const right = x.ans != null && x.ord[x.ans].i === x.q.c;
        const tag = x.ans == null ? ['blank', 'En blanco'] : right ? ['ok', 'Acierto'] : ['bad', 'Fallo'];
        const li = el('li', { 'data-ok': right ? '1' : '0' }, el('span', { class: 'tag ' + tag[0] }, (n + 1) + ' · ' + tag[1]), el('p', { style: 'font-weight:600;margin:.2rem 0', html: inl(x.q.p) }),
          x.ans != null && !right ? el('p', { style: 'margin:.2rem 0;color:var(--bad)', html: 'Tu respuesta: ' + inl(x.ord[x.ans].t) }) : null,
          right ? el('p', { style: 'margin:.2rem 0;color:var(--ok)', html: inl(x.q.o[x.q.c]) }) : el('p', { style: 'margin:.2rem 0;color:var(--ok)', html: 'Correcta: ' + inl(x.q.o[x.q.c]) }),
          !right && x.q.e ? el('p', { style: 'margin:.2rem 0;color:var(--ink-2);font-size:.93rem', html: inl(x.q.e) }) : null);
        return li;
      }));
      const filtro = el('button', { class: 'btn small', onclick: (e) => { soloFallos = !soloFallos; e.currentTarget.textContent = soloFallos ? 'Mostrar todas' : 'Mostrar solo fallos y en blanco'; ul.querySelectorAll('li').forEach((li) => { li.style.display = soloFallos && li.dataset.ok === '1' ? 'none' : ''; }); } }, 'Mostrar solo fallos y en blanco');
      wrap.innerHTML = '';
      wrap.append(el('div', { class: 'card' },
        el('h1', null, 'Resultado'),
        el('div', { class: 'score' }, nota.toFixed(2)),
        el('div', { class: 'stats' }, el('span', null, '✓ ' + ok + ' aciertos'), el('span', null, '✗ ' + bad + ' fallos'), el('span', null, '○ ' + blank + ' en blanco')),
        el('p', null, nota >= 8 ? 'Muy bien: estás preparado. Repasa los fallos para no regalar puntos.' : nota >= 5 ? 'Aprobado, pero con margen de mejora. Repasa las secciones que te indicamos y vuelve a intentarlo.' : 'Todavía no. Estudia las secciones que te indicamos (mejor con el tutor) y vuelve a intentarlo.'),
        repasar.length ? el('div', null, el('p', { style: 'font-weight:600;margin-bottom:.3rem' }, 'Qué repasar primero:'), el('ul', null, repasar.map(([id, n]) => el('li', null, el('a', { href: '#/' + u.id + '/' + id }, secName(id) || id), ' (' + n + ' ' + (n === 1 ? 'fallo' : 'fallos') + ')')))) : null,
        el('div', { class: 'row', style: 'margin-top:1rem' }, el('button', { class: 'btn primary', onclick: start }, 'Otro intento'), el('button', { class: 'btn', onclick: intro }, 'Salir'))),
      el('div', { class: 'card' }, el('div', { class: 'row', style: 'justify-content:space-between;align-items:center' }, el('h2', { style: 'margin:0;font-size:1.15rem' }, 'Corrección pregunta a pregunta'), filtro), el('div', { style: 'margin-top:.6rem' }, ul)));
      window.scrollTo(0, 0);
    }
    intro();
    return el('div', null, mob, el('div', { class: 'unit' }, side, wrap));
  }

  function vistaTest(u, cu) {
    if (u.testUnaPagina) return vistaTestUnaPagina(u, cu);
    const pool = u.cuestionario || [];
    const N = Math.min(20, pool.length);
    const { side, mob } = lateral(u, cu, 'test');
    const wrap = el('div', { class: 'quiz', style: 'max-width:none' });
    const hist = S.test[u.id];
    const intro = () => {
      wrap.innerHTML = '';
      wrap.append(el('div', { class: 'card' },
        el('h1', null, 'Autoevaluación · UT' + cu.num),
        el('p', null, N + ' preguntas al azar de un banco de ' + pool.length + '. Se puntúa como en el examen: acierto +1, fallo −1/3, en blanco 0. Si no sabes una, mejor dejarla en blanco que adivinar.'),
        el('p', null, 'Cada intento saca preguntas distintas y en otro orden. Al terminar verás qué has fallado, por qué, y qué sección repasar.'),
        hist ? el('p', { style: 'color:var(--ink-2)' }, 'Tu mejor nota: ', el('strong', null, hist.mejor.toFixed(2)), ' · Última: ' + hist.ultima.toFixed(2) + ' · Intentos: ' + hist.intentos) : null,
        el('button', { class: 'btn primary', onclick: start, disabled: N === 0 }, N ? 'Empezar' : 'Todavía no hay preguntas')));
    };
    function start() {
      const qs = shuffle(pool).slice(0, N).map((q) => { const ord = shuffle(q.o.map((t, i) => ({ t, i }))); return { q, ord, ans: null }; });
      let k = 0;
      const draw = () => {
        const it = qs[k];
        wrap.innerHTML = '';
        const opts = it.ord.map((o, j) => el('button', { class: 'opt' + (it.ans === j ? ' ok' : ''), style: it.ans === j ? 'border-color:var(--teal);background:var(--teal-soft)' : '', onclick: () => { it.ans = it.ans === j ? null : j; draw(); } }, el('span', { class: 'k' }, LETRAS[j] + ')'), el('span', { html: inl(o.t) })));
        const answered = qs.filter((x) => x.ans != null).length;
        wrap.append(el('div', { class: 'card' },
          el('div', { class: 'row', style: 'justify-content:space-between;font-size:.85rem;color:var(--ink-3)' }, el('span', null, 'Pregunta ' + (k + 1) + ' de ' + N), el('span', null, answered + ' respondidas')),
          el('div', { class: 'bar', style: 'margin:.5rem 0 1rem' }, el('i', { style: 'width:' + Math.round(100 * (k + 1) / N) + '%' })),
          el('p', { class: 'q', style: 'font-weight:600;font-size:1.05rem', html: inl(it.q.p) }),
          el('div', { class: 'opts' }, opts),
          el('p', { style: 'font-size:.82rem;color:var(--ink-3);margin:.6rem 0 0' }, 'Pulsa otra vez una opción marcada para dejarla en blanco.'),
          el('div', { class: 'qnav' },
            el('button', { class: 'btn', disabled: k === 0, onclick: () => { k--; draw(); } }, '← Anterior'),
            k < N - 1 ? el('button', { class: 'btn primary', onclick: () => { k++; draw(); } }, 'Siguiente →') : el('button', { class: 'btn primary', onclick: (e) => { const b = e.currentTarget; if (answered < N && !b._sure) { b._sure = true; b.textContent = 'Hay ' + (N - answered) + ' en blanco. Pulsa otra vez para corregir'; return; } finish(qs); } }, 'Terminar y corregir'))));
      };
      draw();
    }
    function finish(qs) {
      let ok = 0, bad = 0, blank = 0;
      qs.forEach((x) => { if (x.ans == null) blank++; else if (x.ord[x.ans].i === x.q.c) ok++; else bad++; });
      const nota = Math.max(0, (ok - bad / 3) / qs.length * 10);
      const h = S.test[u.id] || { mejor: 0, intentos: 0 };
      h.intentos++; h.ultima = nota; h.mejor = Math.max(h.mejor || 0, nota); S.test[u.id] = h; save();
      const secName = (id) => { const s = u.secciones.find((x) => x.id === id); return s ? s.titulo : null; };
      const fallos = {};
      qs.forEach((x) => { if (x.ans == null || x.ord[x.ans].i !== x.q.c) if (x.q.s) fallos[x.q.s] = (fallos[x.q.s] || 0) + 1; });
      const repasar = Object.entries(fallos).sort((a, b) => b[1] - a[1]);
      wrap.innerHTML = '';
      wrap.append(el('div', { class: 'card' },
        el('h1', null, 'Resultado'),
        el('div', { class: 'score' }, nota.toFixed(2)),
        el('div', { class: 'stats' }, el('span', null, '✓ ' + ok + ' aciertos'), el('span', null, '✗ ' + bad + ' fallos'), el('span', null, '○ ' + blank + ' en blanco')),
        el('p', null, nota >= 8 ? 'Muy bien: estás preparado. Repasa los fallos para no regalar puntos.' : nota >= 5 ? 'Aprobado, pero con margen de mejora. Repasa las secciones que te indicamos y vuelve a intentarlo.' : 'Todavía no. Estudia las secciones que te indicamos (mejor con el tutor) y vuelve a intentarlo: cada intento trae preguntas distintas.'),
        repasar.length ? el('div', null, el('p', { style: 'font-weight:600;margin-bottom:.3rem' }, 'Qué repasar primero:'), el('ul', null, repasar.map(([id, n]) => el('li', null, el('a', { href: '#/' + u.id + '/' + id }, secName(id) || id), ' (' + n + ' ' + (n === 1 ? 'fallo' : 'fallos') + ')')))) : null,
        el('div', { class: 'row', style: 'margin-top:1rem' }, el('button', { class: 'btn primary', onclick: start }, 'Otro intento'), el('button', { class: 'btn', onclick: intro }, 'Salir'))),
      el('div', { class: 'card' }, el('h2', { style: 'margin-top:0;font-size:1.15rem' }, 'Repaso pregunta a pregunta'),
        el('ul', { class: 'review' }, qs.map((x, n) => {
          const right = x.ans != null && x.ord[x.ans].i === x.q.c;
          const tag = x.ans == null ? ['blank', 'En blanco'] : right ? ['ok', 'Acierto'] : ['bad', 'Fallo'];
          return el('li', null, el('span', { class: 'tag ' + tag[0] }, (n + 1) + ' · ' + tag[1]), el('p', { style: 'font-weight:600;margin:.2rem 0', html: inl(x.q.p) }),
            x.ans != null && !right ? el('p', { style: 'margin:.2rem 0;color:var(--bad)', html: 'Tu respuesta: ' + inl(x.ord[x.ans].t) }) : null,
            el('p', { style: 'margin:.2rem 0;color:var(--ok)', html: 'Correcta: ' + inl(x.q.o[x.q.c]) }),
            x.q.e ? el('p', { style: 'margin:.2rem 0;color:var(--ink-2);font-size:.93rem', html: inl(x.q.e) }) : null);
        }))));
      window.scrollTo(0, 0);
    }
    intro();
    return el('div', null, mob, el('div', { class: 'unit' }, side, wrap));
  }

  /* ---------- usar la IA ---------- */
  function vistaIA() {
    const plantillas = [
      ['Entender un concepto', 'Cuando los apuntes no te bastan. Pide analogía + ejemplo + pregunta de comprobación.', 'Soy alumno de 2º de DAW (módulo Despliegue de aplicaciones web). Explícame qué es [CONCEPTO] con:\n1. Una analogía cotidiana (máximo 4 frases).\n2. Un ejemplo técnico real.\n3. Una pregunta para comprobar que lo he entendido. Espera mi respuesta y corrígeme.\nMáximo 250 palabras. Si algo depende de la versión del software, dímelo.'],
      ['Entender un error', 'Pega el error (sin contraseñas) y pide que te enseñe a diagnosticar, no la solución.', 'Estoy en Windows con Git Bash y Docker Desktop. Al ejecutar:\n[COMANDO]\nme sale:\n"""\n[ERROR, SIN CONTRASEÑAS NI TOKENS]\n"""\nNo me des la solución directamente. Explícame qué significa el error y qué 2-3 comprobaciones haría un técnico, en orden y con el comando de cada una. Después te digo los resultados.'],
      ['Entender un comando o un archivo de configuración', 'Para no copiar cosas que no entiendes.', 'Explícame línea a línea qué hace esto y qué pasaría si quito cada línea:\n"""\n[PEGA EL COMANDO, Dockerfile, docker-compose.yml o bloque de configuración, SIN CONTRASEÑAS]\n"""\nAl final, dime qué riesgos de seguridad o malas prácticas ves.'],
      ['Que te examine', 'La forma más eficaz de estudiar: que te pregunten.', 'Hazme un examen oral de [TEMA] para 2º de DAW: 8 preguntas de una en una, mezclando tipo test y preguntas de razonar. Espera mi respuesta antes de seguir. Si fallo, dame una pista y déjame intentarlo otra vez. Al final, dime qué debo repasar.'],
      ['Revisar tu explicación', 'Para las preguntas de comprensión de las prácticas.', 'He escrito esta explicación para una práctica de Despliegue (2º DAW). Corrígela como un profesor exigente pero sin reescribírmela: dime qué es incorrecto, qué falta y qué sobra, con pistas.\nPregunta: [PREGUNTA]\nMi respuesta: """[TU RESPUESTA]"""'],
      ['Preparar la defensa de una práctica', 'Simula al profesor preguntándote por tu práctica.', 'Actúa como un tribunal técnico. He hecho esta práctica: [RESUMEN DE LO QUE HAS HECHO]. Hazme 5 preguntas difíciles, de una en una, sobre por qué he hecho cada cosa y qué pasaría si algo fallara. Valora cada respuesta del 0 al 10 y dime cómo mejorarla.']
    ];
    return el('div', { class: 'quiz', style: 'max-width:860px' },
      el('div', { class: 'card' },
        el('h1', null, 'Usar la IA para estudiar (bien)'),
        el('p', null, 'La IA es una herramienta de trabajo que vas a usar en la empresa. Bien usada, es un profesor particular disponible a cualquier hora; mal usada, te hace creer que sabes algo que no sabes, y en el examen no la tienes.'),
        el('div', { class: 'light' },
          el('div', { class: 'g' }, el('h3', null, '🟢 Permitido'), el('ul', null, el('li', null, 'Consultar comandos y entender errores.'), el('li', null, 'Que te explique un concepto de otra forma.'), el('li', null, 'Que te examine o te corrija una explicación.'))),
          el('div', { class: 'a' }, el('h3', null, '🟡 Obligatorio'), el('ul', null, el('li', null, 'Declarar en la entrega que la has usado y para qué.'), el('li', null, 'Entender y comprobar todo lo que entregas.'), el('li', null, 'Probar los comandos antes de darlos por buenos.'))),
          el('div', { class: 'r' }, el('h3', null, '🔴 Prohibido'), el('ul', null, el('li', null, 'Usarla en las pruebas escritas.'), el('li', null, 'Pegar contraseñas, claves privadas, tokens o certificados.'), el('li', null, 'Entregar como tuyo algo que no sabes explicar.'))))),
      el('div', { class: 'card' },
        el('h2', { style: 'margin-top:0;font-size:1.2rem' }, 'Cómo pedirle las cosas para que la respuesta sea fiable'),
        el('ol', null,
          el('li', { html: '<strong>Contexto:</strong> quién eres, qué estás haciendo y con qué (Windows, Git Bash, Docker, versión).' }),
          el('li', { html: '<strong>Objetivo concreto:</strong> «explícame», «corrígeme», «examíname»… no «hazme la práctica».' }),
          el('li', { html: '<strong>Restricciones:</strong> longitud, nivel, «no me des la solución, guíame».' }),
          el('li', { html: '<strong>Formato:</strong> por pasos, en tabla, de una pregunta en una pregunta.' }),
          el('li', { html: '<strong>Verifica:</strong> la IA se equivoca con seguridad. Contrasta con los apuntes o la documentación oficial y prueba los comandos.' })),
        el('div', { class: 'call cuidado', html: '<span class="lbl">Antes de pegar nada</span>' + md('Revisa que no haya contraseñas (`MYSQL_ROOT_PASSWORD`, `.env`), claves (`id_ed25519`, `.key`, `.pem`), tokens de GitHub o Docker Hub, ni datos personales. Sustitúyelos por `XXXX`.') })),
      el('div', { class: 'card' },
        el('h2', { style: 'margin-top:0;font-size:1.2rem' }, 'Plantillas que funcionan'),
        el('p', { style: 'color:var(--ink-2)' }, 'Cambia lo que está entre corchetes. Dentro de cada sección de los apuntes encontrarás además prompts ya preparados con el contexto de esa sección.'),
        el('div', { class: 'plib' }, plantillas.map((p) => el('div', { class: 'pcard' }, el('h3', null, p[0]), el('p', null, p[1]), el('div', { class: 'ia-prompt' }, p[2]), el('button', { class: 'btn small', onclick: (e) => copiar(p[2], e.currentTarget) }, 'Copiar'))))));
  }

  function vistaBloqueada(cu) {
    return el('div', { class: 'quiz' }, el('div', { class: 'card' }, el('h1', null, 'UT' + cu.num + ' · ' + cu.titulo), el('p', null, 'Esta unidad todavía no está abierta. Se abrirá cuando lleguemos a ella en clase.'), el('a', { class: 'btn primary', href: '#/' }, 'Volver al inicio')));
  }

  /* ---------- router ---------- */
  let currentView = null;
  function route() {
    if (currentView && currentView._stop) currentView._stop();
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    let v, active = 'inicio';
    if (!parts.length) v = vistaInicio();
    else if (parts[0] === 'ia') { v = vistaIA(); active = 'ia'; }
    else {
      const cu = CFG.unidades.find((x) => x.id === parts[0]);
      const u = UNIDADES[parts[0]];
      if (!cu) v = vistaInicio();
      else if (cu.estado === 'bloqueada' || !u) v = vistaBloqueada(cu);
      else {
        active = cu.id;
        if (parts[1] === 'test') v = vistaTest(u, cu);
        else {
          const sid = parts[1] || (S.ultima && S.ultima[u.id]) || u.secciones[0].id;
          const s = u.secciones.find((x) => x.id === sid) || u.secciones[0];
          v = parts[2] === 'tutor' && s.tutor ? vistaTutor(u, cu, s) : vistaSeccion(u, cu, s);
        }
      }
    }
    currentView = v;
    render(v, active);
  }

  /* ---------- arranque: carga el contenido de las unidades abiertas ---------- */
  function cargar() {
    const abiertas = CFG.unidades.filter((x) => x.estado !== 'bloqueada');
    let pendientes = abiertas.length;
    const fin = () => { if (--pendientes <= 0) { window.addEventListener('hashchange', route); route(); } };
    if (!pendientes) { pendientes = 1; fin(); return; }
    abiertas.forEach((cu) => {
      const sc = document.createElement('script');
      sc.src = 'contenido/' + cu.id + '.js';
      sc.onload = fin; sc.onerror = () => { console.warn('No se encontró contenido/' + cu.id + '.js'); fin(); };
      document.body.append(sc);
    });
    const f = $('#foot');
    if (f) f.textContent = 'Despliegue de Aplicaciones Web · 2º DAW · ' + (CFG.centro || '') + ' · Curso ' + (CFG.curso || '');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cargar); else cargar();
})();
