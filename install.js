(() => {
  'use strict';

  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const button = document.getElementById('install-app');
  const dialog = document.getElementById('install-dialog');
  const steps = document.getElementById('install-steps');
  const close = dialog ? dialog.querySelector('.install-close') : null;
  let promptEvent = null;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=2').catch(() => {});
    });
  }

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const showSteps = html => {
    if (!dialog || !steps) return;
    steps.innerHTML = html;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  const iosSteps = () => showSteps(
    '<ol><li>Нажмите кнопку «Поделиться» <span aria-hidden="true">⎋</span> внизу экрана Safari.</li>' +
    '<li>Прокрутите список и выберите «На экран „Домой“».</li>' +
    '<li>Нажмите «Добавить» — ярлык появится на телефоне.</li></ol>'
  );

  const genericSteps = () => showSteps(
    '<ol><li>Откройте меню браузера (три точки или стрелка).</li>' +
    '<li>Выберите «Установить приложение» или «Добавить на главный экран».</li>' +
    '<li>Подтвердите — ярлык появится на телефоне.</li></ol>'
  );

  if (button) {
    if (standalone) {
      button.hidden = true;
    } else {
      button.addEventListener('click', async () => {
        if (promptEvent) {
          promptEvent.prompt();
          try { await promptEvent.userChoice; } catch {}
          promptEvent = null;
          return;
        }
        if (isIOS) {
          iosSteps();
          return;
        }
        genericSteps();
      });
    }
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    if (button) button.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    if (button) button.hidden = true;
  });

  if (close && dialog) {
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
