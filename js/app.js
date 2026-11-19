const STORAGE_KEY = "taiwan-trip-plan-v1";
const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];
const COLORS = ["#d4532b", "#1d6a58", "#a6843d", "#3d5a80", "#7a3e68", "#b85c38", "#2f6f4e", "#8a4b2f", "#3e5c76"];

const state = {
  view: "home",
  cat: "all",
  area: "all",
  q: "",
  wishOnly: false,
  placeId: null,
  picker: null,
  moveKey: "",
  month: new Date(2026, 11, 1),
  focus: "2026-12-19",
  mapDay: "all",
  plan: loadPlan()
};

let map;
let layer;

function loadPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return suggestedPlan();
    const data = JSON.parse(raw);
    if (!data || !data.days) return suggestedPlan();
    data.wishlist = data.wishlist || [];
    return data;
  } catch (err) {
    return suggestedPlan();
  }
}

function savePlan() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.plan));
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function isoFromDate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseIso(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function weekday(iso) {
  return WEEKDAYS[parseIso(iso).getDay()];
}

function shortDate(iso) {
  const date = parseIso(iso);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function orderedDates() {
  return Object.keys(state.plan.days).sort();
}

function ensureDay(iso) {
  if (!state.plan.days[iso]) state.plan.days[iso] = emptyDay();
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function placeById(id) {
  return PLACE_MAP[id];
}

function itemLabel(item) {
  if (item.kind === "place") return placeById(item.id)?.name || "已删除的地点";
  return item.text || "未命名";
}

function placementsOf(id) {
  const found = [];
  orderedDates().forEach((date) => {
    SLOTS.forEach((slot) => {
      state.plan.days[date][slot.id].forEach((item) => {
        if (item.kind === "place" && item.id === id) found.push({ date, slot: slot.id });
      });
    });
  });
  return found;
}

function isPalaceClosed(iso) {
  const date = parseIso(iso);
  if (date.getDay() !== 1) return false;
  if (iso.startsWith("2026-")) return !PALACE_OPEN_MONDAYS.has(iso);
  return true;
}

function haversine(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function dayStops(iso) {
  const stops = [];
  SLOTS.forEach((slot) => {
    state.plan.days[iso][slot.id].forEach((item, index) => {
      if (item.kind !== "place") return;
      const place = placeById(item.id);
      if (!place || place.lat == null) return;
      stops.push({ item, place, slot, index });
    });
  });
  return stops;
}

function legsFor(iso) {
  const stops = dayStops(iso);
  const legs = [];
  for (let i = 1; i < stops.length; i += 1) {
    const from = stops[i - 1];
    const to = stops[i];
    const km = haversine(from.place, to.place);
    const transit = from.place.cat === "transit" || to.place.cat === "transit";
    let tone = "ok";
    let text = "";
    if (km < 1.3) text = `直线约 ${km.toFixed(1)} 公里，可以走路`;
    else if (km < 6) text = `直线约 ${km.toFixed(1)} 公里，捷运、公交或出租车`;
    else if (transit) text = `直线约 ${km.toFixed(0)} 公里。这是交通接驳，实际时间看班次，不要按步行算`;
    else if (km < 25) {
      tone = "mid";
      text = `直线约 ${km.toFixed(0)} 公里，同一天里要单独留车程`;
    } else {
      tone = "bad";
      text = `直线约 ${km.toFixed(0)} 公里，跨区移动，中间不要再塞别的景点`;
    }
    legs.push({ from, to, km, tone, text });
  }
  return { stops, legs };
}

function dayWarnings(iso) {
  const warnings = [];
  const names = new Set(dayStops(iso).map((stop) => stop.place.id));
  if (names.has("npm") && isPalaceClosed(iso)) {
    warnings.push("这一天是故宫的休馆日。2026 年 12 月 21 日周一不开放，12 月只在 7 日特别开馆。");
  }
  if (names.has("rainbow") && parseIso(iso).getDay() === 1) {
    warnings.push("彩虹眷村周一休馆。");
  }
  if (names.has("gondola") && GONDOLA_CLOSED.has(iso)) {
    warnings.push("猫空缆车这一天是公布的保养停驶日。");
  }
  if (names.has("cingjing") && parseIso(iso).getDay() !== 0 && parseIso(iso).getDay() !== 6) {
    warnings.push("平日通常没有绵羊秀。马术秀仍是每天两场。");
  }
  if (names.has("gaomei")) {
    warnings.push("高美湿地木栈道要按当天潮汐开放，日落后关闭。");
  }
  const { legs } = legsFor(iso);
  if (legs.some((leg) => leg.tone === "bad")) warnings.push("地图上有一段很长的跳跃，先看那一截能不能删掉或换顺序。");
  return warnings;
}

function verdict(iso) {
  const warnings = dayWarnings(iso);
  const { legs } = legsFor(iso);
  if (warnings.some((text) => text.includes("休馆") || text.includes("停驶"))) return { cls: "warn", text: "这天有关门的点" };
  if (legs.some((leg) => leg.tone === "bad")) return { cls: "warn", text: "路线有点跳" };
  if (legs.some((leg) => leg.tone === "mid") || warnings.length) return { cls: "gold", text: "留意交通和时间" };
  if (!dayStops(iso).length) return { cls: "", text: "还没放地点" };
  return { cls: "pine", text: "这一天比较顺" };
}

function photoHtml(place, className) {
  if (!place.photos || !place.photos.length) {
    return `<div class="ph ${className || ""}">${esc(place.name.slice(0, 1))}</div>`;
  }
  return `<div class="photo ${className || ""}" data-name="${esc(place.name)}"><img src="${esc(place.photos[0])}" alt="${esc(place.name)}"></div>`;
}

function showView(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach((section) => {
    section.hidden = section.id !== `view-${view}`;
  });
  document.querySelectorAll(".nav button").forEach((button) => {
    if (button.dataset.view === view) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (view === "map") {
    renderMapSide();
    setTimeout(refreshMap, 40);
  }
  window.scrollTo(0, 0);
}

function renderHome() {
  const dates = orderedDates();
  const alerts = [
    ["12 月 21 日故宫休馆", "这一天是周一，不在 2026 年故宫的周一开馆名单里。翠玉白菜 12 月 8 日起在嘉义南院，台北看不到。日程里可以一键把它换到周二上午。"],
    ["高美湿地看潮汐，清境看温度", "木栈道会因涨潮和日落关闭。清境海拔约 1700 米，12 月 25 日是周五，多半没有绵羊秀，早晚要厚外套。"],
    ["有两天路线会来回穿城", "23 日若把宫原眼科和湿地放在一起会绕路，建议湿地当天先不去宫原。26 日阳明山在北、猫空在东南、士林又在北，地图上能看出来。"]
  ];
  const days = dates.map((iso) => {
    const count = SLOTS.reduce((sum, slot) => sum + state.plan.days[iso][slot.id].length, 0);
    const mark = verdict(iso);
    return `<button class="day-pill panel" data-action="open-day" data-date="${iso}">
      <b>${esc(shortDate(iso))} 周${weekday(iso)}</b>
      <span class="muted">${count} 项安排</span>
      <span class="tag ${mark.cls}">${esc(mark.text)}</span>
    </button>`;
  }).join("");
  document.getElementById("view-home").innerHTML = `
    <div class="hero">
      <div>
        <div class="kicker">从九龙出发 · 两人一起改</div>
        <h1>台北台中<br>九日手帐</h1>
        <p class="lede">每个地方都写了怎么去、开不开门、要不要票。选中想去的日子，把地点放进上午、中午或晚上，再打开地图看这一天会不会来回折返。</p>
        <div class="hero-actions">
          <button class="btn" data-action="view" data-view="places">先看可以去的地方</button>
          <button class="btn-ghost" data-action="view" data-view="plan">改九日日程</button>
          <button class="btn-ghost" data-action="view" data-view="map">看路线地图</button>
        </div>
      </div>
      <div class="hero-card">
        <span>建议出发</span>
        <strong>12.19 – 12.27</strong>
        <p>台北四个晚上，台中两个晚上，再回台北两晚。天气凉，偶有阵雨，市区一件外套，清境和湿地要更厚。</p>
      </div>
    </div>
    <div class="alerts">
      ${alerts.map(([title, body]) => `<div class="alert"><b>${esc(title)}</b><div>${esc(body)}</div></div>`).join("")}
    </div>
    <div class="grid-3">
      <article class="panel">
        <h2>城市</h2>
        <p>12 月的台北、台中大约 15–22°C，适合走路。北海岸风大，日月潭早晨可能起雾，清境早晚会降到个位数。</p>
      </article>
      <article class="panel">
        <h2>吃</h2>
        <p>牛肉面、胡椒饼、士林鸡排、九份芋圆、逢甲起司洋芋、台中太阳饼都单独列在「去处」里，可以拖进某一餐。</p>
      </article>
      <article class="panel">
        <h2>怎么用</h2>
        <p>日历可以点任何一天。安排只存在这台浏览器里。右上角的日程页可以恢复建议行程，也可以整份清空重排。</p>
      </article>
    </div>
    <h2 class="section-title">现在的安排</h2>
    <div class="day-rail">${days || "<p class='muted'>还没有选择日期。</p>"}</div>
  `;
}

function filteredPlaces() {
  const query = state.q.trim().toLowerCase();
  return PLACES.filter((place) => {
    if (state.wishOnly && !state.plan.wishlist.includes(place.id)) return false;
    if (state.cat !== "all" && place.cat !== state.cat) return false;
    if (state.area !== "all" && place.areaKey !== state.area) return false;
    if (!query) return true;
    return `${place.name}${place.summary}${place.area}${place.body}`.toLowerCase().includes(query);
  });
}

function renderPlaces() {
  const chips = Object.entries(CATS).map(([id, label]) =>
    `<button class="chip" data-action="cat" data-cat="${id}" aria-pressed="${state.cat === id}">${label}</button>`
  ).join("");
  const areas = Object.entries(AREAS).map(([id, label]) =>
    `<button class="chip" data-action="area" data-area="${id}" aria-pressed="${state.area === id}">${label}</button>`
  ).join("");
  const cards = filteredPlaces().map((place) => {
    const where = placementsOf(place.id);
    const planned = where.length ? `<span class="tag pine">已排 ${where.map((item) => shortDate(item.date)).join("、")}</span>` : "";
    const wished = state.plan.wishlist.includes(place.id) ? `<span class="tag gold">想去</span>` : "";
    return `<button class="card place-card" data-action="open-place" data-id="${place.id}">
      ${photoHtml(place)}
      <div class="body">
        <div class="card-top"><span class="tag">${esc(CATS[place.cat])}</span><span class="muted">${esc(place.area)}</span></div>
        <h3>${esc(place.name)}</h3>
        <p>${esc(place.summary)}</p>
        <div class="meta"><span class="tag">${esc(place.ticket)}</span><span class="tag">${esc(place.duration)}</span>${planned}${wished}</div>
      </div>
    </button>`;
  }).join("");
  document.getElementById("view-places").innerHTML = `
    <h1>可以去的地方</h1>
    <p class="muted">照片用来认地方。门票和开放时间核对于 ${RESEARCHED}，出发前仍以官网和现场为准。</p>
    <div class="filters">
      <input id="q" placeholder="搜龙山寺、牛肉面、缆车…" value="${esc(state.q)}" />
      <button class="chip" data-action="wish-filter" aria-pressed="${state.wishOnly}">只看想去</button>
    </div>
    <div class="filters">${chips}</div>
    <div class="filters">${areas}</div>
    <div class="card-grid" id="card-grid">${cards || "<p class='muted'>没有符合的地点。</p>"}</div>
  `;
  bindBrokenImages(document.getElementById("view-places"));
}

function renderPlan() {
  const month = state.month;
  const year = month.getFullYear();
  const mon = month.getMonth();
  const first = new Date(year, mon, 1);
  let startPad = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, mon + 1, 0).getDate();
  const cells = ["一", "二", "三", "四", "五", "六", "日"].map((label) => `<span>${label}</span>`).join("");
  let html = cells;
  for (let i = 0; i < startPad; i += 1) html += "<span></span>";
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${pad(mon + 1)}-${pad(day)}`;
    const on = Boolean(state.plan.days[iso]);
    html += `<button type="button" data-action="toggle-date" data-date="${iso}" class="${on ? "is-on" : ""} ${state.focus === iso ? "is-focus" : ""}">${day}</button>`;
  }
  const dayCards = orderedDates().map((iso) => {
    const mark = verdict(iso);
    const warnings = dayWarnings(iso);
    const slots = SLOTS.map((slot) => {
      const items = state.plan.days[iso][slot.id].map((item, index) => {
        const key = `${iso}|${slot.id}|${index}`;
        const move = state.moveKey === key ? moveMenu(iso, slot.id, index) : "";
        return `<div class="item">
          <div class="name">${esc(itemLabel(item))}</div>
          <div class="ops">
            <button class="icon-btn" data-action="up" data-date="${iso}" data-slot="${slot.id}" data-index="${index}">上</button>
            <button class="icon-btn" data-action="down" data-date="${iso}" data-slot="${slot.id}" data-index="${index}">下</button>
            <button class="icon-btn" data-action="move" data-date="${iso}" data-slot="${slot.id}" data-index="${index}">移到</button>
            <button class="icon-btn" data-action="remove" data-date="${iso}" data-slot="${slot.id}" data-index="${index}">删</button>
          </div>
          ${move}
        </div>`;
      }).join("");
      return `<div class="slot">
        <h4>${slot.name}</h4>
        <div class="hint">${slot.hint}</div>
        ${items}
        <div class="slot-add">
          <button class="btn-tiny" data-action="pick" data-date="${iso}" data-slot="${slot.id}">＋ 从地点里加</button>
        </div>
        <div class="slot-add">
          <input data-custom="${iso}|${slot.id}" placeholder="或写一句自己的安排" />
          <button class="btn-tiny" data-action="add-custom" data-date="${iso}" data-slot="${slot.id}">加上</button>
        </div>
      </div>`;
    }).join("");
    return `<article class="day-card" id="day-${iso}">
      <header>
        <div>
          <h3>${esc(shortDate(iso))} 周${weekday(iso)}</h3>
          <span class="tag ${mark.cls} verdict">${esc(mark.text)}</span>
        </div>
        <button class="icon-btn" data-action="drop-day" data-date="${iso}">移出这一天</button>
      </header>
      ${warnings.map((text) => `<div class="alert" style="margin-top:10px">${esc(text)}</div>`).join("")}
      <div class="slots">${slots}</div>
      <textarea class="note" data-note="${iso}" placeholder="这一天的备注，例如几点的高铁">${esc(state.plan.days[iso].note || "")}</textarea>
    </article>`;
  }).join("");

  document.getElementById("view-plan").innerHTML = `
    <div class="row">
      <h1>行程日历</h1>
      <div>
        <button class="btn" data-action="fix-palace">把休馆的故宫移到下一开放日上午</button>
        <button class="btn-ghost" data-action="restore">恢复建议九日</button>
        <button class="btn-ghost" data-action="clear">清空</button>
        <button class="btn-ghost" data-action="print">打印</button>
      </div>
    </div>
    <p class="muted">点日历加入或取消某一天。已经排进去的内容会留在那一天里，取消日期前会再问一次。</p>
    <div class="plan-layout">
      <aside class="panel cal">
        <div class="cal-head">
          <button class="icon-btn" data-action="month" data-delta="-1">上个月</button>
          <strong>${year}年${mon + 1}月</strong>
          <button class="icon-btn" data-action="month" data-delta="1">下个月</button>
        </div>
        <div class="cal-grid">${html}</div>
        <p class="muted" style="margin-top:10px">橙色是已经放进行程的日期。再点一次会取消。</p>
      </aside>
      <div class="days">${dayCards || "<p class='muted'>先在左边点几天。</p>"}</div>
    </div>
  `;
}

function moveMenu(date, slotId, index) {
  const buttons = [];
  orderedDates().forEach((iso) => {
    SLOTS.forEach((slot) => {
      if (iso === date && slot.id === slotId) return;
      buttons.push(`<button class="btn-tiny" data-action="move-to" data-from-date="${date}" data-from-slot="${slotId}" data-index="${index}" data-to-date="${iso}" data-to-slot="${slot.id}">${shortDate(iso)} ${slot.name}</button>`);
    });
  });
  return `<div class="move-pop">${buttons.join("")}</div>`;
}

function renderTips() {
  document.getElementById("view-tips").innerHTML = `
    <h1>交通、住宿和天气</h1>
    <p class="muted">下面是这次九日行程会用到的做法，票价核对于 ${RESEARCHED}。</p>
    <div class="grid-2" style="margin-top:14px">
      <article class="panel">
        <h2>怎么移动</h2>
        <table>
          <thead><tr><th>路段</th><th>方式</th><th>时间与票价</th></tr></thead>
          <tbody>
            <tr><td>香港 → 桃园</td><td>飞机</td><td>飞行大约 1 小时 20 分到 1 小时 40 分</td></tr>
            <tr><td>机场 → 台北车站</td><td>机场捷运直达车</td><td>约 35–39 分钟，单程 NT$160</td></tr>
            <tr><td>台北 ↔ 台中</td><td>高铁</td><td>47–66 分钟。标准对号座 NT$700，自由座 NT$675，商务 NT$1,250</td></tr>
            <tr><td>高铁台中 ↔ 市区</td><td>捷运、台铁或出租车</td><td>乌日不是台中火车站。去宫原眼科要到台铁台中站</td></tr>
            <tr><td>台中 ↔ 日月潭、清境</td><td>台湾好行、客运或包车</td><td>大约 1.5–2.5 小时，山路更久也容易晕车</td></tr>
          </tbody>
        </table>
        <p style="margin-top:10px">两人各办一张悠游卡。台北捷运、台中公交、便利店都能刷。高铁要另外订票，早鸟有限，周六 12 月 26 日回台北建议先占对号座。</p>
      </article>
      <article class="panel">
        <h2>住哪里</h2>
        <p><b>12 月 19–22 日晚，台北。</b>西门町去车站、机场捷运和万华都近，适合第一晚和最后转场。信义区靠近 101，晚上看夜景方便，去淡水和北投会远一点。</p>
        <p style="margin-top:8px"><b>12 月 23–24 日晚，台中。</b>逢甲出门就是夜市，去湿地和客运也还行。台中火车站旁边靠近宫原眼科和旧城，去高铁要再转一段。</p>
        <p style="margin-top:8px"><b>12 月 25–26 日晚，回台北。</b>仍然建议西门或车站附近，27 日去机场不用再横穿市区。</p>
      </article>
    </div>
    <div class="grid-3" style="margin-top:14px">
      <article class="panel">
        <h2>衣服</h2>
        <p>市区洋葱式穿搭：薄毛衣加一件防风外套，包里放折叠雨具。清境、日月潭清晨和高美湿地的海风要再加一件。山上紫外线强，要防晒。九份石阶穿好走的鞋。</p>
      </article>
      <article class="panel">
        <h2>证件</h2>
        <p>香港出发前先确认自己的入台证件和可停留天数。不要假设落地就能补办。故宫优待票和 101 优待票都认台湾证件，香港护照按普通票。</p>
      </article>
      <article class="panel">
        <h2>值得提前看的三件事</h2>
        <p>故宫若坚持 21 日去，会吃闭门羹。高美湿地当天早上再看木栈道时间。猫空 12 月 26 日周六正常开到 22:00，14 日和 28 日才停驶。</p>
      </article>
    </div>
    <p class="footer-note">核对日期 ${RESEARCHED}。主要依据：故宫北部院区开放时间与票价页、故宫「南北故宫　国宝荟萃」展览页、台北 101 观景台票价页、野柳地质公园时间票价页、高美湿地旅游网、清境农场票价页、日月潭风景区交通页与日月潭缆车营业时间、猫空缆车 2026 年营运时间、中正纪念堂开放时间、新北市旅游网红毛城页、台湾高铁票价表、桃园机场捷运票价。图片来自维基共享资源，只用来辨认地点。</p>
  `;
}

function renderModal() {
  const root = document.getElementById("modal");
  if (state.picker) {
    root.hidden = false;
    const slot = SLOTS.find((item) => item.id === state.picker.slot);
    const list = PLACES.map((place) => `<button data-action="choose-place" data-id="${place.id}"><b>${esc(place.name)}</b><div class="muted">${esc(place.area)} · ${esc(place.ticket)}</div></button>`).join("");
    root.innerHTML = `<div class="sheet"><div class="sheet-body">
      <div class="row"><h2>加到 ${esc(shortDate(state.picker.date))} ${slot.name}</h2><button class="icon-btn" data-action="close">关闭</button></div>
      <input id="picker-q" placeholder="筛选" style="width:100%;margin-top:8px" />
      <div class="picker-list" id="picker-list">${list}</div>
    </div></div>`;
    return;
  }
  if (!state.placeId) {
    root.hidden = true;
    root.innerHTML = "";
    return;
  }
  const place = placeById(state.placeId);
  if (!place) return;
  root.hidden = false;
  const photos = place.photos || [];
  const hero = photos.length
    ? `<div class="sheet-hero">
        <div class="main-photo"><img src="${esc(photos[0])}" alt="${esc(place.name)}"></div>
        <div class="side-photos">
          ${photos.slice(1, 3).map((url) => `<div class="photo"><img src="${esc(url)}" alt=""></div>`).join("")}
        </div>
      </div>`
    : `<div class="sheet-hero"><div class="ph">${esc(place.name.slice(0, 1))}</div></div>`;
  const dates = orderedDates();
  const adders = dates.length
    ? dates.map((iso) => SLOTS.map((slot) => `<button class="btn-tiny" data-action="add-to" data-id="${place.id}" data-date="${iso}" data-slot="${slot.id}">${shortDate(iso)} ${slot.name}</button>`).join("")).join("")
    : `<span class="muted">先到日程里点选日期。</span>`;
  const wished = state.plan.wishlist.includes(place.id);
  root.innerHTML = `<div class="sheet">
    ${hero}
    <div class="sheet-body">
      <div class="row">
        <div>
          <div class="kicker">${esc(CATS[place.cat])} · ${esc(place.area)}</div>
          <h2>${esc(place.name)}</h2>
        </div>
        <button class="icon-btn" data-action="close">关闭</button>
      </div>
      <p style="margin-top:8px">${esc(place.body)}</p>
      <div class="facts">
        <div class="fact"><b>开放</b>${esc(place.hours)}</div>
        <div class="fact"><b>门票</b>${esc(place.ticket)}</div>
        <div class="fact"><b>停留</b>${esc(place.duration)}</div>
        <div class="fact"><b>地址</b>${esc(place.address)}</div>
      </div>
      <p><b>怎么去。</b>${esc(place.transit)}</p>
      <ul class="tips">${(place.tips || []).map((tip) => `<li>${esc(tip)}</li>`).join("")}</ul>
      <div class="hero-actions">
        <button class="btn-ghost" data-action="toggle-wish" data-id="${place.id}">${wished ? "已记下想去" : "先记下想去"}</button>
      </div>
      <h3 style="margin-top:16px">放进哪一段</h3>
      <div class="move-pop">${adders}</div>
    </div>
  </div>`;
  bindBrokenImages(root);
}

function renderMapSide() {
  const dates = orderedDates();
  const chips = [`<button class="chip" data-action="map-day" data-date="all" aria-pressed="${state.mapDay === "all"}">全部日期</button>`]
    .concat(dates.map((iso) => `<button class="chip" data-action="map-day" data-date="${iso}" aria-pressed="${state.mapDay === iso}">${shortDate(iso)}</button>`))
    .join("");
  const shown = state.mapDay === "all" ? dates : dates.filter((iso) => iso === state.mapDay);
  const blocks = shown.map((iso, dayIndex) => {
    const { stops, legs } = legsFor(iso);
    const color = COLORS[orderedDates().indexOf(iso) % COLORS.length];
    if (!stops.length) return `<h3>${shortDate(iso)}</h3><p class="muted">这一天还没有能标在地图上的地点。</p>`;
    const rows = stops.map((stop, index) => {
      const leg = legs[index - 1];
      const legHtml = leg ? `<div class="leg ${leg.tone === "ok" ? "" : "warn"}">${esc(leg.text)}</div>` : "";
      return `<div class="item"><span class="pin-num" style="background:${color}">${index + 1}</span><div class="name">${esc(stop.place.name)}<div class="muted">${esc(SLOTS.find((slot) => slot.id === stop.slot.id).name)}</div></div></div>${legHtml}`;
    }).join("");
    const warns = dayWarnings(iso).map((text) => `<div class="alert">${esc(text)}</div>`).join("");
    return `<h3 style="margin-top:12px">${shortDate(iso)} 周${weekday(iso)}</h3>${warns}${rows}`;
  }).join("");
  document.getElementById("map-side").innerHTML = `
    <h2>路线是否顺</h2>
    <p class="muted">线是直线，不是马路。数字按当天上午、中午、晚上的顺序排。</p>
    <div class="filters">${chips}</div>
    ${blocks || "<p class='muted'>先在日程里放地点。</p>"}
  `;
}

function refreshMap() {
  const el = document.getElementById("leaflet");
  if (!map) {
    map = L.map(el, { scrollWheelZoom: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
  }
  layer.clearLayers();
  const dates = state.mapDay === "all" ? orderedDates() : orderedDates().filter((iso) => iso === state.mapDay);
  const bounds = [];
  dates.forEach((iso) => {
    const color = COLORS[orderedDates().indexOf(iso) % COLORS.length];
    const { stops } = legsFor(iso);
    const latlngs = [];
    stops.forEach((stop, index) => {
      const latlng = [stop.place.lat, stop.place.lng];
      latlngs.push(latlng);
      bounds.push(latlng);
      const icon = L.divIcon({
        className: "",
        html: `<div class="pin-num" style="background:${stop.place.cat === "transit" ? "#3d5a80" : color}">${index + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      L.marker(latlng, { icon }).bindPopup(`<b>${esc(stop.place.name)}</b><br>${esc(shortDate(iso))} ${esc(SLOTS.find((slot) => slot.id === stop.slot.id).name)}`).addTo(layer);
    });
    if (latlngs.length > 1) {
      L.polyline(latlngs, { color, weight: 4, opacity: 0.85 }).addTo(layer);
    }
  });
  if (bounds.length) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
  else map.setView([24.2, 121.0], 8);
  map.invalidateSize();
}

function bindBrokenImages(root) {
  root.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      const box = img.closest(".photo, .main-photo");
      if (!box) return;
      box.classList.add("is-missing");
      if (!box.querySelector(".ph")) {
        const fallback = document.createElement("div");
        fallback.className = "ph";
        fallback.textContent = "图";
        box.appendChild(fallback);
      }
    });
  });
}

function refreshAll() {
  savePlan();
  renderHome();
  renderPlaces();
  renderPlan();
  renderModal();
  if (state.view === "map") {
    renderMapSide();
    refreshMap();
  }
}

function addPlace(id, date, slot) {
  ensureDay(date);
  state.plan.days[date][slot].push({ kind: "place", id });
  state.focus = date;
  toast(`已放入 ${shortDate(date)} ${SLOTS.find((item) => item.id === slot).name}`);
}

function fixPalace() {
  let moved = 0;
  orderedDates().forEach((iso) => {
    if (!isPalaceClosed(iso)) return;
    SLOTS.forEach((slot) => {
      const list = state.plan.days[iso][slot.id];
      for (let i = list.length - 1; i >= 0; i -= 1) {
        if (list[i].kind === "place" && list[i].id === "npm") {
          const [item] = list.splice(i, 1);
          let cursor = parseIso(iso);
          let target = null;
          for (let n = 0; n < 14; n += 1) {
            cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1);
            const next = isoFromDate(cursor);
            if (!isPalaceClosed(next)) {
              target = next;
              break;
            }
          }
          if (!target) return;
          ensureDay(target);
          state.plan.days[target].morning.unshift(item);
          moved += 1;
        }
      }
    });
  });
  if (!moved) toast("现在的日期里，故宫没有放在休馆日");
  else toast("已把故宫移到下一个开放日的上午");
  refreshAll();
}

document.body.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) event.preventDefault();
  if (!button) {
    if (event.target.id === "modal") {
      state.placeId = null;
      state.picker = null;
      renderModal();
    }
    return;
  }
  const action = button.dataset.action;
  if (action === "view") showView(button.dataset.view);
  if (action === "open-day") {
    state.focus = button.dataset.date;
    showView("plan");
    setTimeout(() => document.getElementById(`day-${state.focus}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  }
  if (action === "open-place") {
    state.placeId = button.dataset.id;
    state.picker = null;
    renderModal();
  }
  if (action === "close") {
    state.placeId = null;
    state.picker = null;
    renderModal();
  }
  if (action === "cat") {
    state.cat = button.dataset.cat;
    renderPlaces();
  }
  if (action === "area") {
    state.area = button.dataset.area;
    renderPlaces();
  }
  if (action === "wish-filter") {
    state.wishOnly = !state.wishOnly;
    renderPlaces();
  }
  if (action === "toggle-wish") {
    const id = button.dataset.id;
    const list = state.plan.wishlist;
    const index = list.indexOf(id);
    if (index >= 0) list.splice(index, 1);
    else list.push(id);
    refreshAll();
  }
  if (action === "add-to") {
    addPlace(button.dataset.id, button.dataset.date, button.dataset.slot);
    refreshAll();
  }
  if (action === "toggle-date") {
    const iso = button.dataset.date;
    if (state.plan.days[iso]) {
      const count = SLOTS.reduce((sum, slot) => sum + state.plan.days[iso][slot.id].length, 0);
      if (count && !confirm(`取消 ${shortDate(iso)}？这一天已经排了 ${count} 项。`)) return;
      delete state.plan.days[iso];
    } else {
      ensureDay(iso);
      state.focus = iso;
    }
    refreshAll();
  }
  if (action === "month") {
    const delta = Number(button.dataset.delta);
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() + delta, 1);
    renderPlan();
  }
  if (action === "pick") {
    state.picker = { date: button.dataset.date, slot: button.dataset.slot };
    state.placeId = null;
    renderModal();
  }
  if (action === "choose-place") {
    addPlace(button.dataset.id, state.picker.date, state.picker.slot);
    state.picker = null;
    refreshAll();
  }
  if (action === "remove") {
    state.plan.days[button.dataset.date][button.dataset.slot].splice(Number(button.dataset.index), 1);
    state.moveKey = "";
    refreshAll();
  }
  if (action === "up" || action === "down") {
    const list = state.plan.days[button.dataset.date][button.dataset.slot];
    const index = Number(button.dataset.index);
    const next = action === "up" ? index - 1 : index + 1;
    if (next >= 0 && next < list.length) {
      const [item] = list.splice(index, 1);
      list.splice(next, 0, item);
    }
    state.moveKey = "";
    refreshAll();
  }
  if (action === "move") {
    const key = `${button.dataset.date}|${button.dataset.slot}|${button.dataset.index}`;
    state.moveKey = state.moveKey === key ? "" : key;
    renderPlan();
  }
  if (action === "move-to") {
    const from = state.plan.days[button.dataset.fromDate][button.dataset.fromSlot];
    const [item] = from.splice(Number(button.dataset.index), 1);
    ensureDay(button.dataset.toDate);
    state.plan.days[button.dataset.toDate][button.dataset.toSlot].push(item);
    state.moveKey = "";
    refreshAll();
  }
  if (action === "add-custom") {
    const input = document.querySelector(`[data-custom="${button.dataset.date}|${button.dataset.slot}"]`);
    const text = input.value.trim();
    if (!text) return;
    state.plan.days[button.dataset.date][button.dataset.slot].push({ kind: "note", text });
    refreshAll();
  }
  if (action === "drop-day") {
    const iso = button.dataset.date;
    if (!confirm(`移出 ${shortDate(iso)}？`)) return;
    delete state.plan.days[iso];
    refreshAll();
  }
  if (action === "restore") {
    if (!confirm("用建议的九日行程覆盖现在的安排？")) return;
    state.plan = suggestedPlan();
    state.focus = "2026-12-19";
    state.month = new Date(2026, 11, 1);
    toast("已恢复 12 月 19 日到 27 日的建议");
    refreshAll();
  }
  if (action === "clear") {
    if (!confirm("清空所有日期和地点？")) return;
    state.plan = { days: {}, wishlist: [] };
    refreshAll();
  }
  if (action === "fix-palace") fixPalace();
  if (action === "print") {
    showView("plan");
    setTimeout(() => window.print(), 50);
  }
  if (action === "map-day") {
    state.mapDay = button.dataset.date;
    renderMapSide();
    refreshMap();
  }
});

document.body.addEventListener("input", (event) => {
  if (event.target.id === "q") {
    state.q = event.target.value;
    const grid = document.getElementById("card-grid");
    if (!grid) return;
    const cards = filteredPlaces().map((place) => {
      const where = placementsOf(place.id);
      const planned = where.length ? `<span class="tag pine">已排 ${where.map((item) => shortDate(item.date)).join("、")}</span>` : "";
      const wished = state.plan.wishlist.includes(place.id) ? `<span class="tag gold">想去</span>` : "";
      return `<button class="card place-card" data-action="open-place" data-id="${place.id}">
        ${photoHtml(place)}
        <div class="body">
          <div class="card-top"><span class="tag">${esc(CATS[place.cat])}</span><span class="muted">${esc(place.area)}</span></div>
          <h3>${esc(place.name)}</h3>
          <p>${esc(place.summary)}</p>
          <div class="meta"><span class="tag">${esc(place.ticket)}</span><span class="tag">${esc(place.duration)}</span>${planned}${wished}</div>
        </div>
      </button>`;
    }).join("");
    grid.innerHTML = cards || "<p class='muted'>没有符合的地点。</p>";
    bindBrokenImages(grid);
  }
  if (event.target.id === "picker-q") {
    const query = event.target.value.trim();
    document.querySelectorAll("#picker-list button").forEach((button) => {
      button.hidden = query && !button.textContent.includes(query);
    });
  }
  if (event.target.dataset.note) {
    state.plan.days[event.target.dataset.note].note = event.target.value;
    savePlan();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    state.placeId = null;
    state.picker = null;
    renderModal();
  }
});

renderHome();
renderPlaces();
renderPlan();
renderTips();
showView("home");
bindBrokenImages(document.body);
