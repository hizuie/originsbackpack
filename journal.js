'use strict';

const INKY = { dim: '#75683f', over: '#e4d6ae', line: '#c4b384', pick: '#f7efd8', green: '#6aa84f' };

function journal() {
  const bx = 0,
    by = 38,
    L = bx + 29,
    R = bx + 216,
    find = E.inputs.quest.value.trim().toLowerCase();
  E.ctx.drawImage(E.img.journal, bx, by);
  hit(bx, by, 487, 309, { id: 'book', grab, cursor: 'default' });
  E.ctx.drawImage(E.img.pedia_close, bx + 446, by + 28);
  hit(bx + 443, by + 25, 18, 18, {
    id: 'putback',
    onClick: () => {
      S.out = null;
      E.focus = null;
    },
  });
  text(bx + 122, by + 30, 'Quest Journal', P.ink, { bold: true, center: true });
  QUEST_CATS.forEach(([k, label], i) => {
    const y = by + 44 + i * 15,
      on = !find && S.questCat === k,
      id = 'cat:' + k;
    if (on || isHover(id)) rect(L - 1, y, R + 1, y + 14, on ? INKY.pick : INKY.over);
    text(L + 4, y + 4, label, P.ink, { bold: on });
    text(R - 4, y + 4, '(' + S.quests.filter(q => inCat(q, k)).length + ')', P.ink, {
      bold: on,
      right: true,
    });
    hit(L - 1, y, R - L + 3, 15, {
      id,
      onClick: () => {
        S.questCat = k;
        E.inputs.quest.value = '';
        const q = S.quests.find(q => inCat(q, k));
        S.quest = q ? q.id : null;
        SCROLL.thing = 0;
      },
    });
  });
  rect(L, by + 124, R, by + 124, INKY.line);
  const rows = S.quests.filter(q => (find ? q.name.toLowerCase().includes(find) : inCat(q, S.questCat))),
    y0 = by + 130,
    H = 118,
    W = R - L + 1;
  const names = rows.map(q => wrap(q.name, W - 34, true)),
    hs = names.map(n => n.length * 10 + 30),
    all = hs.reduce((a, h) => a + h + 4, -4),
    max = Math.max(0, all - H);
  if (!rows.length)
    text(bx + 122, y0 + 40, find ? 'No quests found.' : 'No quests here.', INKY.dim, { center: true });
  scrollArea('quests', L, y0, R, y0 + H - 1, all, () => {
    let y = y0;
    rows.forEach((q, i) => {
      const on = S.quest === q.id,
        id = 'quest:' + q.id,
        w = max ? W - 17 : W,
        h = hs[i],
        n = q.steps.length;
      rect(L, y, L + w - 1, y + h - 1, on ? '#fff3c4' : isHover(id) ? INKY.over : INKY.pick);
      rect(L, y, L + 3, y + h - 1, on ? '#f2c744' : INKY.line);
      names[i].forEach((l, j) => text(L + 10, y + 6 + j * 10, l, P.ink, { bold: true }));
      const ty = y + 8 + names[i].length * 10;
      text(L + 10, ty, q.done + ' of ' + n + ' done', INKY.dim);
      rect(L + 10, ty + 11, L + w - 10, ty + 15, '#8d7f5c');
      rect(L + 11, ty + 12, L + w - 11, ty + 14, '#ffffff');
      if (q.done) rect(L + 11, ty + 12, L + 10 + Math.floor(((w - 21) * q.done) / n), ty + 14, INKY.green);
      hit(L, y, w, h, {
        id,
        onClick: () => {
          S.quest = q.id;
          SCROLL.thing = 0;
        },
      });
      y += h + 4;
    });
  });
  if (max) bar(max, R - 12, y0, H, 'quests');

  const sy = by + 257,
    on = E.focus === 'quest',
    v = E.inputs.quest.value;
  rrect(L, sy, R, sy + 17, 8, '#ffffff', P.ink);
  pushView(L + 5, sy + 1, R - 6, sy + 16, 0, 0);
  const vw = v ? text(L + 9, sy + 5, v, P.ink) : (on || text(L + 9, sy + 5, 'Search quests', '#6f6f6f'), 0);
  if (on && E.caretOn) rect(L + 9 + vw, sy + 4, L + 9 + vw, sy + 13, P.ink);
  popView();
  hit(L, sy, R - L + 1, 18, {
    id: 'input:quest',
    cursor: 'text',
    onClick: () => {
      E.focus = 'quest';
    },
  });
  if (rows.length)
    questPage(
      rows.find(q => q.id === S.quest),
      bx + 273,
      by,
    );
}

function questPage(q, x, by) {
  if (!q) {
    text(x + 92, by + 130, 'Pick a quest on the left page.', INKY.dim, { center: true });
    return;
  }
  text(x, by + 30, q.name, P.ink, { bold: true });
  const y0 = by + 46,
    H = 200,
    w = 168,
    story = wrap(q.desc, w),
    steps = q.steps.map(t => wrap(t, w - 16));
  const all = story.length * 11 + 6 + steps.reduce((a, l) => a + l.length * 11 + 5, 0),
    max = Math.max(0, all - H);
  scrollArea('thing', x, y0, x + w + 1, y0 + H - 1, all, () => {
    let y = y0;
    for (const l of story) {
      text(x, y + 1, l, P.ink);
      y += 11;
    }
    y += 6;
    steps.forEach((ls, i) => {
      rect(x, y, x + 9, y + 9, P.ink);
      rect(x + 1, y + 1, x + 8, y + 8, i < q.done ? INKY.green : '#ffffff');
      ls.forEach((l, j) => text(x + 16, y + 2 + j * 11, l, P.ink));
      y += ls.length * 11 + 5;
    });
  });
  if (max) bar(max, x + 173, y0, H, 'thing');
  for (let i = 0; i < 187; i += 4) rect(x - 1 + i, by + 251, x + i, by + 251, '#a3925f');
  const label = 'Go to ' + q.go,
    gw = tw(label, true) + 16,
    by2 = by + 257,
    over = q.state === 'completed';
  btn('go', x - 1, by2, gw, '', () => {});
  const d = isPress('go') ? 1 : 0;
  text(x + 4 + d, by2 + 5 + d, label, P.ink, { bold: true });
  glyph(x + gw - 9 + d, by2 + 5 + d, 'tri_s', P.ink);
  btn(
    'pin',
    x + gw + 2,
    by2,
    tw('Pin', true) + 8,
    'Pin',
    () => {
      q.pinned = !q.pinned;
    },
    over,
    q.pinned,
  );
}
