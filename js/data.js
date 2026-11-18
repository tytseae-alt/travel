/* 台湾漫旅 — 多城市数据汇总 */
(function () {
  const taichung = window.CITY_TAICHUNG;
  const taipei = window.CITY_TAIPEI;

  /* 双城串联：12/19–21 台中 → 12/22 转场台北 → 12/23–27 台北 */
  const combined = {
    id: "combined",
    label: "双城全程",
    meta: {
      brand: "台湾漫旅",
      title: "台中文艺海线 × 台北山海都会",
      subtitle: "九天八夜：先台中四日慢活，再转场台北山海奇景",
      heroLine:
        "从高美夕阳到台北天际，从新社古堡到九份灯火——一条可自行编排的暖冬双城路线。",
      heroImage: "images/places/tp101/1.jpg",
      heroAlt: "台北101与都会天际线",
      impressionTitle: "两座城市，一种慢游节奏",
      impressionBody:
        "先在台中感受文艺绿道与海线夕阳，再北上台北拥抱博物馆、山海秘境与夜市百味。12 月气候凉爽，建议备防风外套；12/22 为转场日，上午结束台中重点后搭高铁北上，傍晚起衔接台北 101 夜景。",
      impressionImages: [
        "images/places/gaomei/2.jpg",
        "images/places/xinshe/2.jpg",
        "images/places/tp101/4.jpg",
        "images/places/jiufen/1.jpg",
      ],
      mustTitle: "双城必访精选",
      mustIds: ["gaomei", "xinshe", "tp101", "jiufen"],
      foodTitle: "南北味蕾连线",
      itineraryTitle: "双城推荐动线（可于日历微调）",
      itineraryIntro:
        "默认自 2026-12-19 起共 9 天：台中 Day1–3 → 转场日 → 台北野柳九份至象山收尾。日历规划器可增删景点。",
      hotelTitle: "分段住宿建议",
      hotelIntro: "台中段住草悟道／七期；台北段住中正或信义，转场日可退房后寄放行李再北上。",
      duration: "9 天",
      bestSeason: "10–12 月",
      temp: "16–23°C",
      defaultStart: "2026-12-19",
      days: 9,
    },
    foods: [...taichung.foods.slice(0, 2), ...taipei.foods.slice(0, 2)],
    hotels: [...taichung.hotels.slice(0, 2), ...taipei.hotels.slice(0, 3)],
    tips: [
      {
        title: "高铁转场（12/22）",
        body: "建议上午完成台中歌剧院或科博馆其一，中午前后自台中高铁站北上（约 1 小时），下午入住或寄放行李后前往信义区，晚上冲台北 101 观景台与鼎泰丰。",
      },
      ...taichung.tips.slice(0, 2),
      ...taipei.tips.slice(1, 4),
    ],
    places: { ...taichung.places, ...taipei.places },
    itinerary: [
      cloneDay(taichung.itinerary[0], 1),
      cloneDay(taichung.itinerary[1], 2),
      cloneDay(taichung.itinerary[2], 3),
      {
        day: 4,
        title: "台中收尾 → 高铁北上 → 台北101夜景",
        theme: "双城转场",
        slots: {
          morning: ["theater"],
          afternoon: ["nmns"],
          evening: ["tp101", "dintaifung"],
          stay: "转往台北，入住中正或信义区",
        },
      },
      cloneDay(taipei.itinerary[1], 5),
      cloneDay(taipei.itinerary[2], 6),
      cloneDay(taipei.itinerary[3], 7),
      cloneDay(taipei.itinerary[4], 8),
      cloneDay(taipei.itinerary[5], 9),
    ],
  };

  function cloneDay(day, n) {
    return {
      day: n,
      title: day.title,
      theme: day.theme,
      slots: {
        morning: [...(day.slots.morning || [])],
        afternoon: [...(day.slots.afternoon || [])],
        evening: [...(day.slots.evening || [])],
        stay: day.slots.stay || "",
      },
    };
  }

  /* 合并 must 所需：双城 mustIds 跨城市，places 已合并 */
  window.TRIP_CITIES = {
    taichung,
    taipei,
    combined,
  };

  window.TRIP_DATA = {
    brand: "台湾漫旅",
    defaultCity: "combined",
    cities: window.TRIP_CITIES,
  };
})();
