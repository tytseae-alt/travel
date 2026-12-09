/* 台湾漫旅 — 多城市数据汇总 */
(function () {
  const taichung = window.CITY_TAICHUNG;
  const taipei = window.CITY_TAIPEI;

  /* 双城串联：12/19 下午抵台中 → 12/22 转台北 → 12/27 返程 */
  const combined = {
    id: "combined",
    label: "双城全程",
    meta: {
      brand: "台湾漫旅",
      title: "台中文艺海线 × 台北山海都会",
      subtitle: "九天八夜：12/19 下午抵台中，12/22 转台北，12/27 返程",
      heroLine:
        "从高美夕阳到台北天际，从新社古堡到九份灯火——按你们已订酒店编排的暖冬双城路线。",
      heroImage: "images/places/tp101/1.jpg",
      heroAlt: "台北101与都会天际线",
      impressionTitle: "两座城市，一种慢游节奏",
      impressionBody:
        "12/19 下午飞机落地台中，住叶绿宿・茶觉旅（建国路 173 号）至 12/22 退房；当日转往台北，住约克设计旅店（南阳街 13 号 4 楼）至 12/27 退房返程。12/21 为周一，已避开多处休园景点。",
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
        "自 2026-12-19 起共 9 天：首日下午起玩台中 → 12/22 转场 → 台北至 12/27 返程。住宿已固定，行程以实际酒店为据。",
      hotelTitle: "已预订住宿",
      hotelIntro:
        "台中：叶绿宿・茶觉旅（建国路 173 号）12/19–22。台北：约克设计旅店（南阳街 13 号 4 楼）12/22–27。",
      duration: "9 天",
      bestSeason: "10–12 月",
      temp: "16–23°C",
      defaultStart: "2026-12-19",
      days: 9,
    },
    foods: [...taichung.foods.slice(0, 2), ...taipei.foods.slice(0, 2)],
    hotels: [...taichung.hotels, ...taipei.hotels],
    tips: [
      {
        title: "高铁转场（12/22）",
        body: "上午 11:00 前自叶绿宿退房，可先逛彩虹眷村（周二开放），再搭高铁北上（约 1 小时）。下午至台北车站步行入住约克设计旅店，傍晚起安排中正纪念堂／永康街与台北 101 夜景。",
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
        title: "彩虹眷村 → 高铁北上 → 台北101夜景",
        theme: "双城转场",
        slots: {
          morning: ["rainbow"],
          afternoon: ["cks", "yongkang"],
          evening: ["tp101", "dintaifung"],
          stay: "叶绿宿退房 → 入住约克设计旅店",
          hotel: "yorkhotel",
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
        hotel: day.slots.hotel || "",
      },
    };
  }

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
