'use strict';

const LX = 26,
  LW = 266,
  LY = 80,
  LH = 233,
  BX = 295,
  DIM = '#6f6f6f',
  SHEET = '#dcdcdc';

function thing() {
  E.ctx.drawImage(E.img.clipboard, 0, 0);
  hit(8, 25, 320, 322, { id: 'paper', grab, cursor: 'default' });
  text(24, 43, 'Challenges', P.ink, { bold: true });
  rrect(300, 40, 310, 50, 0, null, P.ink);
  for (let i = 0; i < 7; i++) {
    rect(302 + i, 42 + i, 302 + i, 42 + i, P.ink);
    rect(308 - i, 42 + i, 308 - i, 42 + i, P.ink);
  }
  hit(297, 37, 17, 17, {
    id: 'putback',
    onClick: () => {
      S.out = null;
    },
  });
  rrect(22, 75, 311, 317, 3, SHEET, P.ink, 'blbr');
  [
    ['daily', 'Daily'],
    ['community', 'Community'],
    ['achievements', 'Achievements'],
  ].forEach(([k, label], i) => {
    const on = S.chalTab === k,
      id = 'sub:' + k,
      x = 22 + i * 98,
      x1 = x + 93;
    rrect(x, 57, x1, 75, 5, on ? SHEET : isHover(id) ? '#c9c9cc' : '#b4b4b8', P.ink, 'tltr');
    if (on) rect(x + 1, 75, x1 - 1, 75, SHEET);
    else rect(x, 75, x1, 75, P.ink);
    text(x + 47, 63, label, P.ink, { center: true });
    if (!on)
      hit(x, 57, 94, 18, {
        id,
        onClick: () => {
          S.chalTab = k;
          SCROLL.thing = 0;
        },
      });
  });
  ({ daily, community, achievements })[S.chalTab]();
  const c = D.community,
    all = D.achievements.flatMap(g => g.items),
    say =
      S.chalTab === 'achievements'
        ? all.filter(q => q.got).length + ' of ' + all.length + ' done'
        : S.chalTab === 'daily'
          ? S.daily.filter(t => t.state === 'done').length +
            ' of ' +
            S.daily.length +
            ' done, new in ' +
            timeLeft()
          : 'Score ' + c.score + ', rank ' + c.rank;
  text(24, 324, say, P.ink);
  text(309, 324, num(S.stamps) + ' Stamps', P.ink, { right: true, bold: true });
}

function timeLeft() {
  const n = new Date(),
    s = 86400 - n.getHours() * 3600 - n.getMinutes() * 60 - n.getSeconds();
  return Math.floor(s / 3600) + 'h ' + (Math.floor(s / 60) % 60) + 'm';
}

function list(rows) {
  const H = rows.reduce((q, r) => q + r[0] + 4, -4),
    max = Math.max(0, H - LH);
  scrollArea('thing', LX, LY, LX + LW - 1, LY + LH - 1, H, () => {
    let y = LY;
    for (const [h, draw] of rows) {
      draw(y);
      y += h + 4;
    }
  });
  if (max) bar(max, BX, LY, LH, 'thing');
}

const R = LX + LW - 7;

function card(y, h, name, off) {
  const x = name === undefined ? LX : LX + 48;
  rrect(x, y, LX + LW - 1, y + h - 1, 3, off ? '#ebebeb' : '#ffffff', '#9a9a9a');
  if (name === undefined) return;
  rrect(LX, y, LX + 45, y + h - 1, 3, off ? '#ebebeb' : '#ffffff', '#9a9a9a');
  const im = E.img['pics/' + (name || 'placeholder')],
    sx = CUT[name] || 0,
    w = im.width - sx,
    stands = !name || /^npc_|dive|swim|fishing/.test(name);
  const top = stands ? y + h - (h > 70 ? 10 : 4) - im.height : y + ((h - im.height) >> 1);
  if (off) E.ctx.globalAlpha = 0.4;
  E.ctx.drawImage(im, sx, 0, w, im.height, LX + 23 - (w >> 1), top, w, im.height);
  E.ctx.globalAlpha = 1;
}

const CUT = { pic_ship: 21 };

const CARD = 75,
  ACH = 66,
  LINE = 11,
  COLW = 46,
  TX = LX + 56,
  TW = R - COLW - 6 - TX,
  MID = R - (COLW >> 1) + 4;

function column(y, h) {
  rect(R - COLW + 1, y + 9, R - COLW + 1, y + h - 10, '#dcdcdc');
}

function stampAt(y, n) {
  const w = tw(n, true) + 22,
    x = MID - (w >> 1);
  E.ctx.drawImage(E.img.stamp, x, y);
  text(x + 23, y + 7, n, P.ink, { bold: true });
}

function check(mid) {
  const c = E.img['pics/ui_check_small'];
  E.ctx.drawImage(c, MID - (c.width >> 1), mid - (c.height >> 1));
}

function daily() {
  list(
    S.daily.map(t => {
      const lines = wrap(t.desc, TW),
        done = t.state === 'done',
        ink = done ? DIM : P.ink;
      return [
        CARD,
        y => {
          card(y, CARD, t.pic || '', done);
          column(y, CARD);
          const y0 = y + ((CARD - (t.where ? 27 : 15) - lines.length * LINE) >> 1) + 1;
          text(TX, y0, t.title, ink, { bold: true });
          if (t.where) text(TX, y0 + 12, t.where, DIM);
          lines.forEach((l, i) => text(TX, y0 + (t.where ? 27 : 15) + i * LINE, l, ink));
          const mid = y + (CARD >> 1);
          if (done) check(mid);
          else if (t.state === 'claim')
            btn('claim:' + t.id, MID - 18, mid - 8, 36, 'Claim', () => {
              t.state = 'done';
              S.stamps += 10;
            });
          else {
            stampAt(mid - (t.prog ? 18 : 10), t.kind === MINI ? '?' : '10');
            if (t.prog) text(MID, mid + 10, t.prog.join('/'), P.ink, { center: true });
          }
        },
      ];
    }),
  );
}

function community() {
  const c = D.community,
    intro = wrap(c.intro, LW - 18);
  list(
    [
      [intro.length * LINE + 8, y => intro.forEach((l, i) => text(LX + 4, y + 3 + i * LINE, l, P.ink))],
    ].concat(
      c.goals.map(g => {
        const w = R - COLW - 6 - LX - 9,
          lines = wrap(g.desc, w),
          h = 47 + lines.length * LINE,
          done = c.hotel >= g.at,
          ink = done ? DIM : P.ink;
        return [
          h,
          y => {
            card(y, h, undefined, done);
            column(y, h);
            text(LX + 9, y + 9, g.title, ink, { bold: true });
            lines.forEach((l, j) => text(LX + 9, y + 24 + j * LINE, l, ink));
            const by = y + h - 17,
              part = Math.min(1, c.hotel / g.at);
            rect(LX + 9, by, LX + 9 + w, by + 6, P.ink);
            rect(LX + 10, by + 1, LX + 8 + w, by + 5, '#ffffff');
            rect(LX + 10, by + 1, LX + 10 + Math.floor((w - 2) * part), by + 5, done ? '#7fae4a' : P.gold);
            if (done) check(y + (h >> 1));
            else stampAt(y + (h >> 1) - 10, String(g.reward));
          },
        ];
      }),
    ),
  );
}

function achievements() {
  list(
    D.achievements.flatMap(g => [
      [
        13,
        y => {
          text(LX + 1, y + 3, g.name, P.ink, { bold: true });
          text(R, y + 3, g.items.filter(q => q.got).length + '/' + g.items.length, P.ink, {
            bold: true,
            right: true,
          });
        },
      ],
      ...g.items.map(q => {
        const lines = wrap(q.text, TW),
          h = ACH;
        return [
          h,
          y => {
            card(y, h, q.pic, !q.got);
            column(y, h);
            lines.forEach((l, j) =>
              text(TX, y + ((h - lines.length * LINE) >> 1) + 2 + j * LINE, l, q.got ? P.ink : DIM),
            );
            if (q.got) check(y + (h >> 1));
            else stampAt(y + (h >> 1) - 10, '10');
          },
        ];
      }),
    ]),
  );
}
