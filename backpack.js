'use strict';

const P = {
  cream: '#cdb98c',
  creamHi: '#e2d3ab',
  creamLo: '#a8946a',
  ink: '#000000',
  leather: '#8b5a2b',
  dark: '#3a2008',
  slot: '#cdb98c',
  slotHi: '#e2d3ab',
  locked: '#8f8160',
  gold: '#ffca42',
  page: '#efefef',
  over: '#e2d3ab',
  head: '#e2d3ab',
  edge: '#9c7040',
  shade: '#bdbdbd',
};

const TAN = { ...P },
  BLUE = {
    ...P,
    cream: '#d4dde1',
    creamHi: '#ffffff',
    creamLo: '#88adbd',
    slot: '#d4dde1',
    slotHi: '#e4eaed',
    locked: '#a3bbc6',
    gold: '#345e6f',
    over: '#88adbd',
    head: '#000000',
  };

const EDGE = {
  leather: ['#65401f', '#6b4a28'],
  canvas: ['#4b4e38', '#4b4e38'],
  fishing: ['#3b7f7c', '#265856'],
  gardening: ['#b4662f', '#7f4219'],
  purple: ['#73558f', '#4f3a66'],
  origins: ['#6794a7', '#345e6f'],
};

let blue = false;

const part = n => E.img[n + (blue ? '_blue' : '')];

const COLS = 6,
  SLOT = 45,
  STEP = 50,
  GX = 27,
  GY = 81,
  VIEW_H = 195;

const fresh = () => ({
  tab: 'items',
  sel: null,
  page: 'bag',
  out: null,
  fish: 0,
  fishPage: 0,
  questCat: 'completed',
  quest: 'frostmere',
  quests: JSON.parse(JSON.stringify(QUESTS)),
  chalTab: 'daily',
  daily: JSON.parse(JSON.stringify(D.hc)),
  theme: 'leather',
  trying: null,
  owned: ['leather'],
  shown: true,
  at: null,
  side: 'left',
  stamps: STAMPS,
  fishTokens: TOKENS.fish,
  fruitTokens: TOKENS.fruit,
  slots: { consumables: SLOTS, items: SLOTS },
  bag: JSON.parse(JSON.stringify(ITEMS)),
});

let S = fresh();

const SLOT_IN = [3, 2, 1];

const num = n => n.toLocaleString('en-US');

function slotBox(x, y, fill, hi, w = SLOT) {
  for (let r = 0; r < SLOT; r++) {
    const q = Math.min(r, SLOT - 1 - r),
      a = q < 3 ? SLOT_IN[q] : 0;
    rect(x + a, y + r, x + w - 1 - a, y + r, fill);
  }
  if (hi) {
    rect(x + 3, y, x + w - 4, y, hi);
  }
}

function ring(x, y, c, w = SLOT, h = SLOT) {
  for (let r = 0; r < h; r++) {
    const q = Math.min(r, h - 1 - r),
      a = x + Math.max(0, 3 - q),
      b = x + w - 1 - Math.max(0, 3 - q),
      n = q < 4 && q > 1 ? 2 : 1;
    if (q < 2) rect(a, y + r, b, y + r, c);
    else {
      rect(a, y + r, a + n, y + r, c);
      rect(b - n, y + r, b, y + r, c);
    }
  }
}

function count(n, right, y) {
  const s = String(n),
    key = 'n' + s;
  if (!E.cache[key]) {
    const c = document.createElement('canvas');
    c.width = tw(s, true) + 2 * s.length + 4;
    c.height = 16;
    const old = E.ctx;
    E.ctx = c.getContext('2d');
    const put = (dx, dy, col) => {
      let x = 1;
      for (const ch of s) {
        text(x + dx, 3 + dy, ch, col, { bold: true });
        x += tw(ch, true) + 2;
      }
    };
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ])
      put(dx, dy, '#000000');
    put(0, 0, '#ffffff');
    const d = E.ctx.getImageData(0, 0, c.width, c.height).data;
    let r = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i]) r = Math.max(r, (i >> 2) % c.width);
    c.inkRight = r;
    E.ctx = old;
    E.cache[key] = c;
  }
  blit(E.cache[key], right - E.cache[key].inkRight, y - 3);
}

function slanted(x, y, s, color) {
  const key = 'i' + color + s;
  if (!E.cache[key]) {
    const w = tw(s, true) + 6,
      a = document.createElement('canvas'),
      b = document.createElement('canvas');
    a.width = b.width = w;
    a.height = b.height = 13;
    const old = E.ctx;
    E.ctx = a.getContext('2d');
    text(0, 1, s, color, { bold: true });
    E.ctx = old;
    const g = b.getContext('2d');
    for (let r = 0; r < 13; r++) g.drawImage(a, 0, r, w, 1, r === 3 ? 2 : Math.floor((12 - r) / 3), r, w, 1);
    E.cache[key] = b;
  }
  blit(E.cache[key], x - 1, y - 1);
}

function btn(id, x, y, w, label, onClick, dim, on) {
  const down = isPress(id),
    h = 17,
    d = down ? 1 : 0;
  const box = (x0, y0, c, less) => {
    for (let r = less; r < h - less; r++) {
      const a = Math.max(less, 2 - Math.min(r, h - 1 - r) + less * (r > 1 && r < h - 2 ? 0 : 1));
      rect(x0 + a, y0 + r, x0 + w - 1 - a, y0 + r, c);
    }
  };
  box(x + 1, y + 1, P.shade, 0);
  box(x + d, y + d, P.ink, 0);
  box(x + d, y + d, on ? '#f2c744' : P.page, 1);
  if (!down) {
    const g = '#bdbdbd',
      r = x + w - 1,
      b = y + h - 1;
    rect(r - 1, y + 2, r - 1, b - 2, g);
    rect(r - 2, y + 1, r - 2, y + 1, g);
    rect(x + 2, b - 1, r - 2, b - 1, g);
    rect(x + 1, b - 2, x + 1, b - 2, g);
    rect(r - 2, b - 2, r - 2, b - 2, g);
    rect(r - 1, b - 2, r - 1, b - 2, '#8c8c8c');
    rect(r - 2, b - 1, r - 2, b - 1, '#8c8c8c');
  }
  text(x + (w >> 1) + d + 1, y + 5 + d, label, dim ? '#8c8c8c' : P.ink, { bold: true, center: true });
  if (!dim) hit(x, y, w, h, { id, onClick });
}

const PILL = [5, 3, 2, 1, 1];

function pill(id, x, y, w, label, onClick) {
  const h = 17,
    down = isPress(id),
    at = r => PILL[Math.min(r, h - 1 - r)] || 0;
  for (let r = 0; r < h; r++) {
    const a = at(r),
      b = w - 1 - a,
      n = r === 0 || r === h - 1 ? w : r === 1 || r === h - 2 ? 2 : 1;
    rect(x + a, y + r, x + b, y + r, r === h - 2 || down ? '#bdbdbd' : P.page);
    if (r === h - 6 || r === h - 4 || r === h - 3) {
      const k = r === h - 3 ? 2 : 1;
      rect(x + a + 1, y + r, x + a + k, y + r, '#bdbdbd');
      rect(x + b - k, y + r, x + b - 1, y + r, '#bdbdbd');
    }
    rect(x + a, y + r, x + Math.min(a + n - 1, b), y + r, P.ink);
    rect(x + Math.max(b - n + 1, a), y + r, x + b, y + r, P.ink);
  }
  text(x + ((w - 1 - tw(label, true)) >> 1) + 1, y + 4, label, P.ink, { bold: true });
  hit(x, y, w, h, { id, onClick });
}

function bar(max, x, y0, H, sid) {
  const y1 = y0 + H - 1,
    at = SCROLL[sid] || 0,
    mid = x + 6;
  rrect(x, y0, x + 12, y1, 6, P.creamLo, P.ink);
  const cap = (top, on) => {
    const a = top ? y0 : y1 - 12;
    rrect(x, a, x + 12, a + 12, 6, P.cream, P.ink, top ? 'tltr' : 'blbr');
    for (let i = 0; i < 3; i++) {
      const yy = top ? a + 5 + i : a + 7 - i;
      rect(mid - i, yy, mid + i, yy, on ? P.ink : P.creamLo);
    }
    hit(x, a, 13, 13, {
      id: sid + (top ? 'up' : 'down'),
      onClick: () => {
        S.sel = null;
        scrollBy(sid, top ? -STEP : STEP, max);
      },
    });
  };
  cap(true, at > 0);
  cap(false, at < max);
  const t0 = y0 + 12,
    span = H - 24 - 14,
    ty = t0 + Math.round(span * (max ? at / max : 0));
  hit(x, t0, 13, H - 24, {
    id: sid + 'track',
    onClick: (mx, my) => {
      S.sel = null;
      scrollBy(sid, my < ty ? -H : H, max);
    },
  });
  rect(x, ty, x + 12, ty + 14, P.ink);
  rect(x + 1, ty + 1, x + 11, ty + 13, P.cream);
  rect(x + 1, ty + 1, x + 11, ty + 1, P.creamHi);
  for (const k of [4, 6, 8, 10]) rect(x + 4, ty + k, x + 8, ty + k, P.ink);
  hit(x, ty, 13, 15, {
    id: sid + 'thumb',
    cursor: 'grab',
    onDrag: { id: sid, max, span },
    onDown: () => {
      S.sel = null;
    },
  });
}

const KEY_IN = 2,
  KW = KEY_IN * STEP - 5,
  keyCells = () => (S.tab === 'items' ? Math.ceil((KEY_ITEMS.length * KEY_IN) / COLS) * COLS : 0);

function keyItems() {
  KEY_ITEMS.forEach((k, i) => {
    const c = i * KEY_IN,
      x = GX + (c % COLS) * STEP,
      y = GY + Math.floor(c / COLS) * STEP,
      id = 'key:' + k.id,
      on = S.out === k.id;
    slotBox(x, y, P.slot, P.slotHi, KW);
    const im = E.img[k.id + '_small'],
      name = wrap(k.name, KW - 38);
    E.ctx.drawImage(im, x + 19 - (im.width >> 1), y + ((SLOT - im.height) >> 1));
    name.forEach((l, j) => text(x + 37, y + ((SLOT - name.length * 10) >> 1) + 1 + j * 10, l, P.ink));
    if (on || isHover(id)) ring(x, y, on ? P.edge : P.over, KW);
    hit(x, y, KW, SLOT, {
      id,
      onClick: () => {
        S.out = on ? null : k.id;
        S.sel = null;
        if (S.out) attachOut();
        SCROLL.thing = 0;
      },
    });
  });
}

function slots() {
  const list = S.bag[S.tab],
    open = S.slots[S.tab],
    total = SLOTS + MORE,
    rows = Math.ceil(total / COLS),
    top = keyCells(),
    h = rows * STEP - 5,
    max = h - VIEW_H;
  scrollArea('bag', GX - 2, GY - 2, GX + COLS * STEP - 4, GY + VIEW_H + 1, h + 4, () => {
    if (top) keyItems();
    for (let i = top; i < total; i++) {
      const x = GX + (i % COLS) * STEP,
        y = GY + Math.floor(i / COLS) * STEP,
        it = list[i - top],
        locked = i >= open;
      slotBox(x, y, locked ? P.locked : P.slot, locked ? null : P.slotHi);
      if (locked) {
        E.ctx.drawImage(part('lock'), x + SLOT - 4 - E.img.lock.width, y + 4);
        continue;
      }
      if (!it) continue;
      const id = 'slot:' + it.id;
      E.ctx.drawImage(E.img['items/' + it.id], x, y);
      count(it.n, x + 42, y + 33);
      if (S.sel === it.id || isHover(id)) ring(x, y, S.sel === it.id ? P.edge : P.over);
      hit(x, y, SLOT, SLOT, {
        id,
        onClick: () => {
          S.sel = S.sel === it.id ? null : it.id;
        },
      });
    }
  });
  bar(max, 330, GY, VIEW_H, 'bag');
}

const TIPW = 219,
  TIPH = 106;

function details() {
  const list = S.bag[S.tab],
    i = list.findIndex(q => q.id === S.sel);
  if (i < 0) return;
  const it = list[i],
    c = i + keyCells(),
    sx = GX + (c % COLS) * STEP,
    sy = GY + Math.floor(c / COLS) * STEP - (SCROLL.bag || 0);
  if (sy < GY - 2 || sy + SLOT > GY + VIEW_H + 2) return;
  const [bx, by] = place('bag'),
    below = by + sy + 50 + TIPH <= NAV_H - BAR_H || by + sy - 5 - TIPH < 0;
  const x = Math.min(sx, NAV_W - 2 - TIPW - bx),
    y = below ? sy + 50 : sy - 5 - TIPH,
    ax = Math.min(sx + 22, x + TIPW - 11);
  hit(x, y, TIPW, TIPH, { id: 'details', cursor: 'default', onClick: () => {} });
  for (let r = 0; r < TIPH; r++) {
    const a = Math.max(0, 3 - Math.min(r, TIPH - 1 - r));
    rect(x + a, y + r, x + TIPW - 1 - a, y + r, P.page);
  }
  ring(x, y, P.edge, TIPW, TIPH);
  for (let k = 0; k < 7; k++) {
    const yy = below ? y - 5 + k : y + TIPH + 4 - k,
      w = k + 1;
    if (k < 5) rect(ax - w, yy, ax + w, yy, P.edge);
    if (k > 1) {
      rect(ax - k + 2, yy, ax + k - 2, yy, P.page);
    }
  }
  text(x + 7, y + 8, it.name, P.ink, { bold: true });
  let ty = y + 35;
  if (it.line) {
    (it.italic ? slanted : (a, b, s, c) => text(a, b, s, c, { bold: true }))(
      x + 7,
      y + 22,
      it.line,
      it.color || P.ink,
    );
  } else ty = y + 22;
  for (const l of wrap(it.desc, TIPW - 15)) {
    text(x + 7, ty, l, P.ink);
    ty += 10;
  }
  if (it.use) {
    pill('use', x + 7, y + 82, 71, 'Use', () => take(it));
    pill('discard', x + 83, y + 82, 71, 'Discard', () => take(it));
  }
}

function take(it) {
  if (--it.n > 0) return;
  S.bag[S.tab] = S.bag[S.tab].filter(q => q !== it);
  S.sel = null;
}

function tabs() {
  [
    ['items', 'Items', 19],
    ['consumables', 'Consumables', 188],
  ].forEach(([k, label, x]) => {
    const on = S.page === 'bag' && S.tab === k;
    E.ctx.drawImage(part(on ? 'tab_on' : 'tab_off'), x, 47);
    text(x + 82, 54, label, P.ink, { center: true });
    if (!on)
      hit(x, 47, 165, 20, {
        id: 'tab:' + k,
        onClick: () => {
          setPage('bag');
          S.tab = k;
          SCROLL.bag = 0;
        },
      });
  });
}

E.inputs.quest = {
  value: '',
  max: 24,
  onChange: () => {
    SCROLL.quests = 0;
  },
};

const inCat = (q, c) => (c === 'pinned' ? !!q.pinned : q.state === c);

const themeOf = id => THEMES.find(t => t.id === id);

function setPage(p) {
  S.page = p;
  S.sel = null;
  S.trying = null;
}

const CUR = {
  stamps: ['Stamps', 'stamp'],
  fishTokens: ['Fish Tokens', 'fish_token'],
  fruitTokens: ['Fruit Tokens', 'fruit_token'],
};

function themes() {
  text(27, 84, 'Backpack Themes', P.head, { bold: true });
  const now = S.trying || S.theme,
    pay = themeOf(now).cur || 'stamps';
  if (S.trying) text(343, 84, 'You have ' + num(S[pay]) + ' ' + CUR[pay][0], P.head, { right: true });
  const w = 101,
    h = 84,
    mine = t => S.owned.includes(t.id);
  [...THEMES.filter(mine), ...THEMES.filter(t => !mine(t))].forEach((t, i) => {
    const x = 27 + (i % 3) * 108,
      y = 99 + Math.floor(i / 3) * (h + 8),
      id = 'theme:' + t.id,
      on = now === t.id,
      got = mine(t);
    const c = on ? P.edge : isHover(id) ? P.over : null;
    if (c) rrect(x - 2, y - 2, x + w + 1, y + h + 1, 4, c);
    rrect(x, y, x + w - 1, y + h - 1, 3, P.slot);
    rect(x + 3, y, x + w - 4, y, P.slotHi);
    E.ctx.drawImage(E.img['mini_' + t.id], x + 28, y + 10);
    text(x + 50, y + 66, t.name, P.ink, { bold: true, center: true });
    if (!got) darken(x, y, x + w - 1, y + h - 1, 3);
    hit(x, y, w, h, {
      id,
      onClick: () => {
        if (got) {
          S.theme = t.id;
          S.trying = null;
        } else S.trying = t.id;
      },
    });
  });
}

function darken(x0, y0, x1, y1, r) {
  const sp = spans(x0, y0, x1, y1, r);
  E.ctx.globalCompositeOperation = 'multiply';
  for (const y in sp) rect(sp[y][0], +y, sp[y][1], +y, '#b8b8b8');
  E.ctx.globalCompositeOperation = 'source-over';
}

function pocket() {
  const offer = (price, onBuy, cur = 'stamps') => {
    const [name, icon] = CUR[cur],
      im = E.img[icon],
      w = tw(num(price) + ' ' + name);
    E.ctx.drawImage(im, 306 - w - im.width, 318 - (im.height >> 1));
    text(309 - w, 315, num(price) + ' ' + name, '#ffffff');
    btn(
      'buy',
      314,
      309,
      31,
      'Buy',
      () => {
        S[cur] -= price;
        onBuy();
      },
      S[cur] < price,
    );
  };
  if (S.page === 'bag') {
    if (S.slots[S.tab] >= SLOTS + MORE) {
      text(28, 315, 'You have unlocked all slots.', '#ffffff');
      return;
    }
    text(28, 309, 'Need more space? Unlock', '#ffffff');
    text(28, 320, MORE + ' extra slots with Stamps!', '#ffffff');
    offer(PRICE, () => {
      S.slots[S.tab] += MORE;
      S.sel = null;
      SCROLL.bag = 1e6;
    });
    return;
  }
  const t = themeOf(S.trying || S.theme);
  text(28, 309, t.name, '#ffffff', { bold: true });
  text(28, 320, S.trying ? 'You are trying this on.' : 'This is your theme now.', '#ffffff');
  if (S.trying)
    offer(
      t.price,
      () => {
        S.owned.push(t.id);
        S.theme = t.id;
        S.trying = null;
      },
      t.cur,
    );
}

const BAR_H = 52,
  PLAIN = [300, 640],
  ICON = [790, 13, 26, 30];

function taskbar() {
  const im = E.img.taskbar,
    w = im.width,
    y = NAV_H - BAR_H,
    cut = Math.min(Math.max(0, w - NAV_W), PLAIN[1] - PLAIN[0]),
    x = Math.max(0, Math.floor((NAV_W - w + cut) / 2)),
    a = PLAIN[0];
  hit(0, y, NAV_W, BAR_H, { id: 'taskbar', cursor: 'default', onClick: () => {} });
  E.ctx.drawImage(im, 0, 0, 1, BAR_H, 0, y, NAV_W, BAR_H);
  E.ctx.drawImage(im, 0, 0, a, BAR_H, x, y, a, BAR_H);
  E.ctx.drawImage(im, a + cut, 0, w - a - cut, BAR_H, x + a, y, w - a - cut, BAR_H);
  E.ctx.drawImage(E.img.icon_backpack_sd, x + ICON[0] - cut + 1, y + ICON[1] + 1);
  E.ctx.drawImage(E.img['icon_' + S.theme], x + ICON[0] - cut, y + ICON[1]);
  hit(x + ICON[0] - cut, y + ICON[1], ICON[2], ICON[3], { id: 'bar', onClick: () => BP.setOpen(!S.shown) });
}

const outBox = () => (S.out === 'pedia' || S.out === 'journal' ? [0, 491] : [8, 326]);

function place(win) {
  const p = S.at || [
    Math.max(0, Math.min(Math.floor((NAV_W - 870) / 2) + 494, NAV_W - 376)),
    Math.max(0, Math.floor((NAV_H - BAR_H - 352) / 2)),
  ];
  const x = Math.min(Math.max(p[0], 60 - 376), NAV_W - 60),
    y = Math.min(Math.max(p[1], 0), NAV_H - BAR_H - 40);
  return win === 'bag' ? [x, y] : [S.side === 'left' ? x - outBox()[1] - 3 : x + 373, y];
}

function attachOut() {
  const [x, y] = place('bag'),
    w = outBox()[1];
  S.side = x - w - 3 >= 0 || x + 373 + w > NAV_W ? 'left' : 'right';
  if (S.side === 'left' && x - w - 3 < 0) S.at = [Math.max(0, Math.min(w + 3, NAV_W - 376)), y];
}

const grab = () => {
  const [x, y] = place('bag');
  return (dx, dy) => {
    S.at = [x + dx, y + dy];
    S.at = place('bag');
  };
};

function render() {
  hit(0, 0, NAV_W, NAV_H, {
    id: 'away',
    cursor: 'default',
    onClick: () => {
      S.sel = null;
    },
  });
  if (S.shown)
    for (const win of ['out', 'bag']) {
      if (win === 'out' && !S.out) continue;
      const [x, y] = place(win);
      pushView(0, 0, NAV_W - 1, NAV_H - 1, x - (win === 'out' ? outBox()[0] : 0), y);
      if (win === 'bag') {
        blue = (S.trying || S.theme) === 'origins';
        Object.assign(P, blue ? BLUE : TAN);
        [P.edge, P.shade] = EDGE[S.trying || S.theme];
        bag();
        Object.assign(P, TAN);
        blue = false;
      } else if (S.out === 'pedia') pedia();
      else if (S.out === 'journal') journal();
      else thing();
      popView();
    }
  taskbar();
}

function bag() {
  hit(2, 10, 368, 338, {
    id: 'bagbody',
    grab,
    cursor: 'default',
    onClick: () => {
      S.sel = null;
    },
  });
  E.ctx.drawImage(E.img['pack_' + (S.trying || S.theme)], 0, 0);
  text(187, 22, 'Backpack', P.creamHi, { bold: true, center: true });
  E.ctx.drawImage(part(S.page === 'themes' || isHover('gear') ? 'gear_on' : 'gear'), 316, 20);
  hit(314, 17, 14, 17, { id: 'gear', onClick: () => setPage(S.page === 'themes' ? 'bag' : 'themes') });
  E.ctx.drawImage(part('close'), 330, 20);
  hit(328, 17, 16, 17, { id: 'close', onClick: () => BP.setOpen(false) });
  tabs();
  pocket();
  if (S.page === 'themes') themes();
  else {
    slots();
    details();
  }
}

const BP = {
  setOpen(v) {
    setPage('bag');
    S.shown = v;
    S.out = null;
    E.focus = null;
  },
  setQuest(on) {
    const q = S.quests[0];
    q.state = on ? 'progress' : 'completed';
    q.done = on ? 6 : 12;
    q.pinned = false;
    S.questCat = q.state;
    S.quest = q.id;
    SCROLL.thing = 0;
  },
  reset() {
    E.inputs.quest.value = '';
    S = fresh();
    SCROLL.bag = 0;
    BP.setOpen(true);
  },
};
