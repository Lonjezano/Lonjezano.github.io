// Working demonstrations, the opening sequence and the email composer. No libraries.
(() => {
  const RM = matchMedia('(prefers-reduced-motion:reduce)');
  const E = 'cubic-bezier(.16,1,.3,1)';
  const $ = (s, r) => r.querySelector(s),
    $$ = (s, r) => [...r.querySelectorAll(s)];
  const an = (el, k, o) => {
    const a = el.animate(
      k,
      Object.assign(
        { duration: RM.matches ? 1 : 500, easing: E, fill: 'none' },
        o,
        RM.matches ? { duration: 1, delay: 0 } : {},
      ),
    );
    return a.finished.catch(() => {});
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, RM.matches ? 0 : ms));
  const seen = (el, f) => {
    if (RM.matches || !('IntersectionObserver' in window)) return;
    const o = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          o.disconnect();
          f();
        }
      },
      { threshold: 0.6 },
    );
    o.observe(el);
  };
  /* queue */
  $$('[data-demo=queue]', document).forEach((d) => {
    const ul = $('ul', d),
      html = ul.innerHTML,
      ct = $('.ct', d),
      dn = $('.dn', d);
    const n = () => {
      const c = $$('li:not(.go)', ul).length;
      ct.textContent = c === 1 ? '1 request' : c + ' requests';
    };
    async function go(li) {
      if (li.classList.contains('go')) return;
      const b = $('.bt', li);
      if (li.dataset.block) {
        delete li.dataset.block;
        const y = $('.why', li);
        y.textContent = 'Quotation attached';
        y.style.color = 'inherit';
        b.textContent = 'Approve';
        an(b, [{ transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 260 });
        return;
      }
      const had = document.activeElement === b;
      li.classList.add('go');
      n();
      const w = $('.fl i', li).clientWidth - 15;
      await an($('.fl u', li), [{ transform: 'translateX(0)' }, { transform: 'translateX(' + w + 'px)' }], {
        duration: 750,
        delay: 160,
        easing: 'cubic-bezier(.6,0,.2,1)',
        fill: 'forwards',
      });
      await wait(180);
      const rest = $$('li', ul),
        y0 = rest.map((x) => x.getBoundingClientRect().top);
      await an(li, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
      const nx = li.nextElementSibling || li.previousElementSibling;
      const h = ul.offsetHeight;
      li.remove();
      rest.forEach((x, i) => {
        if (x !== li && x.isConnected) {
          const dy = y0[i] - x.getBoundingClientRect().top;
          if (dy)
            an(x, [{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 420 });
        }
      });
      if (!ul.children.length) {
        dn.hidden = false;
        an(dn, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
        if (had) $('.rs', dn).focus();
      } else if (had && nx) {
        const t = $('.bt', nx);
        t && t.focus();
      }
    }
    ul.addEventListener('click', (e) => {
      const b = e.target.closest('.bt');
      if (b) go(b.closest('li'));
    });
    $('.rs', d).onclick = () => {
      ul.innerHTML = html;
      dn.hidden = true;
      n();
      $('.bt', ul).focus();
    };
    document.fonts.ready.then(() => {
      if ($$('li', ul).length > 3) d.style.minHeight = d.offsetHeight + 'px';
    });
    let W = innerWidth;
    addEventListener('resize', () => {
      if (innerWidth !== W) {
        W = innerWidth;
        d.style.minHeight = '';
      }
    });
  });
  /* conflict */
  $$('[data-demo=conflict]', document).forEach((d) => {
    const nd = $$('.nd', d),
      to = $('.to', d),
      lg = $('.lg', d);
    let run = 0;
    const L = [
      [
        ['Manager', 'Approved'],
        ['Director', 'Approved'],
        ['Board', 'Approved and kept as version 1'],
      ],
      [
        ['Manager', 'Passed on. The manager worked on it', 1],
        ['Director', 'Approved'],
        ['Board', 'Approved and kept as version 1'],
      ],
      [
        ['Manager', 'Approved'],
        ['Director', 'A stand-in decides. The director worked on it', 1],
        ['Board', 'Approved and kept as version 1'],
      ],
    ];
    async function play(v) {
      const me = ++run;
      $$('.sg button', d).forEach((b, i) => b.setAttribute('aria-pressed', i === v));
      nd.forEach((x) => (x.className = 'nd'));
      lg.innerHTML = '';
      to.getAnimations().forEach((a) => a.cancel());
      const st = nd[1].offsetLeft - nd[0].offsetLeft;
      let x = 0;
      for (let i = 0; i < 3; i++) {
        const s = L[v][i],
          hop = v === 1 && i === 0;
        await an(
          to,
          hop
            ? [
                { transform: 'translate(' + x + 'px,0)' },
                { transform: 'translate(' + (x + st * 0.8) + 'px,-34px)', offset: 0.5 },
                { transform: 'translate(' + (x + st) + 'px,-34px)' },
              ]
            : [
                { transform: 'translate(' + x + 'px,' + (v === 1 && i === 1 ? '-34px' : '0') + ')' },
                { transform: 'translate(' + (x + st) + 'px,0)' },
              ],
          { duration: hop ? 520 : 560, fill: 'forwards', easing: 'cubic-bezier(.5,0,.2,1)' },
        );
        if (me !== run) return;
        x += st;
        nd[i + 1].classList.add(hop ? 'sk' : 'ok');
        const li = document.createElement('li');
        if (s[2]) li.className = 'pass';
        const b = document.createElement('b');
        b.textContent = s[0];
        li.append(b, ' ' + s[1]);
        lg.append(li);
        an(
          li,
          [
            { opacity: 0, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 280 },
        );
        await wait(260);
        if (me !== run) return;
      }
    }
    $$('.sg button', d).forEach((b, i) => (b.onclick = () => play(i)));
    seen(d, () => run || play(1));
  });
  /* sign in */
  $$('[data-demo=signin]', document).forEach((d) => {
    let inn = false,
      busy = false;
    const ms = $('.ms', d),
      ct = $('.ct', d),
      out = $('.rs', d),
      bs = $$('.ap button', d);
    bs.forEach(
      (b) =>
        (b.onclick = async () => {
          if (busy) return;
          busy = true;
          const nm = $('b', b).textContent,
            s = $('.stt', b),
            br = $('.br', b);
          if (!inn) {
            s.textContent = 'Signing in';
            ms.textContent = 'First visit: you prove who you are, once.';
            await an(br, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
              duration: 1100,
              easing: 'cubic-bezier(.4,0,.2,1)',
            });
            inn = true;
            ct.textContent = 'Signed in';
            out.hidden = false;
            if (b.dataset.ok === '1') ms.textContent = 'Signed in. Now open another one.';
          } else if (b.dataset.ok === '1') {
            await an(br, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 220 });
            ms.textContent = nm + ' opened without asking again.';
          }
          if (b.dataset.ok === '1') {
            b.className = 'in';
            s.textContent = 'Open now';
          } else {
            b.className = 'no';
            s.textContent = 'No access';
            ms.textContent = 'You are signed in, but ' + nm + ' is not one of your applications.';
            an(
              b,
              [{ transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }],
              { duration: 240 },
            );
          }
          busy = false;
        }),
    );
    out.onclick = () => {
      inn = false;
      bs.forEach((b) => {
        b.className = '';
        $('.stt', b).textContent = 'Open';
      });
      ct.textContent = 'Signed out';
      ms.textContent = 'Signed out of every application at once.';
      out.hidden = true;
      bs[0].focus();
    };
  });
  /* versions */
  $$('[data-demo=version]', document).forEach((d) => {
    let v = 1,
      k = 0;
    const ul = $('ul', d),
      ct = $('.ct', d),
      ms = $('.ms', d),
      ch = $('.ch', d),
      nw = $('.nw', d),
      names = ['Eye clinic pilot', 'Water safety study'];
    ch.onclick = () => {
      v = 2;
      ct.textContent = 'Process version 2';
      ch.disabled = true;
      ch.textContent = 'Legal review added';
      ms.textContent = 'The two grants in progress keep version 1. Start a new one to use version 2.';
      an(ct, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      nw.focus();
    };
    nw.onclick = () => {
      if (k > 1) {
        [...ul.children].slice(2).forEach((x) => x.remove());
        k = 0;
        v = 1;
        ch.disabled = false;
        ch.textContent = 'Add a legal review';
        ct.textContent = 'Process version 1';
        nw.textContent = 'Start a new grant';
        ms.textContent = 'Change the process and see who it affects.';
        return;
      }
      const li = document.createElement('li');
      li.className = 'new';
      const c = v === 2 ? 4 : 3;
      li.innerHTML =
        '<b>' +
        names[k] +
        '</b><span>Version ' +
        v +
        '</span><div class="sp" role="img" aria-label="Step 1 of ' +
        c +
        '">' +
        Array.from(
          { length: c },
          (_, i) => '<i class="' + (i ? '' : 'on') + (v === 2 && i === 2 ? ' lg2' : '') + '"></i>',
        ).join('') +
        '</div>';
      ul.append(li);
      k++;
      an(
        li,
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 420 },
      );
      ms.textContent =
        v === 2
          ? 'The new grant has four steps. The others still have three.'
          : 'This one also uses version 1.';
      if (k > 1) nw.textContent = 'Start again';
    };
  });
  /* certificate */
  $$('[data-demo=cert]', document).forEach((d) => {
    const R = {
      1000412: ['ok', 'Valid', 'Issued and still in force.', 'M4 10.5l4 4 8-9'],
      1000388: [
        'rep',
        'Genuine, but replaced',
        'A newer copy of this certificate exists.',
        'M4 7h10l-3-3M16 13H6l3 3',
      ],
      1000275: ['rev', 'Revoked', 'This award is no longer valid.', 'M5 5l10 10M15 5L5 15'],
    };
    const f = $('form', d),
      i = $('input', d),
      o = $('.rs-c', d);
    const chk = () => {
      const r = R[i.value.trim()] || [
        'no',
        'Not found',
        'Check the number, or ask the issuer.',
        'M10 5v6M10 14.5v.5',
      ];
      o.dataset.s = r[0];
      o.innerHTML =
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="' +
        r[3] +
        '"/></svg><p><b>' +
        r[1] +
        '</b><span>' +
        r[2] +
        '</span></p>';
      an(o, [{ clipPath: 'inset(0 100% 0 0 round 10px)' }, { clipPath: 'inset(0 0 0 0 round 10px)' }], {
        duration: 480,
      });
      an(
        $('path', o),
        [
          { strokeDasharray: '1 1', strokeDashoffset: 1 },
          { strokeDasharray: '1 1', strokeDashoffset: 0 },
        ],
        { duration: 520, delay: 160, fill: 'backwards' },
      );
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      chk();
    };
    $$('.sm button', d).forEach(
      (b) =>
        (b.onclick = () => {
          i.value = b.textContent;
          chk();
        }),
    );
  });
  /* offer */
  $$('[data-demo=offer]', document).forEach((d) => {
    const li = $$('li', d),
      b = $('.nx1', d),
      ct = $('.ct', d),
      ms = $('.ms', d);
    let i = 0;
    const L = [
        'Pass the review',
        'Add to the shortlist',
        'Record the interview',
        'Confirm the decision',
        'Send the offer',
        'Send it again',
        'Start again',
      ],
      M = [
        'Take one applicant from review to an offer.',
        'Reviewed. The shortlist is next.',
        'Shortlisted. The interview is next.',
        'Interview recorded. The decision is next.',
        'Accepted. The offer letter is ready.',
        'Offer sent. Try sending it again.',
        'Already sent, so nothing went out a second time.',
      ];
    b.onclick = () => {
      i = (i + 1) % 7;
      const n = Math.min(i, 5);
      li.forEach((x, k) => (x.className = k < n ? 'ok' : k === n ? 'now' : ''));
      d.classList.toggle('rdy', i === 4);
      d.classList.toggle('sent', i > 4);
      ct.textContent = i > 4 ? 'Offer sent' : 'Step ' + (n + 1) + ' of 5';
      b.textContent = L[i];
      ms.textContent = M[i];
      if (i && i < 6)
        an($('i', li[n - 1]), [{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 320 });
    };
  });
  /* composer */
  $$('[data-compose]', document).forEach(
    (f) =>
      (f.onsubmit = (e) => {
        e.preventDefault();
        const t = f.t.value,
          w = f.w.value;
        location.href =
          'mailto:chingalonje@gmail.com?subject=' +
          encodeURIComponent('Project: ' + t) +
          '&body=' +
          encodeURIComponent(
            'Hello Lonjezo,\n\nI would like to talk about ' +
              t +
              ' for ' +
              w +
              '.\n\nWhat happens today:\n\nWhat I would like instead:\n\n',
          );
      }),
  );
})();
/* opening: scattered notes sort themselves into the queue */
(() => {
  const s = document.querySelector('.stg');
  if (!s) return;
  const q = s.querySelector('[data-demo]'),
    ul = q.querySelector('ul'),
    [b, a] = s.querySelectorAll('.sw button');
  let t = 0;
  const set = (m) => {
    clearTimeout(t);
    if (m && ul.children.length < 4) {
      q.querySelector('.rs').click();
      b.focus({ preventScroll: true });
      void ul.offsetWidth;
    }
    s.classList.toggle('ms0', m);
    ul.inert = m;
    b.setAttribute('aria-pressed', m);
    a.setAttribute('aria-pressed', !m);
    s.querySelectorAll('.o').forEach((x) => x.setAttribute('aria-hidden', !m));
  };
  b.onclick = () => set(true);
  a.onclick = () => set(false);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    set(true);
    t = setTimeout(() => set(false), 1700);
  }
})();

/* smooth scrolling for links inside a page, once it has opened where the visitor asked */
addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('ready'), 100));
