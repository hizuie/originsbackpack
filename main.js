'use strict';

const PICS = [
  'placeholder',
  'ui_check_small',
  'quest_icon',
  ...new Set([...D.hc, ...D.achievements.flatMap(g => g.items)].map(t => t.pic).filter(Boolean)),
];

loadAssets([
  ...['gear', 'gear_on', 'tab_on', 'tab_off', 'close', 'lock'].flatMap(n => [n, n + '_blue']),
  'journal',
  'clipboard',
  'journal_small',
  'clipboard_small',
  'pedia_small',
  'fish',
  'pedia',
  'pedia_slot',
  'pedia_info',
  'pedia_loc',
  'pedia_time',
  'pedia_arrow',
  'pedia_close',
  ...PICS.map(p => 'pics/' + p),
  ...THEMES.flatMap(t => ['pack_' + t.id, 'mini_' + t.id]),
  'taskbar',
  'icon_backpack_sd',
  ...THEMES.map(t => 'icon_' + t.id),
  'stamp',
  'fish_token',
  'fruit_token',
  ...[...ITEMS.consumables, ...ITEMS.items].map(i => 'items/' + i.id),
])
  .then(() => {
    attach(document.getElementById('screen'), render);
    window.onReady(BP);
  })
  .catch(reportError);

window.onReady = BP => {
  const cv = document.getElementById('screen'),
    btns = [...document.querySelectorAll('[data-zoom]')];
  let zoom = 0;
  const setZoom = z => {
    zoom = z;
    const w = Math.ceil(innerWidth / z),
      h = Math.ceil(innerHeight / z);
    if (w !== NAV_W || h !== NAV_H || cv.width !== w || cv.height !== h) {
      NAV_W = cv.width = w;
      NAV_H = cv.height = h;
      E.ctx.imageSmoothingEnabled = false;
    }
    cv.style.width = NAV_W * z + 'px';
    cv.style.height = NAV_H * z + 'px';
    btns.forEach(b => {
      b.classList.toggle('on', +b.dataset.zoom === z);
      b.setAttribute('aria-pressed', +b.dataset.zoom === z);
    });
  };
  btns.forEach(b => b.addEventListener('click', () => setZoom(+b.dataset.zoom)));
  setZoom([2, 1.5].find(z => innerWidth >= 870 * z && innerHeight >= 400 * z) || 1);
  addEventListener('resize', () => {
    setZoom(zoom);
    E.redraw();
  });
  const quest = document.getElementById('quest'),
    show = on => {
      quest.classList.toggle('on', on);
      quest.setAttribute('aria-pressed', on);
    };
  quest.addEventListener('click', () => {
    const on = !quest.classList.contains('on');
    show(on);
    BP.setQuest(on);
  });
  document.getElementById('reset').addEventListener('click', () => {
    BP.reset();
    show(false);
  });
};
