'use strict';

function caught(i) {
  return i % 6 !== 4;
}

function pedia() {
  const I = E.img,
    bx = 0,
    by = 38,
    pages = Math.ceil(FISH.length / 8);
  E.ctx.drawImage(I.pedia, bx, by);
  hit(bx, by, 487, 309, { id: 'book', grab, cursor: 'default' });
  E.ctx.drawImage(I.pedia_close, bx + 446, by + 28);
  hit(bx + 443, by + 25, 18, 18, {
    id: 'putback',
    onClick: () => {
      S.out = null;
    },
  });
  const fish = (n, cx, cy) => {
    const [, x, w, h] = FISH[n];
    E.ctx.drawImage(caught(n) ? I.fish : greyFish(), x, 0, w, h, cx - (w >> 1), cy - (h >> 1), w, h);
  };
  text(bx + 122, by + 30, 'Fish-O-Pedia', P.ink, { bold: true, center: true });
  for (let i = 0; i < 8; i++) {
    const n = S.fishPage * 8 + i;
    if (n >= FISH.length) break;
    const x = bx + 29 + (i % 2) * 97,
      y = by + 46 + (i >> 1) * 51,
      id = 'fish:' + n;
    if (S.fish === n || isHover(id))
      rrect(x - 2, y - 2, x + 91, y + 46, 5, S.fish === n ? '#6794a7' : '#bdbdbd');
    E.ctx.drawImage(I.pedia_slot, x, y);
    if (FISH[n][3] > 36) {
      pushView(x + 2, y + 2, x + 87, y + 22, 0, 0);
      fish(n, x + 45, y + 18);
      popView();
    } else fish(n, x + 45, y + 13);
    const lines = wrap(caught(n) ? FISH[n][0] : '???', 86);
    lines.forEach((l, j) =>
      text(x + 45, y + (lines.length > 1 ? 27 : 31) + j * 9, l, P.ink, { center: true }),
    );
    hit(x, y, 90, 45, {
      id,
      onClick: () => {
        S.fish = n;
      },
    });
  }
  text(bx + 122, by + 264, S.fishPage + 1 + ' / ' + pages, P.ink, { center: true });
  const turn = (id, x, d, flip) => {
    const to = S.fishPage + d;
    if (to < 0 || to >= pages) return;
    if (!flip) E.ctx.drawImage(I.pedia_arrow, x, by + 264);
    else {
      E.ctx.save();
      E.ctx.translate(x + 20, by + 264);
      E.ctx.scale(-1, 1);
      E.ctx.drawImage(I.pedia_arrow, 0, 0);
      E.ctx.restore();
    }
    hit(x - 4, by + 259, 28, 17, {
      id,
      onClick: () => {
        S.fishPage = to;
      },
    });
  };
  turn('prev', bx + 32, -1);
  turn('next', bx + 192, 1, true);
  const cx = bx + 366,
    has = caught(S.fish),
    L = bx + 285;
  text(cx, by + 30, has ? FISH[S.fish][0] : '???', P.ink, { bold: true, center: true });
  E.ctx.drawImage(I.pedia_info, cx - 45, by + 46);
  fish(S.fish, cx, by + 68);
  if (!has) {
    text(cx, by + 104, 'You have not caught this one yet.', P.ink, { center: true });
    return;
  }
  text(L, by + 104, 'Caught', P.ink);
  text(L + 162, by + 104, '?', P.ink, { right: true });
  text(L, by + 118, 'Heaviest', P.ink);
  text(L + 162, by + 118, '?', P.ink, { right: true });
  text(L, by + 140, 'Location', P.ink, { bold: true });
  E.ctx.drawImage(I.pedia_loc, L, by + 152);
  text(cx, by + 159, '?', P.ink, { center: true });
  text(L, by + 184, 'Active hours', P.ink, { bold: true });
  E.ctx.drawImage(I.pedia_time, L + 4, by + 197);
}

function greyFish() {
  if (!E.cache.grey) {
    const c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = E.img.fish.width;
    c.height = E.img.fish.height;
    g.drawImage(E.img.fish, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#a3a3a3';
    g.fillRect(0, 0, c.width, c.height);
    E.cache.grey = c;
  }
  return E.cache.grey;
}
