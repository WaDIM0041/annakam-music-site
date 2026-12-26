'use strict';

// Офлайн-кэш альбома: страница, обложки и аудио, сохранённые кнопкой «Скачать альбом».
const ALBUM_CACHE = 'makanna-offline-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (isAudioRequest(request, url)) {
    event.respondWith(cacheFirstAudio(request));
  } else {
    event.respondWith(networkFirst(request));
  }
});

function isAudioRequest(request, url) {
  return request.headers.has('range') ||
    request.destination === 'audio' ||
    /\.(mp3|m4a|aac|ogg|wav|flac)$/i.test(url.pathname);
}

async function cacheFirstAudio(request) {
  const cache = await caches.open(ALBUM_CACHE);
  const cached = await cache.match(request);
  if (!cached) return fetch(request);
  const range = request.headers.get('range');
  if (!range) return cached;
  return rangeResponse(cached, range);
}

async function networkFirst(request) {
  const cache = await caches.open(ALBUM_CACHE);
  try {
    return await fetch(request);
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const base = new URL('./', self.location.href).href;
      const shell = await cache.match(base) ||
        await cache.match(new URL('index.html', self.location.href).href);
      if (shell) return shell;
    }
    throw error;
  }
}

async function rangeResponse(response, rangeHeader) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) return response;
  const blob = await response.blob();
  const size = blob.size;
  let start;
  let end;
  if (match[1] === '' && match[2] !== '') {
    const suffix = Number(match[2]);
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = match[1] === '' ? 0 : Number(match[1]);
    end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size || start > end) {
    return new Response(null, {
      status: 416,
      statusText: 'Range Not Satisfiable',
      headers: { 'Content-Range': 'bytes */' + size }
    });
  }
  const chunk = await blob.slice(start, end + 1).arrayBuffer();
  const headers = new Headers();
  headers.set('Content-Type', response.headers.get('content-type') || 'audio/mp4');
  headers.set('Content-Length', String(chunk.byteLength));
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'no-store');
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers
  });
}
