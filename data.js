/**
 * 《绘画×西方服装×游戏化叙事：巴斯尔时期的舞会抉择》
 * 19世纪70–80年代巴斯尔时期（Bustle Era, 1870s–1880s）服装史数据库与叙事脚本
 * 组合编号：A3 绘画 × B2 西方服装 × C2 交互体验类·游戏化叙事
 */

window.GAME_DATA = {
  meta: {
    comboCode: "A3B2C2",
    fullTitle: "《绘画×西方服装×游戏化叙事：巴斯尔时期的舞会抉择》",
    shortTitle: "巴斯尔时期的舞会抉择",
    subtitle: "1883 · 伦敦梅费尔沙龙季 · 绘画中的维多利亚服饰礼制",
    era: "19世纪70–80年代（巴斯尔时期 / Bustle Era, 1870–1889）",
    protagonist: {
      name: "克拉拉·阿什福德",
      enName: "Lady Clara Ashford",
      age: "18岁",
      identity: "1883年伦敦梅费尔初登场贵族少女（Debutante）"
    },
    paintingBasis: {
      title: "19世纪西方沙龙肖像与宫廷舞会油画基底",
      references: [
        "詹姆斯·蒂索（James Tissot），《太早了》（Too Early），1873年，伦敦市政厅美术馆藏",
        "詹姆斯·蒂索（James Tissot），《舞会》（The Ball），约1878年，巴黎奥赛博物馆藏",
        "詹姆斯·蒂索（James Tissot），《舰上舞会》（The Ball on Shipboard），约1874年，英国泰特不列颠美术馆藏",
        "《巴黎时尚版画报》（La Mode Illustrée），1880–1885年巴斯尔女装铜版手绘插图档案"
      ]
    }
  },

  // 开篇油画上的可点击鉴赏热点（精准锚定于油画右侧画中人物与服饰细节）
  coverHotspots: [
    {
      id: "hs_bustle",
      x: 45,
      y: 62,
      title: "巴斯尔后翘廓形与拖尾（The Bustle Silhouette）",
      eraTag: "1870s–1880s 核心识别点",
      desc: "与1860年代前后对称膨胀的克里诺林（Crinoline）宽大圆裙不同，巴斯尔时期将裙撑重心完全后移至臀部，以马鬃臀垫或折叠钢圈托起高耸的后臀，使女装呈现出标志性的“前平后翘、收腰曳裾”的S形侧面雕塑感。"
    },
    {
      id: "hs_gloves",
      x: 64,
      y: 60,
      title: "晚宴过肘白手套与露肩礼制",
      eraTag: "维多利亚晚装密码",
      desc: "19世纪晚期英国上流社会严格按时辰划分着装：日间必须高领长袖以示端庄，而华灯初上的宫廷晚宴却规定未婚与已婚名媛须着低领露肩晚礼服（Décolletage），并以细腻的过肘白羊皮长手套遮覆手臂，彰显贵族教养。"
    },
    {
      id: "hs_clara",
      x: 54,
      y: 74,
      title: "画框中的初登场少女与火漆请柬",
      eraTag: "叙事起点 · 1883年春",
      desc: "在詹姆斯·蒂索的沙龙风俗画中，初入社交季的贵族少女常在灯火与丝绸的环伺下神情微妙。此刻，画中佩戴白色鸵鸟羽饰、手执火漆请柬的克拉拉即将面临三场社交考验——服饰的每一次抉择，都将改写她在画中与伦敦名利场的命运。"
    }
  ],

  // 透视镜：巴斯尔结构解剖标注（精准对应角色立绘的腰线、臀后裙撑、垂褶与裙摆落差）
  xrayMarkers: [
    {
      id: "xray_corset",
      x: 25,
      y: 37,
      code: "01",
      shortLabel: "紧身胸衣",
      name: "鲸骨紧身胸衣（Corset）",
      summary: "采用高强度斜纹棉布（Coutil）内衬鲸须或钢骨，极力收束腰腹并承托胸部，塑造胸腰贴合的漏斗上身，为下半身夸张的巴斯尔臀部隆起建立视觉反差。"
    },
    {
      id: "xray_bustle",
      x: 76,
      y: 50,
      code: "02",
      shortLabel: "巴斯尔裙撑",
      name: "巴斯尔裙撑（Bustle / Tournure）",
      summary: "系于腰后方的核心支撑结构，材质由早期马鬃填充垫演变为1880年代中期可折叠的半圆钢丝笼架（Steel-hoop Cage），坐下时可向内收折、起身即弹回高翘弧度。"
    },
    {
      id: "xray_drape",
      x: 75,
      y: 66,
      code: "03",
      shortLabel: "臀后垂褶",
      name: "臀部垂褶与裙片堆积（Draped Back Fullness）",
      summary: "裁缝在裙撑上方堆叠大量抓褶（Drapery）、波浪荷叶边与缎带蝴蝶结，使织物顺着臀后建筑感般的支架瀑布般倾泻而下，强化侧面华丽体积。"
    },
    {
      id: "xray_hem",
      x: 28,
      y: 78,
      code: "04",
      shortLabel: "前短后拖裙摆",
      name: "前短露鞋面与后侧拖裾（High-Low Hem & Train）",
      summary: "日间便装前摆常微短至脚踝上方以露出扣带低跟皮鞋、便于步行；而晚宴舞会礼服则在后侧延伸出长达半米以上的繁复褶裥拖尾（Train），尽显宫廷仪态。"
    }
  ],

  // 五大真实服饰部件库（完整对应方案第二章表单）
  categories: [
    { id: "top", label: "上衣·内搭", icon: "✦", hint: "紧身胸衣塑腰与不同领袖形制" },
    { id: "skirt", label: "裙装·裙撑", icon: "♛", hint: "巴斯尔后翘结构与场合裙摆长度" },
    { id: "outer", label: "外套·披肩", icon: "❖", hint: "日间遮覆外套与晚宴礼仪取舍" },
    { id: "accessory", label: "配饰·鞋帽", icon: "✧", hint: "手套、羽饰、阳伞与身份礼仪" },
    { id: "fabric", label: "面料·纹样", icon: "◈", hint: "丝绸、缎面、蕾丝与棉麻质感区分" }
  ],

  wardrobe: {
    top: [
      {
        id: "top_highneck",
        name: "紧身胸衣 + 高领贴身衬衫",
        en: "Corseted High-Collar Day Bodice",
        tag: "日间规范",
        silhouetteNote: "收腰贴合 · 端庄立领",
        previewPortrait: "morning",
        focusZone: "top",
        zoneCallout: "高立领与贴身胸衣剪裁",
        historyNote: "【服饰史考据】维多利亚时期日间女装恪守“颈臂遮蔽原则”：内部以鲸骨紧身胸衣（Corset）塑出纤细腰肢，外覆挺括高立领贴身衬衫式胸衣（Cuirass Bodice），端庄矜持。",
        visualKey: "day"
      },
      {
        id: "top_puff",
        name: "紧身胸衣 + 泡泡短袖上衣",
        en: "Corseted Puff-Sleeve Bodice",
        tag: "茶会轻盈",
        silhouetteNote: "肩部微蓬 · 柔和少女感",
        previewPortrait: "garden",
        focusZone: "top",
        zoneCallout: "蕾丝滚边泡泡肘袖",
        historyNote: "【服饰史考据】1880年代花园午后装常在紧身胸衣外搭配带有蕾丝滚边的泡泡短袖或肘袖，在保持腰部紧收线条的同时，为初夏茶会注入灵动浪漫的少女气息。",
        visualKey: "garden"
      },
      {
        id: "top_mutton",
        name: "紧身胸衣 + 羊腿袖上衣",
        en: "Gigot / Leg-of-Mutton Sleeve Bodice",
        tag: "1880s晚期新潮",
        silhouetteNote: "上臂鼓胀 · 前臂贴身",
        previewPortrait: "base",
        focusZone: "top",
        zoneCallout: "鲸骨胸衣基底与复古膨袖",
        historyNote: "【服饰史考据】羊腿袖（Leg-of-Mutton Sleeve）于1880年代末伴随巴斯尔过渡期兴起，肩袖饱满、肘下渐收，既适合优雅的日间会客，也常见于上流茶会名媛着装。",
        visualKey: "garden"
      },
      {
        id: "top_decollete",
        name: "紧身胸衣 + 低领露肩晚礼服上衣",
        en: "Off-the-Shoulder Evening Bodice",
        tag: "宫廷晚宴专享",
        silhouetteNote: "低领露肩 · 极度收腰",
        previewPortrait: "ball",
        focusZone: "top",
        zoneCallout: "宫廷低领露肩领口（Décolletage）",
        historyNote: "【服饰史考据】根据19世纪英国宫廷及贵族舞会礼制，晚间正装必须采用低领口（Décolletage）与露肩短袖剪裁，以便衬托珍珠钻石项链与烛光下的肩颈线条；若在上午穿着则被视为极大失礼。",
        visualKey: "ball"
      }
    ],

    skirt: [
      {
        id: "skirt_day",
        name: "巴斯尔日间便装裙",
        en: "Walking-Length Bustle Day Skirt",
        tag: "日间会客",
        bustleLevel: 72,
        hemNote: "前短露鞋面 · 无夸张拖尾",
        previewPortrait: "morning",
        focusZone: "skirt",
        zoneCallout: "72% 适度挺括后翘 · 前摆露鞋",
        historyNote: "【服饰史考据】巴斯尔日间便装裙在臀后装配适度挺括的马鬃或轻钢裙撑，前裙摆收短至脚踝处、微露低跟扣带鞋，后侧仅作立体抓褶而不设拖地长尾，兼顾庄重与会客步履。",
        visualKey: "morning"
      },
      {
        id: "skirt_draped",
        name: "巴斯尔褶裥曳地长裙",
        en: "Draped Bustle Promenade Gown",
        tag: "花园茶会",
        bustleLevel: 82,
        hemNote: "波浪层叠褶裥 · 轻盈垂坠",
        previewPortrait: "garden",
        focusZone: "skirt",
        zoneCallout: "82% 波兰式层叠褶裥后翘",
        historyNote: "【服饰史考据】1880年代花园游园盛行波兰式提褶（Polonaise）与不对称垂褶巴斯尔长裙，后臀饱满隆起、裙摆层叠飘逸且前摆略高于草坪，避免露水沾湿真丝裙缘。",
        visualKey: "garden"
      },
      {
        id: "skirt_train",
        name: "带长拖尾巴斯尔舞会裙",
        en: "Trained Court Bustle Ballgown",
        tag: "宫廷晚宴",
        bustleLevel: 98,
        hemNote: "夸张后凸裙撑 · 华丽长拖尾",
        previewPortrait: "ball",
        focusZone: "skirt",
        zoneCallout: "98% 巅峰钢圈后翘与宫廷长拖尾",
        historyNote: "【服饰史考据】1883–1886年迎来第二次巴斯尔巅峰：宫廷舞会晚礼服在腰后架设高耸钢圈裙撑，臀部几近直角外凸，并拖曳华丽的褶裥长拖尾（Train），行走时宛如流动的巴洛克雕塑。",
        visualKey: "ball"
      },
      {
        id: "skirt_home",
        name: "简化臀垫轻便居家裙",
        en: "Unstructured Tea Wrapper Skirt",
        tag: "居家便装",
        bustleLevel: 25,
        hemNote: "简化软臀垫 · 宽松轻便",
        previewPortrait: "home",
        focusZone: "skirt",
        zoneCallout: "25% 简化薄软臀垫 · 宽松无拖尾",
        historyNote: "【服饰史考据】19世纪晚期女性在私密居家或近郊散步时可暂别沉重硬质裙撑，换上仅垫薄软垫的轻便居家裙（Morning Wrapper）；但它仅限私宅室内，绝不可穿赴正式拜访或舞会。",
        visualKey: "home"
      }
    ],

    outer: [
      {
        id: "outer_bustle_coat",
        name: "长及大腿的巴斯尔修身外套",
        en: "Thigh-Length Bustle Basque Jacket",
        tag: "日间正装",
        previewPortrait: "morning",
        focusZone: "outer",
        zoneCallout: "后腰省道顺滑包覆巴斯尔裙撑",
        historyNote: "【服饰史考据】专为巴斯尔廓形剪裁的长款修身外套在后腰设有多片省道与开衩褶裥，既能紧贴细腰，又能像拱桥般顺滑包覆高耸的后臀裙撑，是伦敦日间正式拜访的经典外套。",
        visualKey: "morning"
      },
      {
        id: "outer_capelet",
        name: "短款披肩式外套",
        en: "Victorian Mantlet / Visite Capelet",
        tag: "日间/茶会百搭",
        previewPortrait: "garden",
        focusZone: "outer",
        zoneCallout: "前长后短披肩 · 止于后腰不压裙撑",
        historyNote: "【服饰史考据】短款披肩式外套（Visite / Mantlet）前长后短，后背恰好止于腰线以上，完全不压扁高翘的巴斯尔裙撑，兼具保暖礼仪与展示背部华丽裙褶的功能。",
        visualKey: "morning"
      },
      {
        id: "outer_lace_cardigan",
        name: "维多利亚蕾丝开衫",
        en: "Chantilly Lace Fichu Cardigan",
        tag: "花园茶会",
        previewPortrait: "garden",
        focusZone: "outer",
        zoneCallout: "半透明尚蒂伊蕾丝轻盈遮肩",
        historyNote: "【服饰史考据】以尚蒂伊或手工网眼蕾丝织就的轻盈开衫/披肩，在午后花园茶会中既能柔化日光、符合维多利亚日间遮肩礼仪，又能透出内层丝绸的淡雅光泽。",
        visualKey: "garden"
      },
      {
        id: "outer_none",
        name: "卸除日间外套（仅留礼服本体）",
        en: "No Daytime Coat (Ballroom Etiquette)",
        tag: "晚宴礼仪",
        previewPortrait: "ball",
        focusZone: "outer",
        zoneCallout: "衣帽间卸除披风 · 显露露肩盛装",
        historyNote: "【服饰史考据】步入温暖烛光映照的宫廷舞厅前，贵族小姐须在衣帽间将外披斗篷交给侍女，完整呈现低领露肩晚礼服与紧身胸衣轮廓；若穿着厚重外套步入舞池会被视为不懂礼制。",
        visualKey: "ball"
      }
    ],

    accessory: [
      {
        id: "acc_day_parasol",
        name: "日间羽饰小礼帽 + 蕾丝阳伞 + 低跟鞋",
        en: "Feathered Hat, Lace Parasol & Low-Heel Boots",
        tag: "日间会客/茶会",
        icons: ["遮阳帽", "蕾丝阳伞", "低跟鞋"],
        previewPortrait: "garden",
        focusZone: "acc",
        zoneCallout: "宽檐玫瑰遮阳帽与撑开蕾丝阳伞",
        historyNote: "【服饰史考据】19世纪上流女性崇尚白皙肤色以区别于户外劳作者：白日外出与花园茶会必携丝绸蕾丝阳伞遮阳、佩戴精致帽饰，并配便于行走的扣带低跟鞋。",
        visualKey: "garden"
      },
      {
        id: "acc_day_reticule",
        name: "缎带软帽 + 刺绣手包 + 低跟皮鞋",
        en: "Ribbon Bonnet, Embroidered Reticule & Low Heels",
        tag: "日间会客",
        icons: ["羽饰软帽", "刺绣手包", "低跟鞋"],
        previewPortrait: "morning",
        focusZone: "acc",
        zoneCallout: "绒面羽饰日帽、刺绣手包与合拢阳伞",
        historyNote: "【服饰史考据】正式的日间拜访（Morning Calling）须在室内佩戴小巧精致的帽饰，手挽刺绣绸缎手包（Reticule）以收纳名片与蕾丝手帕，步履轻盈稳重。",
        visualKey: "morning"
      },
      {
        id: "acc_ball_jewels",
        name: "过肘白长手套 + 珍珠钻石项链 + 羽饰发饰",
        en: "Opera Gloves, Pearl Necklace & Ostrich Plumes",
        tag: "宫廷晚宴标配",
        icons: ["过肘长手套", "珍珠项链", "鸵鸟羽饰"],
        previewPortrait: "ball",
        focusZone: "acc",
        zoneCallout: "过肘白羊皮长手套、珍珠与宫廷三羽饰",
        historyNote: "【服饰史考据】英国宫廷与盛大舞会有着严苛的配饰法典：必须佩戴至少及肘以上的白羊皮长手套（跳舞时绝不可脱去）、搭配珠宝项链，并在高耸盘发间插戴象征宫廷身份的白色鸵鸟羽饰。",
        visualKey: "ball"
      },
      {
        id: "acc_home_ribbon",
        name: "素色丝带发饰（无帽、无手套、无阳伞）",
        en: "Simple Ribbon Only (Informal Home)",
        tag: "居家随性",
        icons: ["素发带", "赤手执卷"],
        previewPortrait: "home",
        focusZone: "acc",
        zoneCallout: "仅束素色丝带 · 赤手无帽居家态",
        historyNote: "【服饰史考据】不戴帽饰与手套、仅束素色发带是19世纪居家晨读时的放松打扮；在礼仪森严的维多利亚社交界，赤手或素头现身正式沙龙会被长辈视为尚未受过规训。",
        visualKey: "home"
      }
    ],

    fabric: [
      {
        id: "fab_damask",
        name: "素雅古典暗纹提花锦缎",
        en: "Muted Classical Jacquard Damask",
        tag: "日间典雅",
        swatchClass: "swatch-damask",
        tintColor: "linear-gradient(155deg, rgba(72, 108, 86, 0.34) 0%, rgba(188, 202, 184, 0.16) 55%, rgba(44, 66, 54, 0.30) 100%)",
        imgFilter: "saturate(0.92) contrast(1.03) hue-rotate(-6deg)",
        patternClass: "pattern-damask",
        focusZone: "fabric",
        zoneCallout: "冷调鼠尾草绿暗纹提花 · 哑光内敛",
        palette: ["#6E8272", "#DDD4C2", "#47594D"],
        historyNote: "【服饰史考据】提花锦缎（Jacquard Damask）借助织机呈现出低调浮雕般的古典卷草暗纹，在自然日光下温润内敛、毫不浮夸，最契合梅费尔贵族日间会客的庄重格调。"
      },
      {
        id: "fab_floral",
        name: "轻盈花卉条纹丝绸蕾丝",
        en: "Floral & Striped Silk with Lace",
        tag: "午后花园",
        swatchClass: "swatch-floral",
        tintColor: "linear-gradient(150deg, rgba(226, 146, 166, 0.36) 0%, rgba(255, 232, 224, 0.22) 52%, rgba(164, 92, 114, 0.28) 100%)",
        imgFilter: "saturate(1.16) brightness(1.05) sepia(0.08)",
        patternClass: "pattern-floral",
        focusZone: "fabric",
        zoneCallout: "暖调玫瑰粉花卉丝绸 · 轻盈透光",
        palette: ["#D8A3AD", "#F4EAE2", "#9A6773"],
        historyNote: "【服饰史考据】1870–1880年代因苯胺合成染料与精纺工艺成熟，淡玫瑰粉、鹅黄与象牙白的花卉暗条丝绸配以精细网眼蕾丝，成为午后阳光草坪茶会最受追捧的浪漫面料。"
      },
      {
        id: "fab_satin",
        name: "光泽丝绸缎面提花",
        en: "Luminous Heavy Silk Satin",
        tag: "晚宴烛光",
        swatchClass: "swatch-satin",
        tintColor: "linear-gradient(135deg, rgba(140, 22, 44, 0.42) 0%, rgba(242, 198, 108, 0.28) 46%, rgba(88, 14, 28, 0.42) 100%)",
        imgFilter: "contrast(1.14) saturate(1.24) brightness(0.98)",
        patternClass: "pattern-satin",
        focusZone: "fabric",
        zoneCallout: "酒红香槟金重磅丝缎 · 烛光高反射",
        palette: ["#7A1F2E", "#D6B26B", "#3B1018"],
        historyNote: "【服饰史考据】宫廷晚宴唯有水晶吊灯与数百支蜂蜡烛火照明，唯有厚重高光的丝绸缎面（Duchess Satin）与金线提花能在摇曳烛光中折射出流动的金属光泽，凸显贵族威仪。"
      },
      {
        id: "fab_linen",
        name: "轻便素色棉麻平纹布",
        en: "Lightweight Cotton & Linen",
        tag: "居家出行",
        swatchClass: "swatch-linen",
        tintColor: "linear-gradient(180deg, rgba(218, 204, 178, 0.34) 0%, rgba(176, 160, 134, 0.26) 100%)",
        imgFilter: "saturate(0.62) contrast(0.94) brightness(1.06) sepia(0.18)",
        patternClass: "pattern-linen",
        focusZone: "fabric",
        zoneCallout: "原生燕麦色棉麻平纹 · 素淡无反光",
        palette: ["#C8BCA6", "#EAE2D3", "#8E826E"],
        historyNote: "【服饰史考据】棉麻平纹布透气舒适、便于浆洗，广泛用于19世纪女性的居家便装与乡村漫步裙；但在讲究华贵质感的伦敦正式沙龙和舞会上，棉麻被视为过于朴素的非礼仪面料。"
      }
    ]
  },

  // 角色立绘资源映射表（所有立绘基于同一少女 Clara 参考生成）
  portraits: {
    base: {
      src: "assets/images/char_base_corset.jpg",
      caption: "基础衬裙与巴斯尔结构（尚未外着礼服）"
    },
    morning: {
      src: "assets/images/char_morning_correct.jpg",
      caption: "巴斯尔日间会客装 · 鼠尾草绿暗纹提花锦缎"
    },
    garden: {
      src: "assets/images/char_garden_correct.jpg",
      caption: "巴斯尔花园茶会裙 · 玫瑰粉花卉丝绸与蕾丝阳伞"
    },
    ball: {
      src: "assets/images/char_ball_correct.jpg",
      caption: "巴斯尔宫廷晚礼服 · 酒红缎面长拖尾与白手套羽饰"
    },
    home: {
      src: "assets/images/char_home_casual.jpg",
      caption: "简化臀垫居家便装 · 素雅棉麻轻便长裙"
    },
    daywear_clash: {
      src: "assets/images/char_morning_correct.jpg",
      caption: "高领日间巴斯尔外套与阳伞 · 误入烛光夜宴的时空反差"
    }
  },

  // 三大核心叙事场景（承·场景换装 & 转·判定分支）
  scenes: [
    {
      id: "scene_1",
      actLabel: "第一幕 · 晨光叩门",
      title: "梅费尔宅邸 · 日间会客",
      enTitle: "Morning Calling at Mayfair Drawing Room",
      timeText: "1883年5月18日 · 上午 11:00",
      bgImage: "assets/images/bg_morning_salon.jpg",
      npcName: "温德米尔夫人",
      npcRole: "伦敦社交季礼仪导师",
      introDialogue: "“早安，阿什福德小姐。你收到宫廷舞会请柬的消息已传遍梅费尔。今日我受你姨母所托登门拜访，先看看你在上午十一点的客厅里，是否懂得维多利亚淑女的日间着装分寸。”",
      missionBrief: "【本幕礼制提示】上午室内正式会客讲求端庄收敛：须着高领遮蔽上衣、配适度后翘且前短露鞋的日间便装裙与修身外套/短披肩，选素雅暗纹面料与日间帽饰/手包或阳伞，切忌夸张长拖尾或露肩晚装。",
      defaults: {
        top: "top_highneck",
        skirt: "skirt_home",
        outer: "outer_none",
        accessory: "acc_home_ribbon",
        fabric: "fab_linen"
      },
      // 评分规则：每项允许的最佳/次佳选择
      rules: {
        top: { ideal: ["top_highneck", "top_mutton"], ok: ["top_puff"], wrong: ["top_decollete"] },
        skirt: { ideal: ["skirt_day"], ok: ["skirt_draped"], wrong: ["skirt_train", "skirt_home"] },
        outer: { ideal: ["outer_bustle_coat", "outer_capelet"], ok: ["outer_lace_cardigan"], wrong: ["outer_none"] },
        accessory: { ideal: ["acc_day_reticule", "acc_day_parasol"], ok: [], wrong: ["acc_ball_jewels", "acc_home_ribbon"] },
        fabric: { ideal: ["fab_damask"], ok: ["fab_floral"], wrong: ["fab_satin", "fab_linen"] }
      },
      outcomes: {
        perfect: {
          grade: "典范合礼",
          stars: 3,
          headline: "温德米尔夫人颔首赞许：“宛如蒂索画中走出的梅费尔淑女！”",
          story: "清晨柔和的天光穿过高窗，洒在你素雅的提花暗纹锦缎长裙上。温德米尔夫人放下骨瓷茶杯，目光细致扫过你合体的高领胸衣、顺滑包裹后翘巴斯尔裙撑的修身外套，以及露出一截低跟皮鞋的轻巧前摆。“无可挑剔的分寸感，”她微笑着在名册上记下嘉许，“上午会客既不张扬曳地，又不失贵族体面，下午的肯辛顿花园茶会我为你留好了主桌席位。”",
          knowledgeTitle: "日间会客装（Morning Calling Dress）的历史礼制",
          knowledgeBody: "19世纪70–80年代的伦敦上流社会将一日穿搭严格切分为晨装、日间拜访装、漫步装与晚礼服。上午11时至下午3时的“日间会客”要求领口严实、长袖或配修身巴斯尔外套/短披肩；裙装保留清晰的后凸巴斯尔廓形以示正式，但前摆略短露鞋、取消长拖尾，面料偏向哑光或素雅提花暗纹，彰显克制典雅的教养。",
          museumNote: "历史对照：英国维多利亚与阿尔伯特博物馆（V&A）藏 1882–1884 年日间两件套巴斯尔裙装（Day Dress, Basque Bodice & Draped Skirt）。"
        },
        partial: {
          grade: "小有瑕疵",
          stars: 2,
          headline: "温德米尔夫人轻摇折扇：“整体颇有贵女仪态，唯独几处细节略有越界。”",
          story: "客厅壁炉旁的镀金镜映出你的身影。温德米尔夫人端详片刻，温和地为你整了整衣褶：“你在主要轮廓上把握住了巴斯尔时期的端庄韵味，不过在伦敦挑剔的沙龙圈里，面料光泽、外套分寸或配饰是否与上午时辰严丝合缝，往往一眼便见高低。不妨记住这份考据，下午的花园茶会会更从容。”",
          knowledgeTitle: "维多利亚“时辰着装法典”的微妙边界",
          knowledgeBody: "在巴斯尔时期，同一件裙撑结构会因时辰不同而更换上衣与面料：上午会客偏向哑光提花锦缎与修身日间外套，若误用了过于耀眼的晚宴缎面、过于轻薄的居家棉麻，或忽略了帽饰与手包细节，便会在注重细节的贵族社交圈中被悄悄议论。",
          museumNote: "历史对照：1883年伦敦礼仪手册《Manners and Tone of Good Society》对上午拜访着装的细致规定。"
        },
        wrong: {
          grade: "时代趣闻",
          stars: 1,
          headline: "客厅一阵惊呼！温德米尔夫人手中的银匙险些滑落！",
          story: "你刚步入晨光熹微的会客厅，两位女侍便忍不住屏住了呼吸——若身着露肩长拖尾晚礼服在上午见客，温德米尔夫人急忙拉上窗帘惊呼：“天呐，阿什福德小姐莫非刚从昨夜的舞会彻夜未归？”；而若仅着简化臀垫的素色棉麻居家裙、不戴帽饰现身，姨母则哭笑不得地低声提醒：“这身衣裳只宜在闺房读诗，怎能穿着它迎接梅费尔最严苛的礼仪导师！”这场啼笑皆非的插曲，成了你入局社交季的第一堂服饰课。",
          knowledgeTitle: "服饰史小注解：日间礼仪为何严禁“晚装晨穿”与“居家入厅”？",
          knowledgeBody: "19世纪晚期西方服饰是精密的时间与空间暗号：低领露肩、闪耀丝缎与长拖尾（Train）严禁出现于日光之下，否则被视作有失体统；反之，去除硬质巴斯尔裙撑的棉麻居家便装（Morning Wrapper）虽轻便舒适，却仅限私密起居室。唯有在日间采用收腰高领、适度巴斯尔裙撑与素雅面料，才符合维多利亚时代的公共社交礼制。",
          museumNote: "历史对照：詹姆斯·蒂索画作《太早了》（Too Early, 1873）正以反讽笔法描绘了维多利亚社交礼仪中的尴尬瞬间。"
        }
      }
    },

    {
      id: "scene_2",
      actLabel: "第二幕 · 温室午茶",
      title: "肯辛顿庄园 · 花园茶会",
      enTitle: "Afternoon Garden Tea at Kensington Conservatory",
      timeText: "1883年5月18日 · 下午 3:30",
      bgImage: "assets/images/bg_garden_tea.jpg",
      npcName: "赫斯特小姐与沙龙画家",
      npcRole: "茶会宾客与皇家美院画师",
      introDialogue: "“阿什福德小姐，快看玻璃温室外的玫瑰开得正好！皇家美术学院的画师正在为午后草坪茶会作速写——这回可是在阳光与草坪之间走动，裙摆、蕾丝、阳伞和面料可都逃不过众人的眼睛。”",
      missionBrief: "【本幕礼制提示】午后户外茶会须兼顾优雅浪漫与草坪步履：宜选泡泡短袖或羊腿袖紧身胸衣上衣、轻盈的巴斯尔褶裥曳地长裙或日间便装裙（忌沉重宫廷长拖尾拖地沾露），搭蕾丝开衫或短披肩，配花卉条纹丝绸蕾丝与蕾丝阳伞遮阳帽。",
      defaults: {
        top: "top_highneck",
        skirt: "skirt_train",
        outer: "outer_bustle_coat",
        accessory: "acc_home_ribbon",
        fabric: "fab_satin"
      },
      rules: {
        top: { ideal: ["top_puff", "top_mutton"], ok: ["top_highneck"], wrong: ["top_decollete"] },
        skirt: { ideal: ["skirt_draped", "skirt_day"], ok: [], wrong: ["skirt_train", "skirt_home"] },
        outer: { ideal: ["outer_lace_cardigan", "outer_capelet"], ok: ["outer_bustle_coat"], wrong: ["outer_none"] },
        accessory: { ideal: ["acc_day_parasol"], ok: ["acc_day_reticule"], wrong: ["acc_ball_jewels", "acc_home_ribbon"] },
        fabric: { ideal: ["fab_floral"], ok: ["fab_damask"], wrong: ["fab_satin", "fab_linen"] }
      },
      outcomes: {
        perfect: {
          grade: "典范合礼",
          stars: 3,
          headline: "斑驳花影定格画纸！画师盛赞：“这是1880年代最动人的巴斯尔剪影！”",
          story: "午后暖阳透过铸铁玻璃穹顶洒满草坪，你撑开奶油色蕾丝阳伞缓步走过玫瑰花径。淡雅的花卉丝绸与蕾丝开衫在微风中轻轻起伏，清晰的巴斯尔后翘廓形与波浪褶裥既显华美，前摆又恰到好处地避开了湿润草尖。皇家美院画师立刻停驻画架，欣然为你勾勒速写；女伴们也纷纷围上来赞叹你的巴黎时尚眼光，连连相约晚间宫廷舞会再叙。",
          knowledgeTitle: "花园茶会装（Garden Party Dress）与阳伞审美",
          knowledgeBody: "1870–1880年代午后花园茶会是展现女性轻盈优雅的绝佳舞台。服装普遍采用浅粉、象牙白与花卉暗条纹真丝，搭配轻盈蕾丝开衫或短款披肩；臀后依然维持标志性的巴斯尔立体弧度与精巧抓褶，但摒弃长拖尾以免泥草污损。更重要的是，蕾丝阳伞与宽檐羽饰帽不仅是实用防晒具，更是维多利亚名媛守护“白皙贵族肌肤”的阶层标识。",
          museumNote: "历史对照：詹姆斯·蒂索《夏日午后》（Holyday / The Picnic, c. 1876，泰特美术馆藏）生动记录了巴斯尔时期女性在花园中执阳伞穿轻盈褶裥裙的姿态。"
        },
        partial: {
          grade: "小有瑕疵",
          stars: 2,
          headline: "茶会微风轻拂：“裙姿颇见巧思，但在午后日光下稍显拘谨或欠缺遮阳。”",
          story: "玫瑰拱门下茶香四溢。女伴赫斯特小姐轻轻为你调整了一下肩侧的丝带：“你这一身的巴斯尔线条十分出挑，只是在户外茶会里，若能换成更透气明快的花卉丝绸蕾丝，并一定记得撑起蕾丝阳伞护住双颊，画师笔下的光影会更柔和动人。”",
          knowledgeTitle: "面料质感与户外光影的协同美学",
          knowledgeBody: "巴斯尔时期女装高度注重材质与光线的呼应：户外自然日光下适合色彩柔和、质地轻薄的印花丝绸、条纹绸与尚蒂伊蕾丝；若仍身着室内偏厚重的深色外套或缺失阳伞，虽不至于严重违礼，却错失了午后花园装轻盈曼妙的黄金视觉效果。",
          museumNote: "历史对照：法国《La Mode Illustrée》1884年夏季增刊专辟“游园茶会巴斯尔轻装”版画专栏。"
        },
        wrong: {
          grade: "时代趣闻",
          stars: 1,
          headline: "草坪茶会突发小插曲！裙裾与骄阳令满座宾客窃窃私语！",
          story: "步入玫瑰草坪没走几步，意外接连发生——若是拖着华丽的宫廷长拖尾晚礼服踩进露水草地，昂贵的缎面立刻缠上了三叶草与泥点，引得园丁手忙脚乱前来提裙；若是露肩佩戴钻石羽饰或毫无阳伞防晒地暴晒于烈日下，贵妇们掩着蕾丝扇惊叹：“天呐，白皙的皮肤要被晒出雀斑了！”就连画师也忍俊不禁，把这幅“错位时尚”画进了速写本的趣闻页。",
          knowledgeTitle: "服饰史小注解：拖尾（Train）与室内外空间秩序",
          knowledgeBody: "在巴斯尔服装史中，长拖尾严格归属于室内硬质地板上的盛大晚宴与宫廷觐见，户外草坪穿着不仅违反礼仪，更会直接毁坏昂贵的丝绸织物；同样，缺乏巴斯尔支撑的棉麻居家服与无帽无伞的造型亦不符合上流公开茶会的身份规训。服饰的空间边界，正是19世纪西方礼教秩序的直观投射。",
          museumNote: "历史对照：维多利亚礼仪文献明确规定，未携阳伞与帽饰的贵族少女不得出席白日户外草坪茶会。"
        }
      }
    },

    {
      id: "scene_3",
      actLabel: "第三幕 · 烛影华尔兹",
      title: "白金汉与梅费尔 · 宫廷晚宴舞会",
      enTitle: "Grand Court Ball under Candlelight",
      timeText: "1883年5月18日 · 晚间 9:00",
      bgImage: "assets/images/bg_court_ballroom.jpg",
      npcName: "梅费尔伯爵夫人与宫廷司仪",
      npcRole: "舞会女主人 · 最终礼制决断",
      introDialogue: "“夜幕垂落，数百支蜂蜡烛火已然点亮舞厅。阿什福德小姐，弦乐团即将奏响第一支圆舞曲——这是你踏入上流社会、被载入沙龙油画的决胜时刻。请以最符合宫廷晚宴礼制的巴斯尔盛装，步入鎏金大厅吧！”",
      missionBrief: "【本幕礼制提示】宫廷晚宴舞会是巴斯尔女装华丽之巅：必选紧身胸衣塑腰配低领露肩晚礼服上衣、带夸张后翘与长拖尾的宫廷舞会裙、卸除日间厚重外套，选用烛光下生辉的光泽丝绸缎面提花，并佩戴过肘白长手套、珠宝项链与羽饰发饰！",
      defaults: {
        top: "top_highneck",
        skirt: "skirt_day",
        outer: "outer_bustle_coat",
        accessory: "acc_day_parasol",
        fabric: "fab_damask"
      },
      rules: {
        top: { ideal: ["top_decollete"], ok: [], wrong: ["top_highneck", "top_puff", "top_mutton"] },
        skirt: { ideal: ["skirt_train"], ok: ["skirt_draped"], wrong: ["skirt_day", "skirt_home"] },
        outer: { ideal: ["outer_none"], ok: ["outer_lace_cardigan"], wrong: ["outer_bustle_coat", "outer_capelet"] },
        accessory: { ideal: ["acc_ball_jewels"], ok: [], wrong: ["acc_day_parasol", "acc_day_reticule", "acc_home_ribbon"] },
        fabric: { ideal: ["fab_satin"], ok: ["fab_damask"], wrong: ["fab_floral", "fab_linen"] }
      },
      outcomes: {
        perfect: {
          grade: "典范合礼",
          stars: 3,
          headline: "满堂惊艳！烛光下的巴斯尔盛装定格为传世沙龙名画！",
          story: "水晶吊灯如星河倾泻，当你卸下斗篷缓步踏上抛光舞池的那一刻，整座宴会厅的喧嚣仿佛静止了一瞬。极度收腰的紧身胸衣与低领露肩剪裁勾勒出古典雕塑般的肩颈，深酒红与鎏金丝绸缎面在烛火下折射出流动华彩；臀后高耸挺括的巴斯尔裙撑撑起层叠垂坠的长拖尾，随着屈膝礼优雅铺展于地面。过肘白羊皮长手套与盘发间的白色鸵鸟羽饰无可挑剔——梅费尔伯爵夫人亲自执起你的手，向全体宾客隆重介绍：“诸位，请见证1883年社交季最耀眼的明珠！”",
          knowledgeTitle: "宫廷舞会晚礼服（Court & Evening Ballgown）的巅峰形制",
          knowledgeBody: "1880年代中期的巴斯尔宫廷晚礼服代表了维多利亚晚期华丽审美的顶峰：紧身胸衣极力收腰、领口大胆低开露肩（Décolletage），与日间严密遮蔽形成极致对比；裙撑达到历史最夸张的后凸角度，并曳有繁复的褶裥长拖尾；材质必选反光极佳的厚重丝绸缎面或金丝锦缎以迎合烛光照明，再以过肘白手套、珍珠钻石与白色鸵鸟羽饰（英国宫廷觐见标志）完成整套贵族身份符号系统。",
          museumNote: "历史对照：巴黎高级定制之父查尔斯·弗雷德里克·沃斯（Charles Frederick Worth）1883–1885年宫廷巴斯尔晚礼服传世实物（纽约大都会艺术博物馆服装学院藏）。"
        },
        partial: {
          grade: "小有瑕疵",
          stars: 2,
          headline: "圆舞曲悠扬响起：“华美气质已具雏形，唯独几处宫廷细则尚可臻于完美。”",
          story: "在柔和的施特劳斯圆舞曲中，你从容向伯爵夫人行了屈膝礼。周围的贵族夫人纷纷赞叹你的仪态与巴斯尔身姿，只有经验老到的宫廷司仪低声提醒了几句细节——或许是手套长度、羽饰搭配，又或是面料光泽在宏大烛光舞厅中稍显内敛。瑕不掩瑜，你依然赢得了今夜第一支圆舞曲的邀约。",
          knowledgeTitle: "烛光照明与晚宴配饰的宫廷考究",
          knowledgeBody: "在电灯尚未全面普及的1883年，舞会大厅全凭数以百计的蜡烛照明。因此晚装不仅要求具备明显的巴斯尔拖尾轮廓，更讲究丝绸缎面的光泽反射，以及过肘长手套与羽饰珠宝的成套呼应——缺失任一要素，都会削弱在盛大舞厅中的仪式感。",
          museumNote: "历史对照：詹姆斯·蒂索《舞会》（The Ball, c. 1878，巴黎奥赛博物馆藏）精准再现了烛光中丝缎、褶裥裙摆与白手套的交织。"
        },
        wrong: {
          grade: "时代趣闻",
          stars: 1,
          headline: "舞厅哗然！阳伞与高领外套竟闯入了烛光宫廷舞会！",
          story: "提琴乐手惊讶地错拉了一个音符！若是穿着严实高领日间外套、甚至手持阳伞或提着棉麻便装步入晚间九点的宫廷大宴会厅，几位绅士忍不住低声打趣：“尊贵的阿什福德小姐，莫非担心吊灯的烛光会晒黑肌肤？”司仪连忙恭敬地请你先移步偏厅，为你翻开那本厚重的《维多利亚宫廷着装典章》……虽然在礼制考卷上闹出了一桩全城热议的趣谈，你那不拘一格的身影却也让角落里崇尚服饰解放的先锋画家陷入了沉思。",
          knowledgeTitle: "服饰史小注解：为什么晚宴不能穿日间外套、高领或素棉麻？",
          knowledgeBody: "19世纪西方贵族用“日严晚露”的强烈反差区隔日常与盛典：日间高领外套、阳伞、帽饰与棉麻材质象征白昼、户外或居家私域；晚宴舞会则要求低领露肩、无日间外套、高光丝缎长拖尾与过肘长手套。将日间元素带入夜间宫廷，不仅违背维多利亚审美规范，在当年甚至可能被宫廷司仪礼貌劝退。",
          museumNote: "历史延伸：有趣的是，至1890年代，随着女性社会活动扩大与“合理着装运动”（Rational Dress Movement）兴起，繁重夸张的巴斯尔裙撑终究退出了历史舞台。"
        }
      }
    }
  ],

  // 结局配置（合·结局展示）
  endings: [
    {
      id: "ending_muse",
      minScore: 8,
      badge: "至臻结局 · 沙龙星耀",
      title: "《烛影巴斯尔》：画坛缪斯与礼制典范",
      summary: "从晨光初露的梅费尔客厅，到玫瑰摇曳的肯辛顿玻璃温室，再到灯火辉煌的宫廷舞厅——你以三幕近乎完美的巴斯尔时期穿搭，精准驾驭了19世纪晚期英国上流社会关于时间、空间与阶层的全部服饰密码。沙龙画家为你挥毫绘就传世肖像，画中的鲸骨细腰、高翘臀撑与丝缎长拖尾，成为维多利亚晚期优雅礼制的永恒定格。",
      culturalInsight: "通过你的三次抉择，巴斯尔女装不再只是博物馆展柜里静止的织物，而是维多利亚时代“礼仪即身体叙事”的鲜活见证。"
    },
    {
      id: "ending_bloom",
      minScore: 5,
      badge: "成长结局 · 破茧名媛",
      title: "《画框之外》：在试错中读懂维多利亚衣橱",
      summary: "初涉社交季的你并非步步无瑕——在日间会客的严谨分寸、花园茶会的轻盈防晒与宫廷舞会的奢华规制之间，你曾有过几次令宾客莞尔的越界尝试。但正是在这些真实的历史礼仪碰撞中，你亲身领悟了巴斯尔裙撑、外套剪裁、面料光泽与配饰符号背后的文化逻辑，最终在华尔兹乐声里完成了从青涩少女到成熟淑女的蜕变。",
      culturalInsight: "每一次“误搭”与考据弹窗，都映照出19世纪西方服饰背后精密的社会秩序与审美演进。"
    },
    {
      id: "ending_rebel",
      minScore: 0,
      badge: "趣闻结局 · 破格先锋",
      title: "《反叛的裙撑》：惊动梅费尔的沙龙奇谭",
      summary: "礼仪导师摇着折扇连连叹息，伦敦小报也津津乐道于“阿什福德小姐挑战维多利亚着装法典”的逸事。然而在舞厅角落，一位支持服饰改革的艺术家却向你举杯致敬——历史终会证明，仅仅十年之后，厚重的巴斯尔裙撑与严苛的时辰束缚便将随19世纪落幕而消散，女性终将走向更自由轻盈的现代着装时代！",
      culturalInsight: "打破历史规范的反差感，恰恰反向凸显了巴斯尔时期服饰礼制的严密与束缚，引发我们对服饰与女性身体自由的当代思考。"
    }
  ],

  // 巴斯尔时期文化特征总结卡（结局页展示）
  culturalSummary: [
    {
      num: "Ⅰ",
      title: "造型革命：从圆蓬到后翘的建筑感",
      body: "1870年代起，女装告别了1860年代全方位膨胀的克里诺林圆裙，将全部视觉体积集中于臀部后方，以马鬃垫与钢丝巴斯尔裙撑塑造“胸腰紧贴、后臀高隆、前短后拖”的独特三维廓形。"
    },
    {
      num: "Ⅱ",
      title: "时空密码：日严晚露的维多利亚礼制",
      body: "白昼讲求高领、外套、帽饰、阳伞与哑光素雅面料，严禁拖地与裸露；夜晚宫廷舞会则反转规定低领露肩、光泽丝缎、过肘白手套与长拖尾。服饰本身即是精准的时钟与礼仪标尺。"
    },
    {
      num: "Ⅲ",
      title: "绘画互文：油画中的纺织与阶层叙事",
      body: "詹姆斯·蒂索、萨金特等19世纪画家的沙龙肖像与舞会画作，不仅定格了丝绸提花与蕾丝褶裥的物质质感，更借着装细节悄然叙说着维多利亚晚期贵族女性的身份认同与社交规训。"
    }
  ]
};
