(() => {
  'use strict';
  const API = window.MK_P1_API || '/p1/api';
  const QUEUE_KEY = 'mk_listen_queue';
  const state = {
    tracks: null,
    visitSeen: new Set(),
    session: null,
    lastTime: 0,
    lastSent: 0,
  };

  const uuid = () => {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
  };

  const post = (path, body, keepalive) => fetch(API + path, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: !!keepalive,
  }).then(r => r.ok ? r.json() : Promise.reject(r.status));

  const put = (path, body) => fetch(API + path, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(r => r.ok ? r.json() : Promise.reject(r.status));

  const readQueue = () => {
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; }
  };
  const writeQueue = q => {
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-40))); } catch {}
  };
  const enqueue = item => {
    const q = readQueue().filter(x => x.uuid !== item.uuid);
    q.push(item);
    writeQueue(q);
  };
  const flushQueue = () => {
    const q = readQueue();
    if (!q.length) return;
    const left = [];
    let pending = q.length;
    const finish = () => {
      if (--pending > 0) return;
      writeQueue(left);
    };
    q.forEach(item => {
      post('/listens.php', item, true).then(res => {
        if (!res || res.ok !== true) left.push(item);
      }).catch(() => left.push(item)).finally(finish);
    });
  };

  const event = (type, objectId) => {
    post('/events.php', { type, objectId: objectId || '', uuid: uuid() }, true).catch(() => {});
  };

  const tracksReady = fetch(API + '/../tracks.json', { credentials: 'same-origin' })
    .then(r => r.ok ? r.json() : [])
    .then(list => {
      const map = new Map();
      list.forEach(t => map.set(t.id, t));
      state.tracks = map;
      return map;
    })
    .catch(() => new Map());

  const trackBySrc = () => {
    const audio = document.getElementById('audio');
    if (!audio) return null;
    const src = (audio.currentSrc || audio.src || '').split('/').pop().split('?')[0];
    if (!state.tracks) return null;
    if (audio.dataset.trackId) return state.tracks.get(audio.dataset.trackId) || null;
    for (const [id, t] of state.tracks) {
      const file = String(t.file || '').split('/').pop();
      if (file && file === src) return t;
    }
    return null;
  };

  const threshold = t => {
    const ms = Math.round((Number(t.duration) || 0) * 1000);
    if (ms <= 0) return 30000;
    return ms < 60000 ? Math.ceil(ms / 2) : 30000;
  };

  const finishSession = () => {
    const s = state.session;
    if (!s || s.finished || !s.sent) return;
    s.finished = true;
    event('track_end', s.trackId);
  };

  const startSession = t => {
    state.session = { trackId: t.id, track: t, played: 0, sent: false, uuid: uuid() };
    state.lastTime = 0;
  };

  const checkThreshold = () => {
    const s = state.session;
    if (!s || s.sent) return;
    if (s.played >= threshold(s.track)) {
      s.sent = true;
      const item = { uuid: s.uuid, trackId: s.trackId, qualifiedMs: Math.round(s.played) };
      enqueue(item);
      post('/listens.php', item, true).then(() => flushQueue()).catch(() => {});
    }
  };

  const onTimeUpdate = () => {
    const audio = document.getElementById('audio');
    if (!audio || audio.paused || audio.seeking) { state.lastTime = audio ? audio.currentTime : 0; return; }
    const now = audio.currentTime;
    if (audio.dataset.trackId && state.session?.trackId !== audio.dataset.trackId) {
      const track = trackBySrc();
      if (track) startSession(track);
      else state.session = null;
      state.lastTime = now;
      return;
    }
    if (Number.isFinite(audio.duration) && audio.duration > 5 && now >= audio.duration - 2) finishSession();
    const delta = now - state.lastTime;
    state.lastTime = now;
    if (!state.session) {
      const t = trackBySrc();
      if (t) startSession(t);
      return;
    }
    if (delta > 0 && delta < 2.5) {
      state.session.played += delta * 1000;
      checkThreshold();
    }
  };

  const bindAudio = () => {
    const audio = document.getElementById('audio');
    if (!audio || audio.dataset.p1bound) return;
    audio.dataset.p1bound = '1';
    audio.addEventListener('play', () => {
      const t = trackBySrc();
      if (t && (!state.session || state.session.trackId !== t.id)) startSession(t);
      state.lastTime = audio.currentTime;
    });
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('pause', () => { state.lastTime = audio.currentTime; });
    audio.addEventListener('seeking', () => { state.lastTime = audio.currentTime; });
    audio.addEventListener('ended', () => { finishSession(); state.session = null; });
    audio.addEventListener('emptied', () => { state.session = null; });
  };

  const bindCards = () => {
    document.querySelectorAll('#tracks [data-id], #experiments-tracks [data-id]').forEach(card => {
      const id = card.dataset.id;
      if (card.dataset.p1view) return;
      card.dataset.p1view = '1';
      if (!('IntersectionObserver' in window)) return;
      let timer = 0;
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.intersectionRatio >= 0.5 && document.visibilityState === 'visible') {
            if (!timer && !state.visitSeen.has(id)) {
              timer = setTimeout(() => {
                state.visitSeen.add(id);
                event('card_view', id);
              }, 1000);
            }
          } else if (timer) {
            clearTimeout(timer);
            timer = 0;
          }
        });
      }, { threshold: [0, 0.5, 1] });
      io.observe(card);
      card.dataset.p1io = '1';
    });
  };

  const likeButton = card => {
    if (card.querySelector('.track-like')) return;
    const tail = card.querySelector('.track-tail');
    if (!tail) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'track-like';
    btn.dataset.track = card.dataset.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Поставить лайк');
    btn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.6C19 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
    btn.addEventListener('click', () => {
      if (btn.dataset.busy) return;
      const next = btn.getAttribute('aria-pressed') !== 'true';
      btn.dataset.busy = '1';
      btn.setAttribute('aria-pressed', next ? 'true' : 'false');
      put('/like.php', { trackId: card.dataset.id, liked: next })
        .then(res => {
          if (!res || res.ok !== true) throw new Error('like');
          btn.classList.toggle('is-liked', !!res.liked);
        })
        .catch(() => {
          btn.setAttribute('aria-pressed', next ? 'false' : 'true');
          btn.classList.add('like-error');
          setTimeout(() => btn.classList.remove('like-error'), 1500);
        })
        .finally(() => { delete btn.dataset.busy; });
    });
    tail.appendChild(btn);
  };

  const decorate = () => {
    document.querySelectorAll('#tracks [data-id], #experiments-tracks [data-id]').forEach(likeButton);
  };

  const bindLikes = () => fetch(API + '/engagement.php', { credentials: 'same-origin' })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(res => {
      if (!res || !res.ok) return;
      document.querySelectorAll('.track-like').forEach(btn => {
        const on = !!res.likes[btn.dataset.track];
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-liked', on);
        btn.setAttribute('aria-label', on ? 'Убрать лайк' : 'Поставить лайк');
      });
    })
    .catch(() => {});

  const bindClip = () => {
    const open = document.getElementById('winter-video-open');
    if (open && !open.dataset.p1) {
      open.dataset.p1 = '1';
      open.addEventListener('click', () => event('clip_open', 'winter-evening'));
    }
    const clip = document.getElementById('winter-clip');
    if (clip && !clip.dataset.p1) {
      clip.dataset.p1 = '1';
      clip.addEventListener('play', () => event('clip_play', 'winter-evening'));
    }
    const hd = document.querySelector('.video-hd');
    if (hd && !hd.dataset.p1) {
      hd.dataset.p1 = '1';
      hd.addEventListener('click', () => event('clip_hd', 'winter-evening'));
    }
  };

  const bindOutbound = () => {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/suno\.com|vk\.com|vk\.ru/i.test(href)) {
        try { event('outbound', new URL(href, location.href).host); } catch {}
      }
    }, true);
  };

  const init = () => {
    tracksReady.then(async () => {
      bindAudio();
      decorate();
      bindClip();
      bindOutbound();
      await bindLikes();
      bindCards();
      event('page_view', '');
      flushQueue();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') flushQueue();
      });
  const darOpen = document.getElementById('dar-video-open');
  if (darOpen) darOpen.addEventListener('click', () => event('clip_open', 'dar-zimy-star'));
  const darClip = document.getElementById('dar-clip');
  if (darClip && !darClip.dataset.p1) {
    darClip.dataset.p1 = '1';
    darClip.addEventListener('play', () => event('clip_play', 'dar-zimy-star'));
  }
  const darHd = document.querySelector('#dar-video-dialog .video-hd');
  if (darHd) darHd.addEventListener('click', () => event('clip_hd', 'dar-zimy-star'));

      const list = document.getElementById('tracks');
      if (list) new MutationObserver(() => { bindCards(); decorate(); }).observe(list, { childList: true });
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
