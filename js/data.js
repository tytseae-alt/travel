/* 实用信息核对于 2026-11-19，来源见页面底部。票价与开放时间会调整。 */
const RESEARCHED = "2026-11-19";

const CATS = {
  all: "全部",
  temple: "寺庙",
  street: "老街商圈",
  nature: "自然",
  culture: "展馆",
  market: "夜市",
  food: "吃食",
  view: "观景",
  transit: "交通"
};

const AREAS = {
  all: "全部地区",
  taipei: "台北市区",
  north: "北海岸与山城",
  yangming: "阳明山猫空",
  taichung: "台中",
  nantou: "日月潭清境",
  food: "专门找吃的"
};

const SLOTS = [
  { id: "morning", name: "上午", hint: "清晨到午前" },
  { id: "noon", name: "中午", hint: "午间到下午" },
  { id: "night", name: "晚上", hint: "傍晚到夜里" }
];

const PLACES = [
  {
    id: "tpe",
    name: "桃园国际机场",
    area: "交通",
    areaKey: "taipei",
    cat: "transit",
    lat: 25.0797, lng: 121.2342,
    address: "桃园市大园区航站南路9号",
    hours: "航班时间各自不同",
    ticket: "机场捷运单程 NT$160",
    duration: "入境与搭车约 1–1.5 小时",
    transit: "直达车到台北车站约 35–39 分钟，普通车约 50 分钟，票价相同。",
    summary: "香港飞台北的落地机场。直达车有行李架，到台北车站最省事。",
    body: "香港国际机场直飞桃园，飞行时间大约 1 小时 20 分到 1 小时 40 分。落地后跟指示去机场捷运。直达车停台北车站、部分中途站和两座航厦，普通车站站都停。两人若行李多，哪班直达车先来就上哪班。",
    tips: ["每人买一张悠游卡，押金另计，捷运、台中公车和便利店都能刷。", "高铁票不能用悠游卡代替，要另外买。", "末班直达车大约晚上 11 点前后，更晚的航班准备出租车。"],
    photos: []
  },
  {
    id: "taipei-station",
    name: "台北车站",
    area: "交通",
    areaKey: "taipei",
    cat: "transit",
    lat: 25.0478, lng: 121.517,
    address: "台北市中正区北平西路3号",
    hours: "车站全天有人进出，商店较晚才开",
    ticket: "转乘另计",
    duration: "找路、寄行李约 20–40 分钟",
    transit: "机场捷运、台北捷运、台铁、高铁都在这一带，高铁在站内可转。",
    summary: "双城往返的枢纽。西门町、机场捷运和高铁都能从这里接上。",
    body: "第一天可以先把行李寄在酒店，再从这里出门。第五天去台中、第八天回台北，也都从台北车站进高铁。站体很大，预留找出口的时间。",
    tips: ["去台中高铁在台北车站就近上车，不必跑到南港或板桥，除非酒店更靠近那两站。", "周末车票先订对号座。标准车厢台北到台中全票 NT$700，自由座 NT$675。"],
    photos: []
  },
  {
    id: "thsr-txg",
    name: "台中高铁站（乌日）",
    area: "交通",
    areaKey: "taichung",
    cat: "transit",
    lat: 24.112, lng: 120.6158,
    address: "台中市乌日区站区二路8号",
    hours: "首班大约清晨，末班大约午夜前抵达",
    ticket: "台北—台中标准对号座 NT$700",
    duration: "台北出发 47–66 分钟",
    transit: "绿线捷运、台铁新乌日站、市区公车和出租车都在站外。",
    summary: "台中的高铁站在乌日，不是市中心的台中火车站。",
    body: "车程短，但出站后还要进市区。去彩虹眷村、逢甲、宫原眼科方向不同，先想好下一站再上车。对号座可提前约 29 天在台湾高铁网站或 T Express 订，早鸟折扣有限量。",
    tips: ["商务车厢全票 NT$1,250。", "回台北若卡在周六（12 月 26 日），对号座尽早订。", "别和台铁台中车站搞混，宫原眼科靠近的是台铁台中站。"],
    photos: []
  },
  {
    id: "longshan",
    name: "艋舺龙山寺",
    area: "台北万华",
    areaKey: "taipei",
    cat: "temple",
    lat: 25.0372, lng: 121.4999,
    address: "台北市万华区广州街211号",
    hours: "大约 06:00–22:00",
    ticket: "免费",
    duration: "约 1–1.5 小时",
    transit: "捷运板南线龙山寺站 1 号出口，步行约 3 分钟。",
    summary: "万华最热闹的古庙，雕花细，香火盛，适合作为台北的第一站。",
    body: "庙从清代传到现在，前殿、正殿和后殿可以慢慢看。12 月下午的光线适合拍屋檐。参观时小声一点，香火旺，怕烟可以站在院子两侧。逛完走到剥皮寮只要几分钟。",
    tips: ["不要用闪光灯对着正在拜的人。", "旁边广州街有牛肉面，可以把廖家排进同一段。", "周一也开，和故宫不一样。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taipei_Taiwan_Mengjia-Longshan-Temple-00.jpg/1280px-Taipei_Taiwan_Mengjia-Longshan-Temple-00.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Longshan_Temple%2C_Taipei_01.jpg/1280px-Longshan_Temple%2C_Taipei_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Taipei_Taiwan_Mengjia-Longshan-Temple-04.jpg/1280px-Taipei_Taiwan_Mengjia-Longshan-Temple-04.jpg"
    ]
  },
  {
    id: "bopiliao",
    name: "剥皮寮历史街区",
    area: "台北万华",
    areaKey: "taipei",
    cat: "street",
    lat: 25.0367, lng: 121.5033,
    address: "台北市万华区康定路173巷",
    hours: "老街巷弄可散步；展示馆大约周二至周日 09:00–17:00，周一休",
    ticket: "街区免费",
    duration: "约 40–60 分钟",
    transit: "从龙山寺步行可到。",
    summary: "红砖骑楼和清代街屋，比西门町安静，适合两个人慢慢走。",
    body: "户外巷弄本身就是景点。乡土教育中心的室内展周一不开放，12 月 19 日是周六，白天可以进去。街不长，不用排半天。",
    tips: ["想看室内就别排在周一。", "和龙山寺放在同一个下午最顺。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/%E5%89%9D%E7%9A%AE%E5%AF%AE_Bopiliao_Historic_Block_-_panoramio.jpg/1280px-%E5%89%9D%E7%9A%AE%E5%AF%AE_Bopiliao_Historic_Block_-_panoramio.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Bopiliao_Historic_Block_%E5%89%9D%E7%9A%AE%E5%AF%AE_-_panoramio.jpg/1920px-Bopiliao_Historic_Block_%E5%89%9D%E7%9A%AE%E5%AF%AE_-_panoramio.jpg"
    ]
  },
  {
    id: "ximen",
    name: "西门町",
    area: "台北万华",
    areaKey: "taipei",
    cat: "street",
    lat: 25.0422, lng: 121.5072,
    address: "台北市万华区西门町商圈",
    hours: "街道全天，商店大约 11:00 后到 22:00 前后",
    ticket: "逛街免费",
    duration: "晚上 2 小时足够",
    transit: "捷运板南线、松山新店线西门站。",
    summary: "年轻人的商圈，晚上灯亮、有街头表演，也适合第一次住台北。",
    body: "电影街、商店和小吃挤在几个街区里。12 月晚上大约 17:15 日落，天黑后更好逛。吃的多，正餐可以就地解决，不必再赶去别的商圈。",
    tips: ["酒店若选在西门，去机场捷运和台北车站都近。", "周末晚上人很多，贵重物品放前面。"],
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/4/49/Central_Pictures_New_World_Building_night_20061222.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/2011-05-24_In_front_of_KFC_Taipei_E-Mei_Restaurant.jpg"
    ]
  },
  {
    id: "redhouse",
    name: "西门红楼",
    area: "台北万华",
    areaKey: "taipei",
    cat: "culture",
    lat: 25.042, lng: 121.5067,
    address: "台北市万华区成都路10号",
    hours: "十字楼大约周二至周日 11:00–21:30，周一休馆",
    ticket: "广场免费，个别展览另售票",
    duration: "约 40 分钟",
    transit: "就在西门町里，西门站步行可到。",
    summary: "日治时期的红砖八角楼，现在是文创市集和小型展览。",
    body: "建筑本身值得绕一圈。周末市集摊位多，平日安静些。12 月 19 日晚上是周六，会比较热闹。只看建筑不必买票。",
    tips: ["若把西门町改到周一，红楼室内可能休息，广场仍可看。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Taipei_Taiwan_Red-House-Theater-02.jpg/1280px-Taipei_Taiwan_Red-House-Theater-02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Taipei_Taiwan_Red-House-Theater-01.jpg/1280px-Taipei_Taiwan_Red-House-Theater-01.jpg"
    ]
  },
  {
    id: "yehliu",
    name: "野柳地质公园",
    area: "北海岸",
    areaKey: "north",
    cat: "nature",
    lat: 25.2084, lng: 121.6906,
    address: "新北市万里区港东路167-1号",
    hours: "冬季 08:00–17:00，售票到 17:00。6–8 月才延到 18:00",
    ticket: "全票 NT$120，优待 NT$60，未满 6 岁免费",
    duration: "女王头一带约 1 小时，加单面山约 2–2.5 小时",
    transit: "台北车站国光 1815，或基隆客运 953、1068 到野柳。单程常要 1 小时以上。",
    summary: "北海岸的海蚀地貌，女王头、烛台石和蜂窝岩都在园里。",
    body: "12 月 20 日是周日，建议早到，风大。园区禁止骑车滑板，也不要跨过护栏。第一、二区是主要拍照点，第三区单面山更空、更耗时。游客中心可短暂寄行李。",
    tips: ["电话 02-24922016。电子票扫码入园。", "12 月走海岸要防风外套，鞋子要能防滑。", "和九份、十分排在同一天会比较赶，野柳放上午最合适。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Queen%27s_Head%2C_Yehliu_20060405.jpg/1280px-Queen%27s_Head%2C_Yehliu_20060405.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Queen%27s_head%2C_Yehliu_Geopark%2C_Taiwan_-_%E9%87%8E%E6%9F%B3%E5%9C%B0%E8%B3%AA%E5%85%AC%E5%9C%92%2C_%E5%8F%B0%E6%B9%BE_%2811353535854%29.jpg/1280px-Queen%27s_head%2C_Yehliu_Geopark%2C_Taiwan_-_%E9%87%8E%E6%9F%B3%E5%9C%B0%E8%B3%AA%E5%85%AC%E5%9C%92%2C_%E5%8F%B0%E6%B9%BE_%2811353535854%29.jpg"
    ]
  },
  {
    id: "shifen",
    name: "十分老街",
    area: "平溪",
    areaKey: "north",
    cat: "street",
    lat: 25.0413, lng: 121.7756,
    address: "新北市平溪区十分街",
    hours: "老街白天到晚上都有店，天灯随时可放，傍晚最好看",
    ticket: "老街免费。四色天灯大约 NT$200–250，单色大约 150–200",
    duration: "约 1.5–2 小时",
    transit: "台铁瑞芳转平溪线到十分站，火车会贴着老街开过。",
    summary: "铁轨穿街而过，可以写愿望、放天灯，再看火车近距离通过。",
    body: "天灯店很多，价格差不大。想少留残骸，可以问全纸环保天灯，大约 350 元起。火车来时铃会响，退到安全线外。大雨可能放不起来。瀑布在老街步行约 15–20 分钟外，要另留时间。",
    tips: ["12 月 20 日是周日，下午很挤。", "平溪天灯节在 2026 年 2 月底到元宵节，这次 12 月去是日常放灯，不是百灯齐飞。", "从野柳过来要换车，不要把交通时间估成市区捷运。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/New_Taipei_-_Shifen_Old_Street_%E5%8D%81%E5%88%86%E8%80%81%E8%A1%97_%282025%29_-_IMG_15.jpg/1280px-New_Taipei_-_Shifen_Old_Street_%E5%8D%81%E5%88%86%E8%80%81%E8%A1%97_%282025%29_-_IMG_15.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/TRA_DRC1029_and_Pingxi_Sky_Lanterns_at_Shifen_Old_Street_20171028.jpg/1280px-TRA_DRC1029_and_Pingxi_Sky_Lanterns_at_Shifen_Old_Street_20171028.jpg"
    ]
  },
  {
    id: "jiufen",
    name: "九份老街",
    area: "瑞芳",
    areaKey: "north",
    cat: "street",
    lat: 25.1095, lng: 121.8441,
    address: "新北市瑞芳区基山街、竖崎路一带",
    hours: "老街傍晚到夜里最有气氛，店家多开到 20:00 以后",
    ticket: "街道免费，茶馆和小吃各自付费",
    duration: "约 2–3 小时",
    transit: "基隆客运从瑞芳火车站上山，或从十分沿 102 线转车。",
    summary: "山城石阶和红灯笼。周日晚上人最多，但夜色也最像人们想象的九份。",
    body: "竖崎路陡，穿好走的鞋。招牌吃食是芋圆和草仔粿，一家尝一碗就够，不要每家都买。阿妹茶楼外观常被拿来和动画比较，店内要消费，也不是官方取景地。12 月山上比市区冷、风大。",
    tips: ["周日傍晚抵达刚刚好，太早会在山城干等天黑。", "回台北的末班车不要赌，先看基隆客运时刻，赶不上就出租车到瑞芳再搭台铁。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jiufen%2C_November_27%2C_2024_-_181.jpg/1280px-Jiufen%2C_November_27%2C_2024_-_181.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jiufen%2C_November_27%2C_2024_-_198.jpg/1280px-Jiufen%2C_November_27%2C_2024_-_198.jpg"
    ]
  },
  {
    id: "npm",
    name: "台北故宫博物院",
    area: "台北士林",
    areaKey: "taipei",
    cat: "culture",
    lat: 25.1024, lng: 121.5485,
    address: "台北市士林区至善路二段221号",
    hours: "周二至周日 09:00–17:00，16:30 停止售票。周一原则上休馆",
    ticket: "普通票 NT$350；持台湾证件优待 NT$150；未满 18 岁免费",
    duration: "认真看约 3 小时",
    transit: "捷运淡水信义线士林站，转红 30 路到故宫。",
    summary: "中华文物的重量级博物馆。这次行程里有一个必须改期的问题。",
    body: "常设展可以看书画、青铜、玉器和陶瓷。语音导览机大约 NT$200。线上购票不更便宜，但可以少排售票队，票券约 30 天内有效。大部分展厅可拍照，不要闪光灯和脚架。",
    tips: [
      "2026 年 12 月 21 日是周一，不在故宫公布的周一开馆日里（12 月只特别开 12 月 7 日）。这一天去会闭馆。",
      "翠玉白菜 2026 年 11 月 29 日结束在北院 N302 的展出，12 月 8 日到 2027 年 3 月 7 日改在嘉义南部院区。12 月 19–27 日人在台北，看不到这棵白菜。",
      "肉形石自 2026 年 9 月 15 日起回到北院的公告仍在，出发前再打开故宫「南北故宫　国宝荟萃」页确认。",
      "电话 (02)2881-2021。官网 npm.gov.tw ，购票 npm.fonticket.com。"
    ],
    warn: "monday-palace",
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/NationalPalace_MuseumFrontView.jpg/1280px-NationalPalace_MuseumFrontView.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Huabiao_National_Palace_Museum_Taipei.jpg/1280px-Huabiao_National_Palace_Museum_Taipei.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/National_Palace_Museum_%280155%29.JPG/1280px-National_Palace_Museum_%280155%29.JPG"
    ]
  },
  {
    id: "cks",
    name: "中正纪念堂与自由广场",
    area: "台北中正",
    areaKey: "taipei",
    cat: "culture",
    lat: 25.036, lng: 121.5199,
    address: "台北市中正区中山南路21号",
    hours: "主堂 09:00–18:00。公园大约 05:00–24:00。冬令降旗 17:10",
    ticket: "免费",
    duration: "约 1–1.5 小时",
    transit: "捷运红线中正纪念堂站。",
    summary: "蓝瓦白墙的大厅和很宽的广场，整点有仪队交接。",
    body: "自由广场牌楼和纪念堂是同一组建筑，不用拆成两个半天。仪队在民主大道，每天 9:00 到 17:00 的整点各一场，大约 15 分钟，下雨取消。12 月 21 日若故宫去不成，这里仍然开着，可以当成周一的白天行程。",
    tips: ["电话 02-2343-1100。", "想看交接，卡在整点前 10 分钟到阶梯下方。", "12 月日落早，17:10 降旗，广场晚上也适合散步。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Chiang_Kai-shek_memorial_amk.jpg/1280px-Chiang_Kai-shek_memorial_amk.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Chiang_Kai-shek_memorial_2_amk.jpg/1280px-Chiang_Kai-shek_memorial_2_amk.jpg"
    ]
  },
  {
    id: "t101",
    name: "台北101观景台",
    area: "信义",
    areaKey: "taipei",
    cat: "view",
    lat: 25.0339, lng: 121.5645,
    address: "台北市信义区信义路五段7号",
    hours: "每天 10:00–21:00，最后入场 20:15",
    ticket: "89 楼全票 NT$600，优待 NT$300；加 101 楼共 NT$980",
    duration: "约 1–1.5 小时",
    transit: "捷运红线台北101/世贸站。",
    summary: "看台北夜景最直接的地方。12 月想从黄昏看到入夜，大约 16:20 入场。",
    body: "2026 年 7 月 1 日起，售票和入口改在办公大楼 1 楼，不要再去购物中心 5 楼。高速电梯仍很快。一般票看 88、89 楼，风阻尼器在 88 楼。101 楼空中花园每人加 NT$380，场次大约 1 小时。快速通关 NT$1,200。Skyline 460 户外步道 NT$3,000，要预约，有身高和穿着限制。",
    tips: [
      "12 月日落大约 17:15。官方线上票常要选入场时段，并在该时段 30 分钟内报到。",
      "115 公分以下儿童免费，需购票成人陪同。台湾籍学生和 65 岁以上优待票 NT$300，外籍旅客按全票。",
      "电话 (02)8101-8898。低云时窗外会发白，室内仍可停留。",
      "商场周日到周四大约 11:00–21:30，周五六到 22:00。"
    ],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Taipei_101_Night_View.jpg/1280px-Taipei_101_Night_View.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Taipei_101_at_night_%2828_Dec_2025%29.jpg/1280px-Taipei_101_at_night_%2828_Dec_2025%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/05/Taipei_101_from_afar.jpg"
    ]
  },
  {
    id: "raohe",
    name: "饶河街观光夜市",
    area: "松山",
    areaKey: "taipei",
    cat: "market",
    lat: 25.0508, lng: 121.5775,
    address: "台北市松山区饶河街",
    hours: "大约 16:00–24:00，摊位陆续开",
    ticket: "入场免费",
    duration: "约 1.5 小时",
    transit: "捷运松山站，步行可到夜市牌楼。",
    summary: "101 看完夜景后很近的一条夜市，入口胡椒饼最有名。",
    body: "夜市是一条直街，比士林好走、比较不迷路。胡椒饼在牌楼底下，现烤要等。药炖排骨、牡蛎煎也常见。12 月晚上摊位热气重，街外会冷。",
    tips: ["和 101 放在同一个晚上是顺的，先看景再吃。", "不要太晚到，热门摊会收。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Pepper_bun_stall_under_the_Raohe_Night_Market_gate%2C_Taipei%2C_June_2019.jpg/1280px-Pepper_bun_stall_under_the_Raohe_Night_Market_gate%2C_Taipei%2C_June_2019.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Pepper_bun_at_Raohe_Street_Night_Market_20070622.jpg"
    ]
  },
  {
    id: "thermal",
    name: "北投地热谷",
    area: "北投",
    areaKey: "taipei",
    cat: "nature",
    lat: 25.1373, lng: 121.5105,
    address: "台北市北投区中山路、温泉路一带",
    hours: "建议白天看，蒸气浓时不要久留",
    ticket: "免费观景",
    duration: "约 30–40 分钟",
    transit: "捷运新北投站，再步行或转小巴上山。",
    summary: "青绿色的硫磺泉，常年冒烟，是北投最直观的一景。",
    body: "水很烫，全程看护栏内的泉眼就好。硫味重，气喘或不适就缩短停留。旁边可以接着去北投图书馆和温泉博物馆，两处步行可串。12 月比夏天好走。",
    tips: ["不要把公园门票和温泉水疗搞混，泡汤是另外的馆，按小时收费。", "若改行程，北投适合填进故宫休馆的周一上午。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Thermal_Valley_in_Beitou.jpg/1280px-Thermal_Valley_in_Beitou.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Brief_Note_of_Beitou_Thermal_Valley_Green_Sulfur_Spring_20120429.jpg/1280px-Brief_Note_of_Beitou_Thermal_Valley_Green_Sulfur_Spring_20120429.jpg"
    ]
  },
  {
    id: "beitou",
    name: "北投图书馆与温泉博物馆",
    area: "北投",
    areaKey: "taipei",
    cat: "culture",
    lat: 25.1366, lng: 121.5066,
    address: "台北市北投区光明路251号、中山路2号一带",
    hours: "博物馆大约周二至周日 09:00–17:00，周一多半休馆",
    ticket: "免费",
    duration: "两处合计约 1 小时",
    transit: "新北投站步行可到，和地热谷同一区。",
    summary: "一座木造图书馆，一座日式温泉公共浴场改建的博物馆。",
    body: "图书馆要安静，不能大声聊天，也不能当咖啡厅占用座位。温泉博物馆讲北投浴场的历史，建筑本身好看。两者和地热谷放在同一个上午很顺。12 月 22 日是周二，按常见休馆日可以进；若改到周一，先确认有没有开门。",
    tips: ["室内不可饮食。", "想泡汤要另外找温泉会馆，公共博物馆里不能泡。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Taipei_Public_Library_Beitou_Branch%2C_Taipei%2C_Taiwan.jpg/1280px-Taipei_Public_Library_Beitou_Branch%2C_Taipei%2C_Taiwan.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/1b/Beitou_Hot_Spring_Museum.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Beitou_Hot_Spring_Museum_and_TPL_Beitou_Branch_aerial_photograph_20210818.jpg/1280px-Beitou_Hot_Spring_Museum_and_TPL_Beitou_Branch_aerial_photograph_20210818.jpg"
    ]
  },
  {
    id: "tamsui",
    name: "淡水老街",
    area: "淡水",
    areaKey: "north",
    cat: "street",
    lat: 25.1694, lng: 121.4412,
    address: "新北市淡水区中正路老街",
    hours: "白天到晚上",
    ticket: "老街免费",
    duration: "约 1.5 小时",
    transit: "捷运淡水信义线直达淡水站。",
    summary: "河口小镇的老街，可以看观音山，节奏比九份松。",
    body: "老街小吃多，阿给、鱼丸是常见选择，吃一点即可。沿着河岸走到渡船头，风景比挤在街中间好。下午再上红毛城，时间刚好。",
    tips: ["周末人多，平日 12 月 22 日是周二，会舒服很多。", "想看日落不必死守老街，渔人码头的情人桥更合适。"],
    photos: []
  },
  {
    id: "fort",
    name: "淡水红毛城",
    area: "淡水",
    areaKey: "north",
    cat: "culture",
    lat: 25.1754, lng: 121.4328,
    address: "新北市淡水区中正路28巷1号",
    hours: "周二这类平日 09:30–17:00；周五部分时段及周末到 18:00。售票提前半小时停",
    ticket: "NT$80，当日票根可再进小白宫和沪尾炮台",
    duration: "约 1 小时",
    transit: "淡水站转红 26，或从老街上坡步行。",
    summary: "河口上方的红砖古堡，能看到淡水河和观音山。",
    body: "园里有主堡、英国领事官邸和清代城门。12 月 22 日是周二，按新北旅游网的时间收到 17:00，想看室内就别卡在闭馆前。新北市民等身份免票，香港旅客按 80 元。",
    tips: ["电话 02-26231001。", "坡有点陡。", "和老街放在同一个下午，先老街再上山，下山去渔人码头。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/%E7%B4%85%E6%AF%9B%E5%9F%8E_Fort_San_Domingo_-_panoramio_%282%29.jpg/1280px-%E7%B4%85%E6%AF%9B%E5%9F%8E_Fort_San_Domingo_-_panoramio_%282%29.jpg"
    ]
  },
  {
    id: "wharf",
    name: "淡水渔人码头情人桥",
    area: "淡水",
    areaKey: "north",
    cat: "view",
    lat: 25.1835, lng: 121.4135,
    address: "新北市淡水区观海路",
    hours: "园区开放，12 月日落大约 17:10",
    ticket: "免费",
    duration: "看日落约 1 小时",
    transit: "淡水站转公交，或从老街搭出租车约 15 分钟。",
    summary: "白色斜张桥，是淡水看日落的位置。",
    body: "12 月天黑得早，若红毛城 17:00 才出来，日落可能已经过了。想看余晖，就把红毛城提前，16:30 前到桥上。风比市区大。看完回台北市区再去行天宫，车程要算进去。",
    tips: ["桥会随风轻晃，怕高就走岸边。", "餐厅物价偏景观点，正餐可以回市区吃。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Tamsui_Lover%27s_Bridge_at_dusk_March_2026.jpg/1280px-Tamsui_Lover%27s_Bridge_at_dusk_March_2026.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/View_across_Tamsui_Fisherman%27s_Wharf_to_Lover_Bridge.jpg/1280px-View_across_Tamsui_Fisherman%27s_Wharf_to_Lover_Bridge.jpg"
    ]
  },
  {
    id: "xingtian",
    name: "行天宫",
    area: "台北中山",
    areaKey: "taipei",
    cat: "temple",
    lat: 25.0628, lng: 121.5336,
    address: "台北市中山区民权东路二段109号",
    hours: "大约清晨到 22:00",
    ticket: "免费，香也常免费提供",
    duration: "约 30–40 分钟",
    transit: "捷运行天宫站。",
    summary: "供奉关帝的大庙，气氛整齐安静，适合晚上回市区时短停。",
    body: "庙方强调清洁，地上几乎看不到香灰堆积。参拜跟着指示走，不要在殿内大声说话。从淡水回来，它在回西门或车站的路上，适合作为这一天的最后一站，而不是白天的主行程。",
    tips: ["不必买香。", "附近有晚餐选择，但不是夜市。"],
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/0/09/Hsing_Tian_Kong_20051228.jpg"
    ]
  },
  {
    id: "rainbow",
    name: "彩虹眷村",
    area: "台中南屯",
    areaKey: "taichung",
    cat: "street",
    lat: 24.1337, lng: 120.6098,
    address: "台中市南屯区春安路56巷25号，入口在岭东路一侧",
    hours: "周二至周日 09:00–17:00，周一休，除夕到初三休",
    ticket: "免费",
    duration: "30–60 分钟",
    transit: "台中车站 323 路到彩虹眷村（岭东路）。离高铁乌日站不远，出租车也快。",
    summary: "彩虹爷爷留下的彩绘眷村。人还在，画还在，但作者已经不在了。",
    body: "黄永阜于 2024 年 1 月辞世。村子在 2023 年 5 月修缮后重新开放，由台中市政府文化局管理。范围不大，看墙、拍照片、写一张祈福卡就够。旁边不好停车，公交或出租车更合适。",
    tips: ["12 月 23 日是周三，开馆。不要改到周一。", "早上到，中午以前离开，才赶得及下午的湿地夕阳。", "村很小，不要为它单独留出半天。"],
    warn: "monday-rainbow",
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Taichung_Rainbow_Village_45.jpg/1280px-Taichung_Rainbow_Village_45.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Taichung_Rainbow_Village_23.jpg/1280px-Taichung_Rainbow_Village_23.jpg"
    ]
  },
  {
    id: "miyahara",
    name: "宫原眼科",
    area: "台中中区",
    areaKey: "taichung",
    cat: "food",
    lat: 24.1377, lng: 120.6844,
    address: "台中市中区中山路20号",
    hours: "大约 10:00–22:00，以店家当日为准",
    ticket: "进店免费，冰淇淋和点心另买",
    duration: "约 40–60 分钟",
    transit: "台铁台中车站步行可到。注意不是高铁乌日站。",
    summary: "眼科旧楼改成的点心店，冰淇淋和伴手礼是主角。",
    body: "建筑值得看，队伍有时会排到街上，尤其假日和 12 月的节日装饰。它在旧城中心，和东海大学、高美湿地完全不顺路。若下午要追高美夕阳，建议把宫原改到另一天靠近台中车站的时候，例如回市区吃晚饭之前。",
    tips: ["太阳饼可以在这一带的一福堂、太阳堂买，不必只在宫原买。", "拍照可以，用餐尖峰要等位。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Miyahara%2C_Taichung%2C_Aug_2024.jpg/1280px-Miyahara%2C_Taichung%2C_Aug_2024.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Miyahara_Eye_Hospital_20180301.jpg/1280px-Miyahara_Eye_Hospital_20180301.jpg"
    ]
  },
  {
    id: "luce",
    name: "东海大学路思义教堂",
    area: "台中西屯",
    areaKey: "taichung",
    cat: "culture",
    lat: 24.1794, lng: 120.6006,
    address: "台中市西屯区台湾大道四段1727号东海大学内",
    hours: "日间开放参观，礼拜进行时请在外面等",
    ticket: "免费",
    duration: "约 30–40 分钟",
    transit: "公交到东海大学。校园要走路，车不能开到教堂门口。",
    summary: "薄壳结构的教堂，四面曲面向上收成，校园里很安静。",
    body: "贝聿铭早期作品。室内人少、声音轻。12 月的树和草地还绿。它在台中西边，和彩虹眷村、高美湿地放在去程上还算顺，不适合从宫原眼科绕过来再折返湿地。",
    tips: ["不要在礼拜时进殿拍照。", "校园大，导航设到路思义教堂，不要只设东海大学。"],
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/e/ec/Aerial_photo_of_Luce_Memorial_Chapel_02.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/c/cb/Aerial_photo_of_Luce_Memorial_Chapel_01.jpg"
    ]
  },
  {
    id: "gaomei",
    name: "高美湿地",
    area: "清水",
    areaKey: "taichung",
    cat: "nature",
    lat: 24.3116, lng: 120.5494,
    address: "台中市清水区大甲溪出海口",
    hours: "木栈道大致 08:00–18:00，但会按潮汐关闭，日落后禁止进入",
    ticket: "木栈道和永续利用区免费",
    duration: "约 1.5 小时",
    transit: "台铁清水站转 178 或 179 路。从台中市区开车或出租车大约 40–60 分钟。",
    summary: "风车、潮间带和夕阳。12 月要看木栈道当天开不开。",
    body: "栈道在涨潮前 1.5 小时关闭，退潮后 1.5 小时再开；大潮是前后 2 小时。风大时现场还会再改。12 月日落大约 17:10，想看天空之镜和夕阳，下午到、日落前离开。不要踩进云林莞草。风比市区冷很多。",
    tips: [
      "出发当天看高美湿地旅游网的木栈道开放时间，或台中海岸资源渔业发展所的公告。",
      "厕所在文兴宫、西安朝天宫一带，栈道上不多。",
      "若和宫原、路思义排在同一个下午，时间会碎。保夕阳，就删掉顺路以外的点。"
    ],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Wind_power_generation_in_Gaomei_Wetland.jpg/1280px-Wind_power_generation_in_Gaomei_Wetland.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/5/52/Wind_Generator_of_Gaomei_Wetland.JPG"
    ]
  },
  {
    id: "fengjia",
    name: "逢甲夜市",
    area: "台中西屯",
    areaKey: "taichung",
    cat: "market",
    lat: 24.1788, lng: 120.6465,
    address: "台中市西屯区文华路一带",
    hours: "大约 16:00 或 17:00 到午夜",
    ticket: "入场免费",
    duration: "约 2 小时",
    transit: "公交到逢甲大学。住逢甲的话走过去即可。",
    summary: "台中最大的夜市之一，创新小吃多，也适合当住宿区。",
    body: "起司洋芋、大肠包小肠、章鱼烧、地瓜球都很常见。夜市铺开好几条街，先绕一圈再决定买什么，以免拿着食物没法走。12 月 23 日是周三，比周末好走。",
    tips: ["从高美湿地回来，逢甲在回市区的方向上，晚上放这里是顺的。", "住逢甲则去高铁、去湿地都还方便，但旧城区宫原眼科要再坐一段车。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/1_fengjia_night_market_2019.jpg/1280px-1_fengjia_night_market_2019.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Salesman_in_the_crowd_at_Fengjia_Night_Market%2C_Taichung_20090801.jpg/1280px-Salesman_in_the_crowd_at_Fengjia_Night_Market%2C_Taichung_20090801.jpg"
    ]
  },
  {
    id: "sunmoon",
    name: "日月潭游湖",
    area: "南投鱼池",
    areaKey: "nantou",
    cat: "nature",
    lat: 23.8662, lng: 120.9108,
    address: "水社码头：南投县鱼池乡中山路一带",
    hours: "游艇大约 09:00–17:00，约 15–20 分钟一班",
    ticket: "环湖成人票大约 NT$300，学生团体 NT$250，孩童及长者优惠更低",
    duration: "环湖一圈含上下船约 1.5–2 小时",
    transit: "台中高铁站转台湾好行或客运，车程大约 1.5–2 小时。也可包车。",
    summary: "在水社、玄光寺、伊达邵三个码头之间坐船看湖。",
    body: "船逆时针走：水社 → 玄光寺 → 伊达邵 → 回到水社。票是环湖一圈，每个码头验票，不要弄丢。上午湖面比较清，下午容易起雾。浓雾或台风会停航。12 月 24 日是周四，不是缆车的保养周三。",
    tips: ["末班不要赌，水社末班大约 17:00，有的只绕一圈很少停留。", "想去文武庙要另外坐环湖巴士，船不靠文武庙码头。", "山上比台中冷，带外套。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Sun_Moon_Lake.jpg/1280px-Sun_Moon_Lake.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/View_before_the_Sun_Moon_Lake_Wen_Wu_Temple_20080502.jpg/1280px-View_before_the_Sun_Moon_Lake_Wen_Wu_Temple_20080502.jpg"
    ]
  },
  {
    id: "ropeway",
    name: "日月潭缆车",
    area: "伊达邵",
    areaKey: "nantou",
    cat: "view",
    lat: 23.8508, lng: 120.9366,
    address: "南投县鱼池乡中正路102号，日月潭端",
    hours: "平日 10:30–16:00；假日 10:00–16:30。每月第一个周三原则上停机",
    ticket: "来回全票 NT$380，优待 NT$300。只限当日来回一次",
    duration: "单程约 7–10 分钟，加上排队约 1 小时",
    transit: "船到伊达邵后步行可到缆车站。",
    summary: "从湖边拉到九族文化村，车上能看见潭面。不进九族也可以坐来回。",
    body: "只买缆车票的人要从日月潭这一端进。水晶车厢和一般车厢不同，以现场为准。九族门票大约另计，若只为了看湖，来回缆车就够，不必买九族全票。12 月 24 日是周四，12 月的第一个周三是 12 月 2 日，所以这天原则上不停机保养。平日 16:00 收车，下午场要早到。",
    tips: ["电话 049-2850666 转 9。", "雷雨会停驶。", "停车大小客车约 NT$150。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Nantou-County_Taiwan_Sun-Moon-Lake-Ropeway-02.jpg/1280px-Nantou-County_Taiwan_Sun-Moon-Lake-Ropeway-02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Nantou-County_Taiwan_Sun-Moon-Lake-Ropeway-03.jpg/1280px-Nantou-County_Taiwan_Sun-Moon-Lake-Ropeway-03.jpg"
    ]
  },
  {
    id: "wenwu",
    name: "日月潭文武庙",
    area: "日月潭北岸",
    areaKey: "nantou",
    cat: "temple",
    lat: 23.8668, lng: 120.9355,
    address: "南投县鱼池乡中正路63号",
    hours: "全天，20:00 后走侧门",
    ticket: "免费",
    duration: "约 40–60 分钟",
    transit: "环湖巴士。不要从伊达邵走路过来，北岸是另一段路。",
    summary: "阶梯很多的湖景庙，后殿能俯瞰日月潭。",
    body: "庙分前殿、武圣殿和大成殿，儒释道都在。台阶长，慢慢走。它和缆车不在同一个码头，同一天下午两个都去，要靠巴士或出租车，不能靠走路。12 月若起雾，湖面会被挡住，上午视线通常更好。",
    tips: ["电话 049-2855122。", "若时间只够一个湖景，优先游船；庙可以作为加项。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/%E6%97%A5%E6%9C%88%E6%BD%AD%E6%96%87%E6%AD%A6%E5%BB%9F_Sun_Moon_Lake_Wen-Wu_Temple_-_panoramio.jpg/1280px-%E6%97%A5%E6%9C%88%E6%BD%AD%E6%96%87%E6%AD%A6%E5%BB%9F_Sun_Moon_Lake_Wen-Wu_Temple_-_panoramio.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/View_before_the_Sun_Moon_Lake_Wen_Wu_Temple_20080502.jpg/1280px-View_before_the_Sun_Moon_Lake_Wen_Wu_Temple_20080502.jpg"
    ]
  },
  {
    id: "yizhong",
    name: "一中街商圈",
    area: "台中北区",
    areaKey: "taichung",
    cat: "street",
    lat: 24.1496, lng: 120.6848,
    address: "台中市北区一中街",
    hours: "下午到午夜，摊位傍晚后更齐",
    ticket: "逛街免费",
    duration: "约 1.5 小时",
    transit: "从日月潭回台中后，公交或出租车到一中。",
    summary: "学校旁边的夜市商圈，吃的便宜，衣服和小店多。",
    body: "比逢甲更偏学生。从日月潭回来已经不早，把晚饭放在这里比再赶去逢甲轻松。街不复杂，绕一圈就能吃饱。",
    tips: ["若白天已经很累，晚饭选一中，不要再排行程。"],
    photos: []
  },
  {
    id: "cingjing",
    name: "清境农场青青草原",
    area: "南投仁爱",
    areaKey: "nantou",
    cat: "nature",
    lat: 24.0615, lng: 121.1665,
    address: "南投县仁爱乡仁和路170号",
    hours: "每天 08:00–17:00",
    ticket: "全票 NT$270，优待 NT$210，半票 NT$130。另有保险行政费 NT$20 的身份",
    duration: "园内 2–3 小时",
    transit: "台中高铁转南投客运清境线，或包车。山路大约 2 小时以上，弯多。",
    summary: "海拔约 1700 米的高山牧场，能看羊，也能看山。",
    body: "绵羊秀在周六、周日、国定假日和寒暑假（周三除外）的 09:30、14:30。12 月 25 日是周五，圣诞节不是台湾国定假日，这天多半没有绵羊秀。马术秀每天 10:45、15:45。羊是放养，看管好包。平日在官方通路买全票，有当日 60 元购物折抵。",
    tips: [
      "电话 (049)280-2172。",
      "12 月早晚可能只有 5–10°C，中午阳光仍强。厚外套、帽子、防晒霜都要。",
      "下午容易起雾，看山放上午。",
      "门票、高空步道、小瑞士花园是三张票。"
    ],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/In_Qingjing_Farm_01.jpg/1280px-In_Qingjing_Farm_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/View_from_Green_Green_Grassland_overlooking_the_sheep_show_at_Cingjing_Farm_and_Mahebo_Fuji_Mountain_in_the_distance.jpg/1280px-View_from_Green_Green_Grassland_overlooking_the_sheep_show_at_Cingjing_Farm_and_Mahebo_Fuji_Mountain_in_the_distance.jpg"
    ]
  },
  {
    id: "skywalk",
    name: "清境高空观景步道",
    area: "清境",
    areaKey: "nantou",
    cat: "view",
    lat: 24.0522, lng: 121.1642,
    address: "清境农场沿线，故事馆、南商圈、蝴蝶园都有入口",
    hours: "大约 08:00–16:30，稍后只出不进",
    ticket: "全票大约 NT$50",
    duration: "单程 45–70 分钟",
    transit: "和农场同一条路。故事馆端在园区内，要先买农场票。",
    summary: "缓坡高架步道，能看草原和合欢山方向，推婴儿车相对友好。",
    body: "从北向南走是下坡。若只买步道票，从南商圈或蝴蝶园进。下午起雾时山会看不见，上午走更值回票价。",
    tips: ["和青青草原、小瑞士可以买套票，先比单买。", "12 月风大，步道上比草原更冷。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/View_from_Green_Green_Grassland_overlooking_the_sheep_show_at_Cingjing_Farm_and_Mahebo_Fuji_Mountain_in_the_distance.jpg/1280px-View_from_Green_Green_Grassland_overlooking_the_sheep_show_at_Cingjing_Farm_and_Mahebo_Fuji_Mountain_in_the_distance.jpg"
    ]
  },
  {
    id: "swiss",
    name: "小瑞士花园",
    area: "清境",
    areaKey: "nantou",
    cat: "view",
    lat: 24.0456, lng: 121.1602,
    address: "南投县仁爱乡定远新村",
    hours: "大约 09:00–21:00",
    ticket: "平日全票大约 NT$120，假日大约 NT$150",
    duration: "40–60 分钟",
    transit: "清境南端，国民宾馆和商店街旁边。",
    summary: "欧式花园和水上教堂，傍晚有水舞。园子不大。",
    body: "水舞大约每半小时一场，从早上到晚上。12 月 25 日是周五，按常见票价走平日。花园是人工造景，和青青草原的山不是同一种风景。若山路已经很累，它可以当作回程前的短停，不必强求留到晚上。",
    tips: ["电话 049-2803308。", "晚上灯亮适合拍照，但要牺牲回台中的时间。看歌剧院的话，下午就该下山。"],
    photos: []
  },
  {
    id: "opera",
    name: "台中国家歌剧院",
    area: "台中西屯",
    areaKey: "taichung",
    cat: "culture",
    lat: 24.1634, lng: 120.6404,
    address: "台中市西屯区惠来路二段101号",
    hours: "公共空间大约周二至周日白天到夜间开放，周一多半公休",
    ticket: "看建筑免费，演出另购票",
    duration: "约 40–60 分钟",
    transit: "公交到国立台中剧院站。近七期重划区。",
    summary: "伊东丰雄设计的曲墙建筑，晚上灯光和喷泉好看。",
    body: "不看演出也可以在中庭和壶穴步道里走。12 月 25 日是周五，建筑应开放；有没有适合的演出要另查售票，不要假设进门就能看戏。从清境下山若晚于 18:00，晚上来这里刚刚好，晚餐可在附近或逢甲。",
    tips: ["周一不要安排。", "和逢甲、路思义同在西屯，和宫原眼科、一中不在一区。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/National_Taichung_Theater.jpg/1280px-National_Taichung_Theater.jpg"
    ]
  },
  {
    id: "yangming",
    name: "阳明山小油坑与擎天岗",
    area: "阳明山",
    areaKey: "yangming",
    cat: "nature",
    lat: 25.1766, lng: 121.5474,
    address: "台北市北投区竹子湖路、菁山路一带",
    hours: "园区白天开放，遇大雾、结冰或风灾可能封路",
    ticket: "入园免费，停车另计",
    duration: "一处约 40 分钟，两处要留交通",
    transit: "捷运转公交上山，或出租车。从台北车站上山大约 40–70 分钟。",
    summary: "小油坑看喷气口，擎天岗是草原，偶尔有牛。12 月要看天气。",
    body: "两个点不在同一站，同一上午都去会紧。小油坑硫气重、步道短；擎天岗风大、步道平。12 月午后常起雾，上午去。和高铁回台北排在同一天可以，但猫空在城市另一头，三个点一天会来回穿越市区。",
    tips: ["带外套。硫气区不要奔跑，有不适就离开。", "牛在擎天岗若挡路，绕开，不要喂。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/202506_%E4%B8%83%E6%98%9F%E5%B1%B1%E9%A0%82%E7%99%BC%E7%94%9F%E6%BF%83%E9%9C%A7%E6%99%82%E7%9A%84%E5%B0%8F%E6%B2%B9%E5%9D%91_02.jpg/1280px-202506_%E4%B8%83%E6%98%9F%E5%B1%B1%E9%A0%82%E7%99%BC%E7%94%9F%E6%BF%83%E9%9C%A7%E6%99%82%E7%9A%84%E5%B0%8F%E6%B2%B9%E5%9D%91_02.jpg"
    ]
  },
  {
    id: "gondola",
    name: "猫空缆车",
    area: "木栅",
    areaKey: "yangming",
    cat: "view",
    lat: 24.9986, lng: 121.5808,
    address: "动物园站：台北市文山区新光路二段",
    hours: "平日 09:00–21:00，例假日 09:00–22:00。公布的周一保养日全天停驶",
    ticket: "单程全票 NT$180，一日票 NT$300。水晶车厢每人每趟加 NT$50",
    duration: "单程大约 20–30 分钟，随运转速度变化",
    transit: "捷运棕线动物园站 2 号出口即缆车。",
    summary: "从动物园拉到猫空，俯瞰台北盆地，上来喝茶。",
    body: "2026 年 12 月停驶日是 12 月 14 日和 12 月 28 日，都是周一保养。12 月 26 日是周六，例假日营运到 22:00，可以坐。优待票主要给台北市民、儿童和长者，香港旅客按全票。悠游卡当天第一次扣 180，第二次再扣 120 后就相当于一日票。",
    tips: ["客服 (02)2536-3001 转 9。", "大风、雷雨会停。", "不要和阳明山排得太满，两个都在台北边缘、方向相反。"],
    warn: "gondola",
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/a/a1/Maokong_Gondola_Taipei_Zoo_station_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Maokong_Gondola_Taipei_Zoo_station_03.jpg/1280px-Maokong_Gondola_Taipei_Zoo_station_03.jpg"
    ]
  },
  {
    id: "maokong",
    name: "猫空茶乡",
    area: "猫空",
    areaKey: "yangming",
    cat: "food",
    lat: 24.9686, lng: 121.5883,
    address: "台北市文山区指南路三段猫空",
    hours: "茶馆下午到晚上，以各家为准",
    ticket: "缆车另计，茶点大约每人 NT$300–600",
    duration: "喝茶约 1–1.5 小时",
    transit: "猫空缆车站出来就是茶街。也可公交，但缆车是风景的一部分。",
    summary: "山上的铁观音茶馆，有的座位能看夜景。",
    body: "木栅铁观音是这里的代表。选有景观座位的茶馆，两人一壶就够。12 月傍晚温度低，室内坐。茶街不大，不用安排成独立的一天。",
    tips: ["和缆车放在同一段。", "下山若要去士林夜市，等于从东南再跨到北边，吃完茶再赶夜市会晚。"],
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/6/63/Maokong.jpg"
    ]
  },
  {
    id: "shilin",
    name: "士林夜市",
    area: "士林",
    areaKey: "taipei",
    cat: "market",
    lat: 25.0879, lng: 121.5242,
    address: "台北市士林区大东路、基河路一带",
    hours: "大约下午到午夜，热门摊傍晚最齐",
    ticket: "入场免费",
    duration: "约 1.5–2 小时",
    transit: "捷运剑潭站或士林站。",
    summary: "台北最有名的夜市，鸡排、大饼包小饼、生煎都在这里。",
    body: "范围比饶河大，第一次去跟指示走，吃的集中在市场建筑和庙口。鸡排选现炸、有人排队的摊子，一份大约 70–120 元。豪大大名气大，不是唯一值得买的。12 月 26 日是周六，晚上非常挤。",
    tips: ["若白天已去阳明山又去猫空，晚上再跨去士林会很跳。阳明山和士林都在北台北，放在一起比夹一个猫空顺。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Shilin_Night_Market_02.jpg/1280px-Shilin_Night_Market_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Shilin_Night_Market_Dadong_Road.jpg/1280px-Shilin_Night_Market_Dadong_Road.jpg"
    ]
  },
  {
    id: "dihua",
    name: "迪化街",
    area: "大稻埕",
    areaKey: "taipei",
    cat: "street",
    lat: 25.0744, lng: 121.5098,
    address: "台北市大同区迪化街一段",
    hours: "店家大约 10:00–19:00，餐饮稍晚",
    ticket: "逛街免费",
    duration: "约 1.5 小时",
    transit: "捷运北门站或大桥头站，步行可到。",
    summary: "巴洛克老街，卖茶叶、干货和伴手礼。12 月下旬还不是年货大街。",
    body: "农历年前的年货大街人挤人，2027 年春节在 2 月上旬，年货高潮多半在 1 月。12 月 27 日来，店是开的，人少，适合买茶叶和点心。街屋值得抬头看。和松山文创不在同一区，但一个上午两边都走得完，只要别买太久。",
    tips: ["伴手礼这一天买，下午直接去机场，避免前几天带着走。", "南街更安静，北街店更密。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Buildings_along_Dihua_Street_07.23_%282%29.jpg/1280px-Buildings_along_Dihua_Street_07.23_%282%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/3/35/Aerial_photographs_of_Dihua_Street.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Dadaocheng_Wharf.jpg/1280px-Dadaocheng_Wharf.jpg"
    ]
  },
  {
    id: "songshan",
    name: "松山文创园区",
    area: "信义旁",
    areaKey: "taipei",
    cat: "culture",
    lat: 25.0438, lng: 121.5606,
    address: "台北市信义区光复南路133号",
    hours: "园区大约 09:00–18:00，店铺和展览各自不同，部分到 20:00 后",
    ticket: "园区免费，展览可能售票",
    duration: "约 1–1.5 小时",
    transit: "捷运市政府站或国父纪念馆站。",
    summary: "旧烟厂改成的文创园区，有设计店、展览和草坪。",
    body: "建筑是日治时期的烟厂，红砖和庭院适合慢慢走。离 101 不远，但离迪化街有一段捷运。最后一天若航班在下午，这里适合作为出门前的轻松一站，不要排需要长时间排队的展。",
    tips: ["先看当天有没有要买票的展，没有就当公园逛。", "回机场从台北车站搭机捷最直接，预留至少 3 小时给退房、乘车和登机。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80_%28%E5%8E%9F%E6%9D%BE%E5%B1%B1%E8%8F%B8%E5%BB%A0%29_-_panoramio.jpg/1280px-%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80_%28%E5%8E%9F%E6%9D%BE%E5%B1%B1%E8%8F%B8%E5%BB%A0%29_-_panoramio.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80%E7%94%9F%E6%85%8B%E6%B1%A0_20120127.jpg/1280px-%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80%E7%94%9F%E6%85%8B%E6%B1%A0_20120127.jpg"
    ]
  },
  {
    id: "beef-liao",
    name: "廖家牛肉面",
    area: "龙山寺旁",
    areaKey: "food",
    cat: "food",
    lat: 25.0378, lng: 121.4986,
    address: "台北市万华区广州街，龙山寺步行可到",
    hours: "午餐到晚餐，售完可能提前收",
    ticket: "一碗大约 NT$200 出头，以店内价目为准",
    duration: "用餐 40 分钟",
    transit: "和龙山寺同一站。",
    summary: "红烧牛肉面的老店之一，第一天逛完庙可以顺路吃。",
    body: "台北牛肉面的共同点是汤浓、面有劲。廖家就在龙山寺这条动线上，不必为了吃面再跨去中山。午晚都常排队。若当天已经安排夜市，中午吃面、晚上吃小吃，不要两顿都吃得很撑。",
    tips: ["小碗通常就够。", "店址与营业时间以门口公告为准。"],
    photos: []
  },
  {
    id: "beef-lin",
    name: "林东芳牛肉面",
    area: "中山南京东路",
    areaKey: "food",
    cat: "food",
    lat: 25.052, lng: 121.5432,
    address: "台北市中山区南京东路三段",
    hours: "常从中午附近开到凌晨，中间可能休息",
    ticket: "招牌牛肉面大约 NT$200–300",
    duration: "用餐 40 分钟",
    transit: "捷运南京复兴站一带。",
    summary: "另一家常被拿来比较的牛肉面，汤更重，营业到很晚。",
    body: "如果行程在中山区或行天宫附近，来这里比回万华顺。它不在西门或龙山寺旁边，不要和廖家排在同一餐。12 月晚上吃碗热汤很合适。",
    tips: ["和行天宫可以放在同一个晚上，但夜市就别再排了。"],
    photos: []
  },
  {
    id: "chicken",
    name: "士林鸡排",
    area: "士林夜市",
    areaKey: "food",
    cat: "food",
    lat: 25.0883, lng: 121.5246,
    address: "士林夜市里多家都有",
    hours: "跟随夜市，傍晚后",
    ticket: "一份大约 NT$70–120",
    duration: "边走边吃",
    transit: "人在士林夜市即可。",
    summary: "现炸鸡排，外皮脆、肉厚，是夜市里最常见的一份。",
    body: "看摊位是否现炸、队伍是否在动。厚切鸡排两人分一份通常够。酱可以少一点。豪大大是名店，附近也有别的炸物摊，不必只认一块招牌。",
    tips: ["和士林夜市是同一站，排进晚上即可，不必单独留时间。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Shilin_Night_Market_02.jpg/1280px-Shilin_Night_Market_02.jpg"
    ]
  },
  {
    id: "pepper",
    name: "饶河胡椒饼",
    area: "饶河夜市入口",
    areaKey: "food",
    cat: "food",
    lat: 25.0505, lng: 121.5772,
    address: "饶河街夜市牌楼口",
    hours: "夜市开市后，常要等现烤",
    ticket: "一个大约 NT$50–70",
    duration: "排队 10–25 分钟",
    transit: "松山站。",
    summary: "炉子里烤出来的胡椒饼，外皮脆，肉馅有胡椒。夜市的第一口。",
    body: "就在入口。两个人买两个刚刚好，边走边吃会烫。这是饶河比其他夜市更值得专程的理由。",
    tips: ["和 101 观景台放在同一个晚上。"],
    photos: [
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Pepper_bun_at_Raohe_Street_Night_Market_20070622.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Pepper_bun_stall_under_the_Raohe_Night_Market_gate%2C_Taipei%2C_June_2019.jpg/1280px-Pepper_bun_stall_under_the_Raohe_Night_Market_gate%2C_Taipei%2C_June_2019.jpg"
    ]
  },
  {
    id: "suncake",
    name: "台中太阳饼",
    area: "台中车站一带",
    areaKey: "food",
    cat: "food",
    lat: 24.1381, lng: 120.6852,
    address: "一福堂、太阳堂等，多在中区和宫原眼科附近",
    hours: "商店白天到晚上",
    ticket: "一盒大约 NT$200–450",
    duration: "购买 20 分钟",
    transit: "台铁台中车站步行范围。",
    summary: "酥皮、麦芽糖馅的伴手礼。要带上飞机的话，放在行程后段买。",
    body: "太阳饼怕压，箱子要放在行李上方。12 月如果 27 日才飞，26 日以前买就要在高铁和酒店之间带着。宫原眼科附近就能买到，不必为了伴手礼再跑一趟。",
    tips: ["当场可以吃一个看甜度，盒装留着送人或回香港。", "多家老店都有，看排队和当天现做。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Suncake.jpg/1280px-Suncake.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Miyahara%2C_Taichung%2C_Aug_2024.jpg/1280px-Miyahara%2C_Taichung%2C_Aug_2024.jpg"
    ]
  },
  {
    id: "cheese",
    name: "逢甲起司洋芋",
    area: "逢甲夜市",
    areaKey: "food",
    cat: "food",
    lat: 24.1794, lng: 120.6456,
    address: "逢甲夜市里有多家",
    hours: "跟随夜市",
    ticket: "一份大约 NT$80–150",
    duration: "边走边吃",
    transit: "人在逢甲即可。",
    summary: "炸洋芋加上起司酱，口感浓。两人一份就很饱。",
    body: "摊位差异在土豆是否新鲜、起司是拉丝还是只有酱。看哪家现炸。这是夜市小吃，不是正餐，和大肠包小肠、章鱼烧选一两样即可。",
    tips: ["吃完手会油，夜市里有纸巾摊。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/1_fengjia_night_market_2019.jpg/1280px-1_fengjia_night_market_2019.jpg"
    ]
  },
  {
    id: "taro",
    name: "九份芋圆与草仔粿",
    area: "九份老街",
    areaKey: "food",
    cat: "food",
    lat: 25.1091, lng: 121.8436,
    address: "九份老街基山街一带",
    hours: "下午到晚上",
    ticket: "一碗芋圆大约 NT$70–120",
    duration: "坐下吃 30 分钟",
    transit: "人在九份即可。",
    summary: "芋圆配地瓜圆，草仔粿是糯米包萝卜干或咸馅。山城里热热的刚好。",
    body: "老街店很多，选有座位的，方便放下袋子。芋圆偏甜，草仔粿偏咸，可以各点一份分着吃。12 月晚上坐下来比边走边吃舒服。",
    tips: ["不要每走十步买一次，石阶上拿着碗很危险。"],
    photos: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jiufen%2C_November_27%2C_2024_-_198.jpg/1280px-Jiufen%2C_November_27%2C_2024_-_198.jpg"
    ]
  }
];

const PLACE_MAP = Object.fromEntries(PLACES.map((p) => [p.id, p]));

const PALACE_OPEN_MONDAYS = new Set([
  "2026-01-19", "2026-01-26", "2026-02-09", "2026-02-16", "2026-03-02", "2026-03-09",
  "2026-03-23", "2026-04-06", "2026-04-13", "2026-04-20", "2026-04-27", "2026-05-04",
  "2026-05-18", "2026-06-08", "2026-07-06", "2026-08-03", "2026-08-10", "2026-08-17",
  "2026-08-24", "2026-08-31", "2026-09-07", "2026-09-28", "2026-10-26", "2026-11-09",
  "2026-12-07"
]);

const GONDOLA_CLOSED = new Set(["2026-12-14", "2026-12-28"]);

function emptyDay() {
  return { morning: [], noon: [], night: [], note: "" };
}

function suggestedPlan() {
  const put = (...ids) => ids.map((id) => ({ kind: "place", id }));
  const days = {
    "2026-12-19": {
      morning: put("tpe", "taipei-station"),
      noon: put("longshan", "bopiliao", "beef-liao"),
      night: put("ximen", "redhouse"),
      note: "落地后先寄行李。龙山寺和剥皮寮可以走路串起来。"
    },
    "2026-12-20": {
      morning: put("yehliu"),
      noon: put("shifen"),
      night: put("jiufen", "taro"),
      note: "周日。野柳早到。九份看末班车。"
    },
    "2026-12-21": {
      morning: put("npm"),
      noon: put("cks"),
      night: put("t101", "raohe", "pepper"),
      note: "周一，故宫休馆。建议把故宫换到 22 日上午。"
    },
    "2026-12-22": {
      morning: put("thermal", "beitou"),
      noon: put("tamsui", "fort"),
      night: put("wharf", "xingtian"),
      note: "红毛城平日收到 17:00。想看渔人码头日落就要提前离开城堡。"
    },
    "2026-12-23": {
      morning: put("taipei-station", "thsr-txg", "rainbow"),
      noon: put("luce", "gaomei"),
      night: put("fengjia", "cheese"),
      note: "宫原眼科先不放这天，它和湿地不顺路。湿地要核潮汐。"
    },
    "2026-12-24": {
      morning: put("sunmoon"),
      noon: put("ropeway", "wenwu"),
      night: put("yizhong"),
      note: "周四缆车平日 16:00 收。文武庙要另外坐车，不在缆车站旁边。"
    },
    "2026-12-25": {
      morning: put("cingjing"),
      noon: put("skywalk", "swiss"),
      night: put("opera"),
      note: "周五多半没有绵羊秀。下午起雾，看山放上午。晚上回台中看歌剧院建筑。"
    },
    "2026-12-26": {
      morning: put("thsr-txg", "taipei-station", "yangming"),
      noon: put("gondola", "maokong"),
      night: put("shilin", "chicken"),
      note: "周六高铁先订位。阳明山和猫空方向相反，若觉得跳，晚上改去离猫空更近的地方，或把士林换到北投那一天。"
    },
    "2026-12-27": {
      morning: put("dihua"),
      noon: put("songshan", "tpe"),
      night: [],
      note: "太阳饼在台中买，不要留到这一天。下午留足时间去机场。"
    }
  };
  return { days, wishlist: ["suncake", "miyahara", "beef-lin"] };
}
