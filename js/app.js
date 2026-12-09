(() => {
  const STORAGE_PREFIX = "taiwan-trip-plan-";

  const state = {
    cityId: window.TRIP_DATA.defaultCity || "combined",
    calYear: 2026,
    calMonth: 11,
    startDate: null,
    dayCount: null,
    plan: null,
    activePlaceId: null,
    galleryIndex: 0,
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function city() {
    return window.TRIP_CITIES[state.cityId];
  }

  function allPlaces() {
    return city().places;
  }

  function placeById(id) {
    return allPlaces()[id] || window.CITY_TAICHUNG.places[id] || window.CITY_TAIPEI.places[id];
  }

  function parseDate(str) {
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDays(date, n) {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }

  function cnWeekday(date) {
    return ["日", "一", "二", "三", "四", "五", "六"][date.getDay()];
  }

  function storageKey() {
    return STORAGE_PREFIX + state.cityId;
  }

  function defaultPlanFromTemplate(startStr, dayCount) {
    const start = parseDate(startStr);
    const itinerary = city().itinerary;
    const days = [];
    for (let i = 0; i < dayCount; i++) {
      const date = addDays(start, i);
      const tmpl = itinerary[i] || {
        day: i + 1,
        title: `自由安排 · 第 ${i + 1} 天`,
        slots: { morning: [], afternoon: [], evening: [], stay: "" },
      };
      days.push({
        date: formatDate(date),
        title: tmpl.title,
        theme: tmpl.theme || "",
        morning: [...(tmpl.slots.morning || [])],
        afternoon: [...(tmpl.slots.afternoon || [])],
        evening: [...(tmpl.slots.evening || [])],
        stay: tmpl.slots.stay || "",
      });
    }
    return { cityId: state.cityId, start: startStr, dayCount, days };
  }

  function emptyPlan(startStr, dayCount) {
    const start = parseDate(startStr);
    const days = [];
    for (let i = 0; i < dayCount; i++) {
      days.push({
        date: formatDate(addDays(start, i)),
        title: `第 ${i + 1} 天 · 自定义`,
        theme: "",
        morning: [],
        afternoon: [],
        evening: [],
        stay: "",
      });
    }
    return { cityId: state.cityId, start: startStr, dayCount, days };
  }

  function loadSavedPlan() {
    try {
      const raw = localStorage.getItem(storageKey());
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function resetCityState(preferSaved = true) {
    const meta = city().meta;
    const saved = preferSaved ? loadSavedPlan() : null;
    state.startDate = saved?.start || meta.defaultStart;
    state.dayCount = saved?.dayCount || meta.days;
    const d = parseDate(state.startDate);
    state.calYear = d.getFullYear();
    state.calMonth = d.getMonth();
    state.plan = saved || defaultPlanFromTemplate(state.startDate, state.dayCount);
  }

  /* ---------- Nav / reveal / slider ---------- */
  function initNav() {
    const nav = $("#siteNav");
    const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  let sliderTimer = null;
  function initImpressionSlider() {
    if (sliderTimer) clearInterval(sliderTimer);
    const imgs = $$("#impressionSlider img");
    if (imgs.length < 2) return;
    let i = 0;
    sliderTimer = setInterval(() => {
      imgs[i].classList.remove("is-active");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("is-active");
    }, 3800);
  }

  /* ---------- City switch ---------- */
  function initCitySwitch() {
    const root = $("#citySwitch");
    root.innerHTML = Object.values(window.TRIP_CITIES)
      .map(
        (c) =>
          `<button type="button" class="city-chip${c.id === state.cityId ? " is-active" : ""}" data-city="${c.id}">${c.label}</button>`
      )
      .join("");
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-city]");
      if (!btn || btn.dataset.city === state.cityId) return;
      state.cityId = btn.dataset.city;
      $$(".city-chip", root).forEach((b) =>
        b.classList.toggle("is-active", b.dataset.city === state.cityId)
      );
      resetCityState(true);
      renderCity();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function renderHero() {
    const m = city().meta;
    $(".nav-brand").textContent = m.brand;
    document.title = `${m.brand} · ${m.title}`;
    const heroImg = $(".hero-media img");
    heroImg.src = m.heroImage;
    heroImg.alt = m.heroAlt || "";
    $(".hero-brand").textContent = m.brand;
    $(".hero-line").textContent = m.heroLine;
  }

  function renderImpression() {
    const m = city().meta;
    $("#impressionTitle").textContent = m.impressionTitle;
    $("#impressionBody").textContent = m.impressionBody;
    $("#statDuration").textContent = m.duration;
    $("#statSeason").textContent = m.bestSeason;
    $("#statTemp").textContent = m.temp;
    const slider = $("#impressionSlider");
    slider.innerHTML = m.impressionImages
      .map((src, i) => `<img class="${i === 0 ? "is-active" : ""}" src="${src}" alt="" />`)
      .join("");
    initImpressionSlider();
  }

  function renderMust() {
    const m = city().meta;
    $("#mustTitle").textContent = m.mustTitle;
    const ids = m.mustIds || [];
    const grid = $("#mustGrid");
    if (ids.length >= 4) {
      grid.className = "must-grid must-grid-4";
      grid.innerHTML = ids
        .map((id) => {
          const p = placeById(id);
          return `
          <button class="place-tile" type="button" data-place="${id}">
            <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
            <div class="place-tile-body">
              <div class="tag">${p.tag}</div>
              <h3>${p.name}</h3>
              <p>${p.short}</p>
            </div>
          </button>`;
        })
        .join("");
      return;
    }
    grid.className = "must-grid";
    const [main, ...rest] = ids;
    const mainP = placeById(main);
    grid.innerHTML = `
      <button class="place-tile" type="button" data-place="${main}">
        <img src="${mainP.images[0]}" alt="${mainP.name}" loading="lazy" />
        <div class="place-tile-body">
          <div class="tag">${mainP.tag}</div>
          <h3>${mainP.name}</h3>
          <p>${mainP.short}</p>
        </div>
      </button>
      <div class="must-side">
        ${rest
          .map((id) => {
            const p = placeById(id);
            return `
            <button class="place-tile" type="button" data-place="${id}">
              <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
              <div class="place-tile-body">
                <div class="tag">${p.tag}</div>
                <h3>${p.name}</h3>
                <p>${p.short}</p>
              </div>
            </button>`;
          })
          .join("")}
      </div>`;
  }

  function renderFoods() {
    const m = city().meta;
    $("#foodTitle").textContent = m.foodTitle;
    const foods = city().foods;
    $("#foodRow").className = `food-row food-cols-${Math.min(foods.length, 4)}`;
    $("#foodRow").innerHTML = foods
      .map(
        (f) => `
      <article class="food-item">
        <h3>${f.name}</h3>
        <p>${f.desc}</p>
        <div class="tip">小提示：${f.tip}</div>
      </article>`
      )
      .join("");
  }

  function renderHotels() {
    const m = city().meta;
    $("#hotelTitle").textContent = m.hotelTitle;
    $("#hotelIntro").textContent = m.hotelIntro;
    const hotels = city().hotels;
    $("#hotelList").className = `hotel-list hotel-cols-${Math.min(hotels.length, 5)}`;
    const hotelPlaceIds = {
      "叶绿宿・茶觉旅（台中车站馆）": "greenhotel",
      "约克设计旅店": "yorkhotel",
    };
    $("#hotelList").innerHTML = hotels
      .map((h) => {
        const pid = hotelPlaceIds[h.name];
        const openAttr = pid ? ` data-place="${pid}" role="button" tabindex="0"` : "";
        return `
      <article class="hotel${pid ? " hotel-booked" : ""}"${openAttr}>
        <h3>${h.name}</h3>
        <div class="price">${h.price}</div>
        <p>${h.area} · ${h.note}</p>
      </article>`;
      })
      .join("");
  }

  function renderTips() {
    $("#tipsList").innerHTML = city()
      .tips.map(
        (t) => `
      <article class="tip-item">
        <h3>${t.title}</h3>
        <p>${t.body}</p>
      </article>`
      )
      .join("");
  }

  function slotLabel(key) {
    return { morning: "🌅 上午", afternoon: "☀️ 下午", evening: "🌙 晚上" }[key];
  }

  function renderItinerary() {
    const m = city().meta;
    $("#itineraryTitle").textContent = m.itineraryTitle;
    $("#itineraryIntro").textContent = m.itineraryIntro;
    const tabs = $("#dayTabs");
    const panels = $("#dayPanels");
    tabs.innerHTML = "";
    panels.innerHTML = "";
    const itinerary = city().itinerary;
    const start = parseDate(m.defaultStart);

    itinerary.forEach((day, idx) => {
      const date = formatDate(addDays(start, idx));
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = `day-tab${idx === 0 ? " is-active" : ""}`;
      tab.dataset.day = String(idx);
      tab.textContent = `Day ${day.day} · ${date}`;
      tabs.appendChild(tab);

      const firstPlaceId =
        day.slots.morning[0] || day.slots.afternoon[0] || day.slots.evening[0];
      const heroImg = placeById(firstPlaceId)?.images[0] || m.heroImage;

      const panel = document.createElement("div");
      panel.className = `day-panel${idx === 0 ? " is-active" : ""}`;
      panel.dataset.day = String(idx);
      panel.innerHTML = `
        <div class="day-hero">
          <div class="day-hero-text">
            <span class="eyebrow">Day ${day.day} · ${date}</span>
            <h3>${day.title}</h3>
            <p>主题：${day.theme || "慢游"}。点击下方景点查看照片、开放时间与交通。</p>
          </div>
          <div class="day-hero-media">
            <img src="${heroImg}" alt="" loading="lazy" />
          </div>
        </div>
        ${["morning", "afternoon", "evening"]
          .map((slot) => {
            const ids = day.slots[slot] || [];
            if (!ids.length) return "";
            return `
              <div class="slot">
                <div class="slot-label">${slotLabel(slot)}</div>
                <div class="slot-places">
                  ${ids
                    .map((id) => {
                      const p = placeById(id);
                      if (!p) return "";
                      return `
                        <button class="slot-card" type="button" data-place="${id}">
                          <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
                          <div>
                            <h4>${p.name}</h4>
                            <p>${p.short}</p>
                          </div>
                          <span class="open-detail">详情 ›</span>
                        </button>`;
                    })
                    .join("")}
                </div>
              </div>`;
          })
          .join("")}
        <div class="day-stay">🏨 ${
          day.slots.hotel
            ? `<button type="button" class="hotel-link" data-place="${day.slots.hotel}">${day.slots.stay || placeById(day.slots.hotel)?.name || ""}</button>`
            : day.slots.stay || ""
        }</div>`;
      panels.appendChild(panel);
    });

    tabs.onclick = (e) => {
      const btn = e.target.closest(".day-tab");
      if (!btn) return;
      $$(".day-tab").forEach((t) => t.classList.remove("is-active"));
      $$(".day-panel").forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      $(`.day-panel[data-day="${btn.dataset.day}"]`).classList.add("is-active");
    };
  }

  /* ---------- Modal ---------- */
  function openModal(placeId, imgIndex = 0) {
    const p = placeById(placeId);
    if (!p) return;
    state.activePlaceId = placeId;
    state.galleryIndex = imgIndex;
    $("#modalTag").textContent = p.tag;
    $("#modalTitle").textContent = p.name;
    $("#modalAbout").textContent = p.about;
    $("#modalHours").textContent = p.hours;
    $("#modalTicket").textContent = p.ticket;
    $("#modalAccess").textContent = p.access;
    $("#modalStay").textContent = p.stay;
    $("#modalCredit").textContent = p.credit || "";
    renderGallery(p);
    fillAddDaySelect();
    const modal = $("#placeModal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#placeModal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderGallery(p) {
    const g = $("#modalGallery");
    const main = p.images[state.galleryIndex] || p.images[0];
    g.innerHTML = `
      <div class="gallery-main"><img src="${main}" alt="${p.name}" /></div>
      <div class="gallery-thumbs">
        ${p.images
          .map(
            (src, i) => `
          <button type="button" class="${i === state.galleryIndex ? "is-active" : ""}" data-idx="${i}">
            <img src="${src}" alt="${p.name} 照片 ${i + 1}" />
          </button>`
          )
          .join("")}
      </div>`;
    g.querySelector(".gallery-thumbs").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-idx]");
      if (!btn) return;
      state.galleryIndex = Number(btn.dataset.idx);
      renderGallery(p);
    });
  }

  function fillAddDaySelect() {
    $("#addDaySelect").innerHTML = state.plan.days
      .map(
        (d, i) =>
          `<option value="${i}">Day ${i + 1} · ${d.date}（周${cnWeekday(parseDate(d.date))}）</option>`
      )
      .join("");
  }

  function initModal() {
    $("#placeModal").addEventListener("click", (e) => {
      if (e.target.matches("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    $("#addFromModal").addEventListener("click", () => {
      addPlaceToPlan(Number($("#addDaySelect").value), $("#addSlotSelect").value, state.activePlaceId);
      closeModal();
      $("#planner").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- Calendar & planner ---------- */
  function renderCalendar() {
    const grid = $("#calendarGrid");
    $("#calTitle").textContent = `${state.calYear}年${state.calMonth + 1}月`;
    const first = new Date(state.calYear, state.calMonth, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const start = parseDate(state.startDate);
    const end = addDays(start, state.dayCount - 1);
    const dows = ["日", "一", "二", "三", "四", "五", "六"]
      .map((d) => `<div class="cal-dow">${d}</div>`)
      .join("");
    let cells = "";
    for (let i = 0; i < startPad; i++) cells += `<button class="cal-day" disabled></button>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(state.calYear, state.calMonth, d);
      const iso = formatDate(date);
      const classes = ["cal-day"];
      if (iso === formatDate(start)) classes.push("is-start", "in-range");
      else if (iso === formatDate(end)) classes.push("is-end", "in-range");
      else if (date >= start && date <= end) classes.push("in-range");
      cells += `<button type="button" class="${classes.join(" ")}" data-date="${iso}">${d}</button>`;
    }
    grid.innerHTML = dows + cells;
    grid.onclick = (e) => {
      const btn = e.target.closest(".cal-day[data-date]");
      if (!btn) return;
      state.startDate = btn.dataset.date;
      $("#startDate").value = state.startDate;
      state.plan = defaultPlanFromTemplate(state.startDate, state.dayCount);
      renderCalendar();
      renderPlanBoard();
      fillAddDaySelect();
    };
  }

  function placeOptionsHtml() {
    return Object.values(allPlaces())
      .map((p) => `<option value="${p.id}">${p.name}</option>`)
      .join("");
  }

  function renderPlanBoard() {
    const root = $("#planDays");
    const opts = placeOptionsHtml();
    root.innerHTML = state.plan.days
      .map((day, dayIndex) => {
        const slots = ["morning", "afternoon", "evening"]
          .map((slot) => {
            const chips = (day[slot] || [])
              .map((id, idx) => {
                const p = placeById(id);
                if (!p) return "";
                return `
                <span class="chip">
                  <button type="button" data-open="${id}">${p.name}</button>
                  <button type="button" aria-label="移除" data-remove="${dayIndex}:${slot}:${idx}">×</button>
                </span>`;
              })
              .join("");
            return `
              <div class="plan-slot-row">
                <div class="label">${slotLabel(slot).replace(/^[^\s]+\s/, "")}</div>
                <div class="chip-list">${chips || '<span style="color:var(--ink-soft);font-size:0.85rem">尚未安排</span>'}</div>
              </div>`;
          })
          .join("");
        return `
          <article class="plan-day">
            <h4>
              <span>Day ${dayIndex + 1} · ${day.date} 周${cnWeekday(parseDate(day.date))}</span>
              <span style="font-size:0.9rem;color:var(--ink-soft);font-family:var(--font-body)">${day.title}</span>
            </h4>
            ${slots}
            <div class="add-place-row">
              <select data-add-place="${dayIndex}">${opts}</select>
              <select data-add-slot="${dayIndex}">
                <option value="morning">上午</option>
                <option value="afternoon">下午</option>
                <option value="evening">晚上</option>
              </select>
              <button class="btn btn-primary" type="button" data-add-btn="${dayIndex}">加入</button>
            </div>
          </article>`;
      })
      .join("");
  }

  function addPlaceToPlan(dayIndex, slot, placeId) {
    if (!state.plan.days[dayIndex]) return;
    const list = state.plan.days[dayIndex][slot];
    if (!list.includes(placeId)) list.push(placeId);
    renderPlanBoard();
    fillAddDaySelect();
  }

  function removePlaceFromPlan(dayIndex, slot, idx) {
    state.plan.days[dayIndex][slot].splice(idx, 1);
    renderPlanBoard();
  }

  function buildSummaryText() {
    const m = city().meta;
    const lines = [
      `【${m.brand}】自订行程摘要 · ${city().label}`,
      `出发：${state.plan.start} · 共 ${state.plan.dayCount} 天`,
      "",
    ];
    state.plan.days.forEach((day, i) => {
      lines.push(`Day ${i + 1}  ${day.date}（周${cnWeekday(parseDate(day.date))}）  ${day.title}`);
      ["morning", "afternoon", "evening"].forEach((slot) => {
        const names = (day[slot] || []).map((id) => placeById(id)?.name).filter(Boolean);
        if (names.length) lines.push(`  ${slotLabel(slot)}：${names.join("、")}`);
      });
      if (day.stay) lines.push(`  住宿 / 备注：${day.stay}`);
      lines.push("");
    });
    return lines.join("\n");
  }

  function syncPlannerControls() {
    $("#startDate").value = state.startDate;
    const sel = $("#dayCount");
    const needed = [3, 4, 5, 6, 9];
    if (!needed.includes(state.dayCount)) needed.push(state.dayCount);
    sel.innerHTML = needed
      .sort((a, b) => a - b)
      .map((n) => `<option value="${n}"${n === state.dayCount ? " selected" : ""}>${n} 天</option>`)
      .join("");
  }

  function initPlanner() {
    $("#calPrev").addEventListener("click", () => {
      state.calMonth -= 1;
      if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear -= 1;
      }
      renderCalendar();
    });
    $("#calNext").addEventListener("click", () => {
      state.calMonth += 1;
      if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear += 1;
      }
      renderCalendar();
    });

    $("#applyDates").addEventListener("click", () => {
      state.startDate = $("#startDate").value || city().meta.defaultStart;
      state.dayCount = Number($("#dayCount").value);
      const d = parseDate(state.startDate);
      state.calYear = d.getFullYear();
      state.calMonth = d.getMonth();
      state.plan = defaultPlanFromTemplate(state.startDate, state.dayCount);
      renderCalendar();
      renderPlanBoard();
      fillAddDaySelect();
    });

    $("#resetPlan").addEventListener("click", () => {
      state.startDate = $("#startDate").value || city().meta.defaultStart;
      state.dayCount = Number($("#dayCount").value);
      state.plan = emptyPlan(state.startDate, state.dayCount);
      renderCalendar();
      renderPlanBoard();
      fillAddDaySelect();
      $("#planSummary").hidden = true;
    });

    $("#planDays").addEventListener("click", (e) => {
      const openId = e.target.closest("[data-open]")?.dataset.open;
      if (openId) return openModal(openId);
      const remove = e.target.closest("[data-remove]")?.dataset.remove;
      if (remove) {
        const [dayIndex, slot, idx] = remove.split(":");
        return removePlaceFromPlan(Number(dayIndex), slot, Number(idx));
      }
      const addBtn = e.target.closest("[data-add-btn]");
      if (addBtn) {
        const dayIndex = Number(addBtn.dataset.addBtn);
        addPlaceToPlan(
          dayIndex,
          $(`select[data-add-slot="${dayIndex}"]`).value,
          $(`select[data-add-place="${dayIndex}"]`).value
        );
      }
    });

    $("#savePlan").addEventListener("click", () => {
      localStorage.setItem(storageKey(), JSON.stringify(state.plan));
      const box = $("#planSummary");
      box.hidden = false;
      box.textContent = "已保存到本机浏览器。\n\n" + buildSummaryText();
    });
    $("#exportPlan").addEventListener("click", () => {
      const box = $("#planSummary");
      box.hidden = false;
      box.textContent = buildSummaryText();
    });
    $("#printPlan").addEventListener("click", () => {
      const box = $("#planSummary");
      box.hidden = false;
      box.textContent = buildSummaryText();
      window.print();
    });
  }

  function renderPlanner() {
    syncPlannerControls();
    renderCalendar();
    renderPlanBoard();
    $("#plannerIntro").textContent = `当前：${city().label}。默认自 ${city().meta.defaultStart} 起 ${city().meta.days} 天，可改出发日、天数，并增删早／午／晚景点。`;
  }

  function renderCity() {
    renderHero();
    renderImpression();
    renderMust();
    renderFoods();
    renderHotels();
    renderTips();
    renderItinerary();
    renderPlanner();
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  function initPlaceClicks() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-place]");
      if (btn) openModal(btn.dataset.place);
    });
  }

  function init() {
    resetCityState(true);
    initNav();
    initReveal();
    initCitySwitch();
    initModal();
    initPlanner();
    initPlaceClicks();
    renderCity();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
