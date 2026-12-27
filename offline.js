(() => {
  'use strict';

  const CACHE = 'makanna-offline-v1';
  const SW_URL = './sw.js?v=2';
  const panel = document.getElementById('offline-album');
  if (!panel) return;
  const button = document.getElementById('download-album');
  const fileLink = document.getElementById('download-album-file');
  const note = document.getElementById('download-album-note');
  if (location.hostname !== 'music.annakam.ru') {
    note.textContent = 'На основном сайте нажмите «Скачать альбом». Дождитесь сохранения, и песни можно будет слушать без интернета.';
    const albumLink = document.createElement('a');
    albumLink.href = 'https://music.annakam.ru/#offline-album';
    albumLink.className = 'offline-download';
    albumLink.textContent = 'Перейти к скачиванию ↗';
    button.replaceWith(albumLink);
    fileLink.remove();
    return;
  }
  const progress = document.getElementById('download-album-progress');
  const progressFill = document.getElementById('download-album-progress-fill');
  const status = document.getElementById('download-album-status');
  const supported = 'caches' in window && 'serviceWorker' in navigator && window.isSecureContext !== false;
  let downloading = false;
  let saved = false;
  let plan = collectPlan();

  function pluralTracks(n) {
    const a = n % 10;
    const b = n % 100;
    if (a === 1 && b !== 11) return 'трек';
    if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return 'трека';
    return 'треков';
  }

  function collectPlan() {
    const mainCards = Array.from(document.querySelectorAll('#tracks .track[data-id]'));
    const ids = mainCards.map(card => card.dataset.id);
    const queue = window.mobileQueues && window.mobileQueues.main;
    const queueOk = Boolean(queue && Array.isArray(queue.chapters) &&
      queue.chapters.length === ids.length &&
      queue.chapters.every((chapter, index) => chapter.id === ids[index]));
    const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
    const canMp4 = Boolean(document.createElement('audio').canPlayType('audio/mp4'));
    const useQueue = queueOk && touch && canMp4;
    const urls = [];
    const seen = new Set();
    const audioUrls = [];
    const add = (value, bucket = urls) => {
      if (!value) return;
      let url;
      try {
        url = new URL(value, document.baseURI);
      } catch (error) {
        return;
      }
      if (url.origin !== location.origin) return;
      const href = url.href;
      if (bucket === audioUrls) {
        if (!audioUrls.includes(href)) audioUrls.push(href);
        if (!seen.has(href)) {
          seen.add(href);
          urls.push(href);
        }
        return;
      }
      if (seen.has(href)) return;
      seen.add(href);
      urls.push(href);
    };

    add(new URL('./', location.href).href);
    add(new URL('index.html', location.href).href);
    document.querySelectorAll(
      'link[rel="stylesheet"][href], link[rel="manifest"][href], link[rel="icon"][href], ' +
      'link[rel="apple-touch-icon"][href], link[rel="preload"][href], script[src], img[src]'
    ).forEach(element => {
      add(element.getAttribute('href') || element.getAttribute('src'));
    });
    ['assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/favicon.svg']
      .forEach(value => add(value));

    if (useQueue) {
      add(queue.file, audioUrls);
    } else {
      mainCards.forEach(card => {
        const link = card.querySelector('a.download[href]');
        if (link) add(link.getAttribute('href'), audioUrls);
      });
    }
    let audioMode = useQueue ? 'queue' : 'tracks';
    if (!useQueue && audioUrls.length !== ids.length && queueOk) {
      audioUrls.length = 0;
      add(queue.file, audioUrls);
      audioMode = 'queue';
    }
    return { ids, urls, audioUrls, audioMode, queue, queueOk, mainCards };
  }

  function setButton(label, { disabled = false, savedStyle = false } = {}) {
    if (!button) return;
    button.disabled = disabled;
    button.classList.toggle('is-saved', savedStyle);
    button.innerHTML = label;
  }

  function setStatus(text, kind = '') {
    if (!status) return;
    status.textContent = text;
    status.className = 'offline-status' + (kind ? ' ' + kind : '');
  }

  function setProgress(percent) {
    if (!progress || !progressFill) return;
    const value = Math.max(0, Math.min(100, Math.round(percent)));
    progress.hidden = false;
    progressFill.style.width = value + '%';
    progress.setAttribute('aria-valuenow', String(value));
  }

  function hideProgress() {
    if (!progress || !progressFill) return;
    progress.hidden = true;
    progressFill.style.width = '0%';
    progress.setAttribute('aria-valuenow', '0');
  }

  function updatePlanText() {
    plan = collectPlan();
    if (note) {
      note.textContent = plan.ids.length
        ? plan.ids.length + ' ' + pluralTracks(plan.ids.length) + ' · сохраним в приложении и будем слушать без интернета'
        : 'Список треков ещё не загружен';
    }
    if (fileLink) {
      if (plan.queueOk && plan.queue && plan.queue.file) {
        fileLink.href = new URL(plan.queue.file, document.baseURI).href;
        fileLink.hidden = false;
      } else {
        fileLink.hidden = true;
      }
    }
  }

  function initialState() {
    saved = false;
    panel.classList.remove('is-saved', 'is-downloading');
    setButton('Скачать альбом <span aria-hidden="true">↓</span>');
    setStatus('');
    hideProgress();
  }

  function markSaved(message) {
    saved = true;
    downloading = false;
    panel.classList.remove('is-downloading');
    panel.classList.add('is-saved');
    setProgress(100);
    setButton('Альбом сохранён ✓', { disabled: true, savedStyle: true });
    setStatus(message || (
      'Готово: ' + plan.ids.length + ' ' + pluralTracks(plan.ids.length) +
      ' сохранены на устройстве и доступны без интернета.'
    ), 'is-saved');
  }

  async function checkSaved() {
    if (!supported || !plan.urls.length) return;
    try {
      const cache = await caches.open(CACHE);
      const keys = new Set((await cache.keys()).map(request => request.url));
      const missing = plan.urls.filter(url => !keys.has(url));
      if (!missing.length) markSaved();
      else initialState();
    } catch (error) {
      initialState();
    }
  }

  async function ensureServiceWorker() {
    const registration = await navigator.serviceWorker.register(SW_URL);
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        navigator.serviceWorker.addEventListener('controllerchange', finish, { once: true });
        setTimeout(finish, 2500);
      });
    }
    return registration;
  }

  function isAudioUrl(url) {
    return /\.(mp3|m4a|aac|ogg|wav|flac)$/i.test(new URL(url).pathname);
  }

  async function cacheFile(cache, url, onBytes) {
    const response = await fetch(new Request(url, { cache: 'no-store' }));
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const audio = isAudioUrl(url);
    const headers = new Headers();
    headers.set('Content-Type', response.headers.get('content-type') || (audio ? 'audio/mpeg' : 'application/octet-stream'));
    if (audio) {
      const length = response.headers.get('content-length');
      if (length && /^\d+$/.test(length)) headers.set('Content-Length', length);
      headers.set('Accept-Ranges', 'bytes');
    }
    const total = Number(response.headers.get('content-length')) || 0;
    if (!response.body) {
      const blob = await response.blob();
      await cache.put(url, new Response(blob, { status: 200, headers }));
      onBytes(blob.size, total);
      return;
    }
    const reader = response.body.getReader();
    let read = 0;
    const stream = new ReadableStream({
      async pull(controller) {
        try {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            return;
          }
          read += value.byteLength;
          onBytes(read, total);
          controller.enqueue(value);
        } catch (error) {
          controller.error(error);
        }
      },
      cancel(reason) {
        try {
          return reader.cancel(reason);
        } catch (error) {
          return undefined;
        }
      }
    });
    await cache.put(url, new Response(stream, { status: 200, statusText: 'OK', headers }));
  }

  async function measureFiles(urls) {
    const sizes = new Map();
    let total = 0;
    let known = 0;
    await Promise.all(urls.map(async url => {
      let size = 0;
      try {
        const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
        if (response.ok) {
          const value = Number(response.headers.get('content-length'));
          if (Number.isFinite(value) && value > 0) size = value;
        }
      } catch (error) {}
      sizes.set(url, size);
      if (size > 0) {
        total += size;
        known++;
      }
    }));
    if (known > 0 && known < urls.length) {
      const average = Math.max(1, Math.round(total / known));
      for (const [url, size] of sizes) {
        if (!size) {
          sizes.set(url, average);
          total += average;
        }
      }
    }
    if (!total) {
      urls.forEach(url => sizes.set(url, 1));
      total = urls.length;
    }
    return { sizes, total };
  }

  async function startDownload() {
    if (downloading) return;
    if (!supported) {
      setStatus('Офлайн-режим недоступен в этом браузере. Скачайте альбом одним файлом.', 'is-error');
      return;
    }
    if (!navigator.onLine) {
      setStatus('Нет подключения к интернету. Для первого скачивания нужен интернет.', 'is-error');
      return;
    }
    updatePlanText();
    if (!plan.urls.length) {
      setStatus('Список треков ещё не загружен. Обновите страницу и попробуйте снова.', 'is-error');
      return;
    }
    downloading = true;
    saved = false;
    panel.classList.add('is-downloading');
    panel.classList.remove('is-saved');
    setButton('Скачивание…', { disabled: true });
    setProgress(0);
    setStatus('Подготовка к скачиванию…');
    try {
      await ensureServiceWorker();
      if (navigator.storage && navigator.storage.persist) {
        try {
          await navigator.storage.persist();
        } catch (error) {}
      }
      const cache = await caches.open(CACHE);
      const keys = new Set((await cache.keys()).map(request => request.url));
      const missing = plan.urls.filter(url => !keys.has(url));
      if (!missing.length) {
        markSaved();
        return;
      }
      const measured = await measureFiles(missing);
      let completedBytes = 0;
      let currentWeight = 1;
      let lastPercent = -1;
      let lastPaint = 0;
      const paint = (inFile = 0) => {
        const done = completedBytes + Math.min(inFile, currentWeight);
        const percent = Math.min(99, Math.max(0, Math.floor(done / measured.total * 100)));
        const now = Date.now();
        if (percent === lastPercent && now - lastPaint < 250) return;
        lastPercent = percent;
        lastPaint = now;
        setProgress(percent);
        setStatus('Скачивание альбома… ' + percent + '% · ' + (done / 1048576).toFixed(0) + ' МБ');
      };
      for (const url of missing) {
        currentWeight = measured.sizes.get(url) || 1;
        paint(0);
        await cacheFile(cache, url, read => paint(read));
        completedBytes += currentWeight;
        paint(0);
      }
      setProgress(100);
      markSaved();
    } catch (error) {
      downloading = false;
      panel.classList.remove('is-downloading');
      const quota = error && (error.name === 'QuotaExceededError' || /quota/i.test(String(error)));
      setButton('Повторить скачивание ↻');
      setStatus(
        quota
          ? 'Не хватает места на устройстве для сохранения альбома. Освободите память и попробуйте снова.'
          : 'Не удалось скачать альбом. Проверьте соединение с интернетом и попробуйте ещё раз.',
        'is-error'
      );
    }
  }

  updatePlanText();
  if (!supported) {
    if (button) button.hidden = true;
    if (note) note.textContent = 'Офлайн-режим недоступен в этом браузере — скачайте альбом одним файлом.';
    return;
  }
  if (button) button.addEventListener('click', startDownload);
  checkSaved();
  window.addEventListener('offline', () => {
    if (saved) setStatus('Вы без интернета — сохранённый альбом доступен для прослушивания.', 'is-saved');
  });
  window.addEventListener('online', () => {
    if (saved) setStatus('Готово: ' + plan.ids.length + ' ' + pluralTracks(plan.ids.length) + ' сохранены на устройстве и доступны без интернета.', 'is-saved');
  });
})();
