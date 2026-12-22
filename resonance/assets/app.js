(() => {
  "use strict";
  const CH = (window.FFR_CHAPTERS || []).slice().sort((a, b) => a.n - b.n);
  const EX = window.FFR_EXTRA;
  const REF = window.FFR_REFERENCE;
  const STORAGE = "ffr-field-guide-v1";
  const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const state = { tab: "start", chapter: 1, bossFilter: "all", bossChapter: "all", bossQuery: "", picked: {}, bosses: {}, postgame: {}, choices: {} };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chLabel = (n) => (n === 9 ? "Epilogue" : "Chapter " + n);
  const chShort = (n) => (n === 9 ? "EX" : String(n));
  const chapterByNum = (n) => CH.find((c) => Number(c.n) === Number(n));
  const typeLabel = { gear: "Gear", shard: "Shards", vision: "Vision / quest", quest: "Quest", key: "Key step", consume: "Items" };
  const elClass = (e) => "el-" + String(e).trim().split(/[\s/]/)[0].toLowerCase();
  const totalPickups = CH.reduce((n, c) => n + c.pickups.reduce((m, g) => m + g.items.length, 0), 0);
  const totalBosses = CH.reduce((n, c) => n + c.bosses.length, 0);

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (!raw) return;
      const d = JSON.parse(raw);
      ["picked", "bosses", "postgame", "choices"].forEach((k) => { if (d[k] && typeof d[k] === "object") state[k] = d[k]; });
    } catch (_) { /* storage can be blocked on file:// */ }
  }
  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify({ picked: state.picked, bosses: state.bosses, postgame: state.postgame, choices: state.choices })); } catch (_) {}
  }
  function isOn(kind, id) {
    if (kind === "p") return !!state.picked[id];
    if (kind === "b") return !!state.bosses[id];
    return !!state.postgame[id];
  }
  function tick(kind, id, label, on) {
    return '<button type="button" class="tick" role="checkbox" aria-checked="' + (on ? "true" : "false") + '" aria-label="' + esc(label) + '" data-touch="' + kind + ":" + esc(id) + '">' + CHECK + "</button>";
  }
  function weakChips(arr) {
    return (arr || []).map((w) => '<span class="chip ' + elClass(w) + '">' + esc(w) + "</span>").join("");
  }
  function chapterCounts(c) {
    let p = 0, b = 0, total = 0;
    c.pickups.forEach((g) => g.items.forEach((it) => { total++; if (state.picked[it.id]) p++; }));
    c.bosses.forEach((x) => { if (state.bosses[x.id]) b++; });
    return { picked: p, pickTotal: total, bosses: b, bossTotal: c.bosses.length };
  }

  /* ---------- Start tab ---------- */
  function renderStart() {
    const el = $("#startContent");
    if (!el) return;
    const tiles = CH.map((c) => {
      const k = chapterCounts(c);
      const pct = Math.round((k.picked / k.pickTotal) * 100) || 0;
      return '<button type="button" class="start-chapter" data-go-chapter="' + c.n + '">' +
        '<span class="sc-top"><span class="sc-num">' + chShort(c.n) + '</span><span class="sc-kicker">' + chLabel(c.n) + '</span></span>' +
        '<strong class="sc-title">' + esc(c.title) + '</strong>' +
        '<span class="sc-region">' + esc(c.region) + ' · ' + esc(c.levels) + '</span>' +
        '<span class="sc-bottom"><span class="mini-bar"><i data-bar-pick="' + c.n + '" style="width:' + pct + '%"></i></span><span class="sc-count" data-count="' + c.n + '">' + k.picked + '/' + k.pickTotal + '</span></span>' +
        "</button>";
    }).join("");
    el.innerHTML =
      '<div class="start-grid">' +
        '<article class="intro-card">' +
          '<p class="eyebrow">Start here</p>' +
          '<h2>A field guide for the whole journey</h2>' +
          '<p>Final Fantasy Resonance tells its story in <strong>eight chapters</strong> plus a post-game. This guide follows that same shape. Each chapter walks the route in order, so the pickups, bosses and stat choices for an area sit together on one step.</p>' +
          '<p>Tick items as you play. Your progress is saved in this browser only, so you can close the page and pick it back up later. Nothing here needs an account.</p>' +
          '<div class="intro-actions"><button type="button" class="btn primary" data-go-chapter="1">Start Chapter 1</button><button type="button" class="btn ghost" data-goto-tab="bosses">Boss quick reference</button></div>' +
        "</article>" +
        '<aside class="start-note">' +
          '<p class="eyebrow">Spoiler level</p>' +
          '<h3>Light on story, heavy on mechanics</h3>' +
          '<p>Chapter names, locations and boss names are here. Story twists are left out. Boss strategies name attack warnings because you need them to survive.</p>' +
          '<p class="small">Values are for <strong>Normal</strong> difficulty unless noted. Stats come from several community guides and can change with patches.</p>' +
        "</aside>" +
      "</div>" +
      '<div class="section-head"><div><p class="eyebrow">The route</p><h2>Pick a chapter</h2></div><p class="section-note">Counts show collected pickups and story bosses.</p></div>' +
      '<div class="start-chapters">' + tiles + "</div>" +
      '<div class="section-head"><div><p class="eyebrow">The short version</p><h2>Five habits that carry the run</h2></div></div>' +
      '<div class="habit-grid">' +
        '<article><span>01</span><h3>Hit the weakness</h3><p>Weakness hits do extra damage and drain the Stagger gauge three times faster. Libra is your friend.</p></article>' +
        '<article><span>02</span><h3>Break before the big hit</h3><p>When the enemy glows red, Stagger it to cancel the attack. If you cannot, defend.</p></article>' +
        '<article><span>03</span><h3>Use Visions and Espers</h3><p>Swap Visions to match the next boss. Summon an Esper during a safe damage window.</p></article>' +
        '<article><span>04</span><h3>Carry the right resistance</h3><p>One accessory that halves the boss element is often stronger than a new weapon.</p></article>' +
        '<article><span>05</span><h3>Do side quests early</h3><p>Several give permanent stat boosts and Visions. The chapter pages mark the important ones.</p></article>' +
      "</div>";
  }

  /* ---------- Walkthrough tab ---------- */
  function chapterNav() {
    return CH.map((c) => '<button type="button" class="ch-pill' + (c.n === state.chapter ? " on" : "") + '" data-go-chapter="' + c.n + '">' +
      '<span class="pill-num">' + chShort(c.n) + '</span><span class="pill-text"><b>' + chLabel(c.n) + '</b><small>' + esc(c.title) + '</small></span>' +
      '<span class="pill-count" data-count="' + c.n + '">0/0</span></button>').join("");
  }

  function pickupGroup(g) {
    const items = g.items.map((it) => {
      const on = !!state.picked[it.id];
      return '<li class="pick-item' + (on ? " done" : "") + '">' + tick("p", it.id, "Mark " + it.name + " collected", on) +
        '<div class="pick-body"><div class="pick-head"><span class="pick-name">' + esc(it.name) + '</span><span class="badge b-' + it.type + '">' + (typeLabel[it.type] || "Item") + '</span></div>' +
        '<p>' + esc(it.note) + "</p></div></li>";
    }).join("");
    return '<section class="pick-group"><h4>' + esc(g.group) + '</h4><ul class="pick-list">' + items + "</ul></section>";
  }

  function bossCard(b, c) {
    const on = !!state.bosses[b.id];
    return '<article class="boss-card' + (on ? " done" : "") + '" id="boss-' + esc(b.id) + '">' +
      '<header class="boss-head"><div><span class="boss-badge">' + esc(b.badge) + '</span><h4>' + esc(b.name) + '</h4><p class="boss-place">' + esc(b.place) + '</p></div>' +
      tick("b", b.id, "Mark " + b.name + " defeated", on) + "</header>" +
      '<dl class="boss-stats"><div><dt>Level</dt><dd>' + esc(b.lvl) + '</dd></div><div><dt>HP</dt><dd>' + esc(b.hp) + '</dd></div><div class="weak-cell"><dt>Weak to</dt><dd>' + weakChips(b.weak) + '</dd></div></dl>' +
      '<p class="boss-resist"><span>Defense</span> ' + esc(b.resist) + "</p>" +
      (b.prep ? '<p class="boss-prep"><span>Bring</span> ' + esc(b.prep) + "</p>" : "") +
      '<ul class="boss-tips">' + b.tips.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
      '<p class="boss-chapter-tag">' + chLabel(c.n) + " · " + esc(c.title) + "</p></article>";
  }

  function optionalTable(list) {
    return '<div class="table-wrap"><table class="data-table optional-table"><thead><tr><th>Encounter</th><th>Lv / HP</th><th>Weak to</th><th>Quick tip</th></tr></thead><tbody>' +
      list.map((o) => "<tr><td><strong>" + esc(o.name) + '</strong></td><td class="nowrap">' + esc(o.lvl) + "<br>" + esc(o.hp) + "</td><td>" + esc(o.weak) + "</td><td>" + esc(o.tip) + "</td></tr>").join("") +
      "</tbody></table></div>";
  }

  function stepCard(s, i, c) {
    const notes = (s.route || []).map((idx) => c.route[idx]).filter(Boolean);
    if (s.note) notes.push(s.note);
    const groups = (s.pickups || []).map((idx) => c.pickups[idx]).filter(Boolean);
    const bosses = (s.bosses || []).map((id) => c.bosses.find((b) => b.id === id)).filter(Boolean);
    const choices = (s.choices || []).map((id) => EX.choices.find((x) => x.id === id)).filter(Boolean);
    const choiceBlock = choices.length ? '<div class="step-choice"><p class="eyebrow">Dialogue choice · permanent stat boost</p><div class="choice-grid">' + choices.map(choiceCard).join("") + '</div></div>' : "";
    const afterChoice = s.choicePos === "end";
    let body = afterChoice ? "" : choiceBlock;
    if (groups.length) body += '<p class="step-sub">Pickups in this area</p><div class="pick-grid">' + groups.map(pickupGroup).join("") + '</div>';
    if (bosses.length) body += '<p class="step-sub">Bosses in this area</p><div class="boss-grid">' + bosses.map((b) => bossCard(b, c)).join("") + '</div>';
    if (afterChoice) body += choiceBlock;
    return '<section class="step-card" id="step-' + c.n + '-' + (i + 1) + '">' +
      '<header class="step-head"><span class="step-num">' + String(i + 1).padStart(2, "0") + '</span><div><h3>' + esc(s.title) + '</h3>' +
      (notes.length ? '<ul class="step-notes">' + notes.map((n) => "<li>" + esc(n) + "</li>").join("") + '</ul>' : "") +
      '</div></header>' + body + '</section>';
  }

  function renderChapter() {
    const c = chapterByNum(state.chapter) || CH[0];
    const nav = $("#chapterNav"), host = $("#chapterContent");
    if (!nav || !host) return;
    state.chapter = c.n;
    nav.innerHTML = chapterNav();
    const k = chapterCounts(c);
    const chChoices = EX.choices.filter((x) => Number(x.chapter) === Number(c.n));
    const steps = (c.steps || []).map((s, i) => stepCard(s, i, c)).join("");
    const optional = c.optional && c.optional.length ? '<section class="chapter-section"><div class="sub-head"><h3>Optional &amp; side encounters</h3><p>Worth doing, but not required for the story.</p></div>' + optionalTable(c.optional) + '</section>' : "";
    host.innerHTML =
      '<header class="chapter-head">' +
        '<div class="chapter-kicker"><span class="chapter-roman">' + c.roman + '</span><span class="eyebrow">' + chLabel(c.n) + '</span></div>' +
        '<h2>' + esc(c.title) + '</h2>' +
        '<p class="chapter-region">' + esc(c.region) + '</p>' +
        '<p class="chapter-intro">' + esc(c.intro) + '</p>' +
        '<div class="chapter-meta"><span><b>Levels</b> ' + esc(c.levels) + '</span><span><b>Tablet Shards</b> ' + c.shards + '</span><span><b>Party</b> ' + esc(c.party) + '</span>' +
          (chChoices.length ? '<span><b>Stat choices</b> ' + chChoices.length + ' this chapter</span>' : '') + '</div>' +
      '</header>' +
      '<div class="chapter-overview single">' +
        '<div class="callout"><p class="eyebrow">' + esc(c.callout.title) + '</p><p>' + esc(c.callout.text) + '</p></div>' +
        '<div class="progress-card"><p class="eyebrow">Chapter progress</p>' +
          '<div class="pc-row"><span>Pickups</span><b id="chPickCount">' + k.picked + '/' + k.pickTotal + '</b></div><div class="mini-bar big"><i id="chPickBar" style="width:' + Math.round((k.picked / k.pickTotal) * 100) + '%"></i></div>' +
          '<div class="pc-row"><span>Bosses checked</span><b id="chBossCount">' + k.bosses + '/' + k.bossTotal + '</b></div><div class="mini-bar big gold"><i id="chBossBar" style="width:' + Math.round((k.bosses / k.bossTotal) * 100) + '%"></i></div>' +
          (chChoices.length ? '<div class="pc-row"><span>Permanent stat choices</span><b>' + chChoices.length + '</b></div>' : '') +
          '<p class="small">Steps below follow the route in order. Pickups, bosses and dialogue choices for each area sit in the same step. Dialogue choices that give permanent stat boosts are marked in green.</p>' +
        '</div>' +
      '</div>' +
      '<div class="section-head"><div><p class="eyebrow">Step by step</p><h2>Chapter route in order</h2></div><p class="section-note">' + k.pickTotal + ' pickups and ' + k.bossTotal + ' story bosses, in the order you meet them.</p></div>' +
      '<div class="step-list">' + steps + '</div>' +
      optional +
      '<div class="chapter-foot"><button type="button" class="btn ghost" data-step-chapter="-1"' + (c.n === 1 ? " disabled" : "") + '>← Previous chapter</button><button type="button" class="btn primary" data-step-chapter="1"' + (c.n === CH.length ? " disabled" : "") + '>Next chapter →</button></div>';
    syncTouch();
    updateProgress();
    syncChoices();
  }

  /* ---------- Boss codex ---------- */
  function bossRows() {
    const rows = [];
    CH.forEach((c) => {
      c.bosses.forEach((b) => rows.push({ ...b, type: "story", ch: c.n, chTitle: chLabel(c.n), search: [b.name, b.place, b.badge, (b.weak || []).join(" "), b.resist, b.prep].join(" ").toLowerCase() }));
      (c.optional || []).forEach((o) => rows.push({ ...o, id: "opt-" + c.n + "-" + o.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), type: "optional", ch: c.n, chTitle: chLabel(c.n), badge: "Optional", weak: [], search: [o.name, o.weak, o.tip].join(" ").toLowerCase() }));
    });
    return rows;
  }
  const ALL_BOSSES = bossRows();

  function renderBossTable() {
    const host = $("#bossRows"), count = $("#bossCount"), empty = $("#bossEmpty");
    if (!host) return;
    const tokens = state.bossQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const list = ALL_BOSSES.filter((b) => {
      if (state.bossFilter !== "all" && b.type !== state.bossFilter) return false;
      if (state.bossChapter !== "all" && String(b.ch) !== String(state.bossChapter)) return false;
      return tokens.every((t) => b.search.includes(t));
    });
    if (count) count.textContent = "Showing " + list.length + " of " + ALL_BOSSES.length + " encounters";
    if (!list.length) {
      host.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    host.innerHTML = list.map((b) => {
      const weak = b.type === "story" ? weakChips(b.weak) : '<span class="plain-weak">' + esc(b.weak) + "</span>";
      const tip = b.type === "story" ? b.tips[0] : b.tip;
      const done = b.type === "story" && state.bosses[b.id];
      return '<tr class="' + (done ? "row-done" : "") + '"><td class="nowrap"><span class="row-ch">' + esc(b.chTitle) + '</span></td><td><strong>' + esc(b.name) + '</strong><span class="row-badge">' + esc(b.badge) + "</span>" + (b.place ? '<span class="row-place">' + esc(b.place) + "</span>" : "") + '</td><td class="nowrap">' + esc(b.lvl) + '</td><td class="nowrap">' + esc(b.hp) + '</td><td class="weak-col">' + weak + (b.type === "story" && b.resist ? '<span class="row-resist">' + esc(b.resist) + "</span>" : "") + "</td><td>" + esc(tip) + "</td></tr>";
    }).join("");
  }
  function syncBossControls() {
    $$("[data-boss-filter]").forEach((btn) => btn.classList.toggle("on", btn.dataset.bossFilter === state.bossFilter));
    const sel = $("#bossChapterFilter"); if (sel) sel.value = state.bossChapter;
    const q = $("#bossSearch"); if (q && q.value !== state.bossQuery) q.value = state.bossQuery;
  }
  function renderBosses() { syncBossControls(); renderBossTable(); }

  /* ---------- Tips tab ---------- */
  function renderTips() {
    const el = $("#tipsContent");
    if (!el) return;
    const flow = REF.flow.map((f) => '<article class="flow-card"><span class="flow-num">' + f.step + '</span><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></article>').join("");
    const tips = REF.tips.map((t) => '<article class="tip-card"><span class="tip-tag">' + esc(t.tag) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></article>').join("");
    const bonuses = REF.bonuses.map((r) => "<tr><td><strong>" + esc(r[0]) + "</strong></td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>").join("");
    const party = REF.party.map((p) => '<tr><td class="nowrap"><strong>' + esc(p.name) + '</strong></td><td><span class="role-pill">' + esc(p.role) + '</span><span class="elem-tag">' + esc(p.element) + '</span></td><td class="nowrap">' + esc(p.joins) + "</td><td>" + esc(p.note) + "</td></tr>").join("");
    const status = REF.status.map((r) => "<tr><td><strong>" + esc(r[0]) + "</strong></td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>").join("");
    el.innerHTML =
      '<div class="section-head"><div><p class="eyebrow">Combat</p><h2>How a fight is won</h2></div><p class="section-note">Stagger is the core of every battle. Everything else supports it.</p></div>' +
      '<div class="flow-grid">' + flow + '</div>' +
      '<div class="callout wide"><p class="eyebrow">The numbers behind a weakness</p><p>Weakness hits deal <strong>×1.5 damage</strong> and <strong>×3 Stagger damage</strong>. Neutral hits are ×1.0. Resisted hits are ×0.5 for both. Immune hits do nothing, and absorbed hits heal the enemy. An already-Staggered target also takes about 50% more HP damage.</p></div>' +
      '<div class="section-head"><div><p class="eyebrow">Field notes</p><h2>Tips that save hours</h2></div><p class="section-note">' + REF.tips.length + ' practical notes, from pots to Cactuars.</p></div>' +
      '<div class="tip-grid">' + tips + '</div>' +
      '<div class="two-col">' +
        '<section class="info-card"><p class="eyebrow">Difficulty</p><h3>Switch whenever you need to</h3><p>Difficulty can be changed inside a save from <strong>Options → Gameplay</strong>. Casual makes enemies easier to defeat and Stagger. Normal is the standard balance. Expert is harder and gives <strong>×1.5 MRP</strong>, but not more EXP or gil. Trophies are not tied to difficulty.</p><p class="small">Best use: play on Normal, switch to Expert before finishing a coloured pot or a Cactuar, then switch back if needed.</p></section>' +
        '<section class="info-card"><p class="eyebrow">Battle result bonuses</p><h3>How you finish matters</h3><div class="table-wrap"><table class="data-table compact"><thead><tr><th>Bonus</th><th>Condition</th><th>Reward</th></tr></thead><tbody>' + bonuses + '</tbody></table></div></section>' +
      '</div>' +
      '<div class="section-head"><div><p class="eyebrow">The party</p><h2>Who does what</h2></div><p class="section-note">You take four of eight into battle. Swap for weakness coverage.</p></div>' +
      '<div class="table-wrap"><table class="data-table party-table"><thead><tr><th>Character</th><th>Role / element</th><th>Joins</th><th>What they are good at</th></tr></thead><tbody>' + party + '</tbody></table></div>' +
      '<div class="section-head"><div><p class="eyebrow">Troubleshooting</p><h2>Ailments, cures and common mistakes</h2></div></div>' +
      '<div class="two-col">' +
        '<section class="info-card"><h3>Cures and prevention</h3><div class="table-wrap"><table class="data-table compact"><thead><tr><th>Ailment</th><th>Cure / block</th><th>Common source</th></tr></thead><tbody>' + status + '</tbody></table></div><p class="small">Stat debuffs such as Debrave, Defaith, Deprotect and Deshell are not ailments. Remedy and Esuna do not remove them; use Dispel, wait them out, or reapply your buffs.</p></section>' +
        '<section class="info-card"><h3>Seven habits to drop</h3><ul class="plain-list">' +
          '<li><strong>Ignoring the timeline.</strong> Check who acts before your healer before you pick an attack.</li>' +
          '<li><strong>Killing every add on sight.</strong> Some bosses revive, replace or power up from adds.</li>' +
          '<li><strong>Holding Limit Bursts for the boss.</strong> A cancelled devastating attack is often worth more.</li>' +
          '<li><strong>Buying every weapon.</strong> Chests and side quests give better weapons in most chapters.</li>' +
          '<li><strong>Forgetting resistance gear.</strong> Swap accessories for each boss; do not keep one set all game.</li>' +
          '<li><strong>Entering the final boss with four geared characters.</strong> Equip all eight, reserves included.</li>' +
          '<li><strong>Restarting over a missed chest.</strong> No trophies are missable; finish the story and clean up with the radar and airship.</li>' +
        '</ul></section>' +
      '</div>';
  }

  /* ---------- Choices, quests & shards ---------- */
  function choiceCard(c) {
    const selected = state.choices[c.id];
    const opts = c.options.map((o, i) => '<button type="button" class="choice-opt' + (selected === i ? " on" : "") + '" data-choice="' + c.id + '" data-opt="' + i + '" aria-pressed="' + (selected === i ? "true" : "false") + '"><span class="opt-dot"></span><span class="opt-label">' + esc(o.label) + '</span><span class="opt-reward">' + esc(o.reward) + "</span></button>").join("");
    return '<article class="choice-card" data-choice-card="' + c.id + '"><header><span class="boss-badge">' + chLabel(c.chapter) + '</span><h3>' + esc(c.who) + '</h3><p>' + esc(c.when) + '</p></header>' + opts + (c.note ? '<p class="choice-note">' + esc(c.note) + '</p>' : "") + '<p class="choice-pick" data-choice-pick="' + c.id + '"></p></article>';
  }
  function questsTable() {
    return '<div class="table-wrap"><table class="data-table quest-table"><thead><tr><th>Ch.</th><th>Quest</th><th>Where it starts</th><th>Reward</th></tr></thead><tbody>' +
      EX.quests.map((q) => '<tr><td class="nowrap">' + esc(String(q.chapter)) + '</td><td><strong>' + esc(q.name) + "</strong>" + (q.boost ? '<span class="boost-badge">Permanent boost</span>' : "") + "</td><td>" + esc(q.start) + "</td><td>" + esc(q.reward) + "</td></tr>").join("") + "</tbody></table></div>";
  }
  function shardSection() {
    let running = 0;
    const totals = EX.shardTotals.map((r) => { running += r.count; return '<button type="button" class="shard-tile" data-go-chapter="' + r.chapter + '"><span>' + chLabel(r.chapter) + '</span><strong>' + esc(r.region) + '</strong><em>+' + r.count + '</em><small>' + running + ' total</small></button>'; }).join("");
    const rewards = EX.shardRewards.map((r) => '<div class="reward-card"><h4>' + esc(r.chamber) + ' Chamber</h4><ul>' + r.boxes.map((b) => "<li><span>" + esc(b[0]) + " shards</span><strong>" + esc(b[1]) + "</strong></li>").join("") + "</ul></div>").join("");
    return '<div class="shard-totals">' + totals + '</div><div class="reward-grid">' + rewards + '</div>';
  }
  function renderExtras() {
    const el = $("#extrasContent");
    if (!el) return;
    el.innerHTML =
      '<div class="callout wide"><p class="eyebrow">Eight conversations, eight permanent bonuses</p><p>Each party member has one stat-choice scene. None changes the story ending, and you cannot come back for a different answer in the same save. Pick the stat that fits your build, or just pick your favorite answer. The choice you select here is only a note for yourself.</p></div>' +
      '<div class="section-head"><div><p class="eyebrow">Dialogue choices</p><h2>What to say, and what it gives</h2></div><p class="section-note">Tap an option to remember your pick.</p></div>' +
      '<div class="choice-grid">' + EX.choices.map(choiceCard).join("") + '</div>' +
      '<div class="section-head"><div><p class="eyebrow">Side quests</p><h2>Quests that boost the party</h2></div><p class="section-note">' + EX.quests.length + ' useful quests. Permanent boosts are marked.</p></div>' +
      questsTable() +
      '<div class="section-head"><div><p class="eyebrow">Oblivion Palace</p><h2>Tablet Shards: all 99</h2></div><p class="section-note">Shards appear as gold sparkles on the ground inside towns and dungeons.</p></div>' +
      '<div class="callout wide"><p>Hand shards to the princess at Oblivion Palace, east of Grandport. Every box opens when your running total reaches its number. The four chambers hold 25 boxes in total. Key rewards: <strong>Ancient Firearm</strong> (76), <strong>Adamantite</strong> (80), <strong>Ancient Whip</strong> (84), <strong>Adamantite</strong> (89), <strong>Arch Drain</strong> (94) and <strong>Lightbringer</strong> (99).</p></div>' +
      shardSection();
    syncChoices();
  }
  function syncChoices() {
    EX.choices.forEach((c) => {
      const selected = state.choices[c.id];
      $$('[data-choice-card="' + c.id + '"]').forEach((card) => {
        $$(".choice-opt", card).forEach((btn, i) => { const on = selected === i; btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on ? "true" : "false"); });
        const pick = $('[data-choice-pick="' + c.id + '"]', card);
        if (pick) pick.innerHTML = selected === undefined ? "No pick saved yet." : "Your pick: <strong>" + esc(c.options[selected].reward) + "</strong> — " + esc(c.options[selected].label);
      });
    });
  }

  /* ---------- Post-game tab ---------- */
  function renderPostgame() {
    const el = $("#postgameContent");
    if (!el) return;
    const cards = REF.postgame.map((p) => {
      const on = !!state.postgame[p.id];
      return '<article class="pg-card' + (on ? " done" : "") + '"><header><div><span class="boss-badge">After the credits</span><h3>' + esc(p.title) + '</h3><p class="pg-meta">' + esc(p.meta) + '</p></div>' + tick("g", p.id, "Mark " + p.title + " done", on) + '</header><p>' + esc(p.body) + "</p></article>";
    }).join("");
    const sources = REF.sources.map((s) => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>').join("");
    el.innerHTML =
      '<div class="callout wide"><p class="eyebrow">No missable trophies</p><p>After the credits, load your clear save. You can still collect missed Visions, Espers, Tablet Shards and equipment. The checklist below covers the main cleanup targets, in a sensible order.</p></div>' +
      '<div class="section-head"><div><p class="eyebrow">Endgame checklist</p><h2>After the story</h2></div><p class="section-note">Tick these off as you finish them.</p></div>' +
      '<div class="pg-grid">' + cards + '</div>' +
      '<div class="section-head"><div><p class="eyebrow">Sources & notes</p><h2>Where the data comes from</h2></div></div>' +
      '<div class="info-card sources-card"><p>This is an unofficial fan guide. FINAL FANTASY and related names belong to Square Enix. Game data was checked on <strong>21 December 2026</strong> against the following community guides:</p><ul>' + sources + '</ul><p class="small">Known conflict: one older guide reports Nichol’s strategy-advice choice as +10 HP, while four current sources report +30 HP. This page uses +30 HP and says so on the choice card. Boss HP and levels are Normal-difficulty values from the sources above; patches and difficulty settings can change the numbers. If a value differs in your game, trust your Libra screen.</p></div>';
    syncTouch();
  }

  /* ---------- State, tabs, events ---------- */
  function syncTouch() {
    $$("[data-touch]").forEach((btn) => {
      const raw = btn.dataset.touch || "";
      const i = raw.indexOf(":");
      const kind = raw.slice(0, i), id = raw.slice(i + 1);
      const on = isOn(kind, id);
      btn.setAttribute("aria-checked", on ? "true" : "false");
      const box = btn.closest(".pick-item, .boss-card, .pg-card");
      if (box) box.classList.toggle("done", on);
    });
  }

  function updateProgress() {
    let picked = 0, bosses = 0;
    CH.forEach((c) => {
      const k = chapterCounts(c);
      picked += k.picked; bosses += k.bosses;
      const pPct = Math.round((k.picked / k.pickTotal) * 100) || 0;
      const bPct = Math.round((k.bosses / k.bossTotal) * 100) || 0;
      $$('[data-count="' + c.n + '"]').forEach((e) => { e.textContent = k.picked + "/" + k.pickTotal; });
      $$('[data-bar-pick="' + c.n + '"]').forEach((e) => { e.style.width = pPct + "%"; });
      $$('[data-bar-boss="' + c.n + '"]').forEach((e) => { e.style.width = bPct + "%"; });
    });
    const done = picked + bosses, total = totalPickups + totalBosses;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const set = (sel, text) => { const e = $(sel); if (e) e.textContent = text; };
    set("#heroPct", pct + "%");
    set("#pickupStat", picked + " / " + totalPickups);
    set("#bossStat", bosses + " / " + totalBosses);
    set("#tabWalkthroughPct", pct + "%");
    const ring = $("#heroRing"); if (ring) ring.style.setProperty("--p", (pct * 3.6) + "deg");
    const bar = $("#heroBar"); if (bar) bar.style.width = pct + "%";
    const c = chapterByNum(state.chapter);
    if (c) {
      const k = chapterCounts(c);
      set("#chPickCount", k.picked + "/" + k.pickTotal);
      set("#chBossCount", k.bosses + "/" + k.bossTotal);
      const pb = $("#chPickBar"), bb = $("#chBossBar");
      if (pb) pb.style.width = (Math.round((k.picked / k.pickTotal) * 100) || 0) + "%";
      if (bb) bb.style.width = (Math.round((k.bosses / k.bossTotal) * 100) || 0) + "%";
    }
  }

  function tabFromHash() {
    const h = (location.hash || "").replace(/^#/, "");
    const m = h.match(/^walkthrough-ch(\d+)$/);
    if (m) { const c = chapterByNum(Number(m[1])); if (c) { state.tab = "walkthrough"; state.chapter = c.n; } return; }
    if (["start", "walkthrough", "bosses", "tips", "extras", "postgame"].includes(h)) state.tab = h;
  }
  function setHash() {
    const h = state.tab === "walkthrough" ? "walkthrough-ch" + state.chapter : state.tab;
    if (location.hash !== "#" + h) { try { history.replaceState(null, "", "#" + h); } catch (_) { location.hash = h; } }
  }
  function scrollToGuide() {
    const top = $("#guideTop");
    if (top) window.scrollTo({ top: Math.max(0, top.offsetTop - 8), behavior: "smooth" });
  }
  function setTab(tab, doScroll) {
    if (!$('.panel[data-panel="' + tab + '"]')) return;
    state.tab = tab;
    $$("[data-tab]").forEach((b) => { const on = b.dataset.tab === tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
    $$(".panel").forEach((p) => p.classList.toggle("on", p.dataset.panel === tab));
    if (tab === "walkthrough") renderChapter();
    if (tab === "bosses") renderBosses();
    setHash();
    if (doScroll) scrollToGuide();
  }
  function goChapter(n, doScroll) {
    const c = chapterByNum(Number(n)); if (!c) return;
    state.chapter = c.n;
    setTab("walkthrough", false);
    renderChapter();
    if (doScroll) scrollToGuide();
  }
  function toggleTouch(kind, id) {
    const bucket = kind === "p" ? state.picked : kind === "b" ? state.bosses : state.postgame;
    if (bucket[id]) delete bucket[id]; else bucket[id] = true;
    save(); syncTouch(); updateProgress();
    if (kind === "b") renderBossTable();
  }

  function init() {
    load();
    tabFromHash();
    renderStart();
    renderTips();
    renderExtras();
    renderPostgame();
    renderBossTable();

    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) { setTab(tabBtn.dataset.tab, true); return; }
      const goTab = e.target.closest("[data-goto-tab]");
      if (goTab) { setTab(goTab.dataset.gotoTab, true); return; }
      const chBtn = e.target.closest("[data-goto-chapter], [data-go-chapter]");
      if (chBtn) { goChapter(chBtn.dataset.gotoChapter || chBtn.dataset.goChapter, true); return; }
      const step = e.target.closest("[data-step-chapter]");
      if (step) { goChapter(state.chapter + Number(step.dataset.stepChapter), true); return; }
      const touch = e.target.closest("[data-touch]");
      if (touch) { const raw = touch.dataset.touch; const i = raw.indexOf(":"); toggleTouch(raw.slice(0, i), raw.slice(i + 1)); return; }
      const choice = e.target.closest("[data-choice]");
      if (choice) { const id = choice.dataset.choice, opt = Number(choice.dataset.opt); if (state.choices[id] === opt) delete state.choices[id]; else state.choices[id] = opt; save(); syncChoices(); return; }
      const jump = e.target.closest("[data-jump]");
      if (jump) { const t = $(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      const filter = e.target.closest("[data-boss-filter]");
      if (filter) { state.bossFilter = filter.dataset.bossFilter; syncBossControls(); renderBossTable(); return; }
      if (e.target.closest("#resetProgress")) {
        if (window.confirm("Reset all pickups, boss checks and saved choice picks?")) {
          state.picked = {}; state.bosses = {}; state.postgame = {}; state.choices = {};
          save(); renderStart(); renderChapter(); renderPostgame(); renderExtras(); renderBosses(); updateProgress();
        }
      }
    });

    const search = $("#bossSearch");
    if (search) search.addEventListener("input", () => { state.bossQuery = search.value; renderBossTable(); });
    const sel = $("#bossChapterFilter");
    if (sel) sel.addEventListener("change", () => { state.bossChapter = sel.value; renderBossTable(); });

    setTab(state.tab, false);
    if (state.tab === "walkthrough") renderChapter();
    updateProgress();
    window.addEventListener("hashchange", () => { const before = state.tab + "-" + state.chapter; tabFromHash(); if (before !== state.tab + "-" + state.chapter) setTab(state.tab, false); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
