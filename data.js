// EduVerse Agent — 确定性文化知识库与三语绘本/教案数据包
// 每个主题均包含：权威史实来源、原文摘录、四页三语互动绘本、原创SVG场景标识、课堂示范活动卡

window.EDUVERSE_THEMES = {
  "hk-neon": {
    id: "hk-neon",
    badge: "香港主场 · 非遗与城市记忆",
    title: {
      zh: "香港霓虹招牌：夜色里的汉字美学",
      yue: "香港霓虹招牌：夜幕下嘅漢字美學",
      en: "Hong Kong Neon Signs: Typography of the Night"
    },
    subtitle: {
      zh: "探索20世纪香港街头霓虹灯工艺、书法字体与城市集体记忆",
      yue: "探索20世紀香港街頭霓虹燈工藝、書法字體同城市集體記憶",
      en: "Exploring 20th-century Hong Kong neon craft, calligraphy, and urban memory"
    },
    grade: "小学高年级 / 初中（通识、视觉艺术与语文跨学科）",
    duration: "45 分钟",
    facts: [
      {
        id: "F-HK-01",
        claim: "香港霓虹招牌兴盛于1950至1980年代，融合中式传统书法（如北魏楷书）与玻璃管弯曲工艺。",
        source: "香港西九文化区 M+ 视觉文化博物馆《探索霓虹》线上档案",
        excerpt: "「由1950年代起，霓虹招牌成为香港视觉景观的重要标志，工匠以手工屈曲玻璃管，把书法家题写的北魏体等汉字化为立体光影。」",
        verified: true
      },
      {
        id: "F-HK-02",
        claim: "霓虹灯不同色彩来自玻璃管内充入的惰性气体（如氖气呈橙红、氩气配荧光粉呈蓝绿）与电极高压放电。",
        source: "香港科学馆《光影与气体放电》科普展品说明",
        excerpt: "「纯氖气在高压放电下发出标志性橙红光；若充入氩气与微量水银蒸气并涂覆不同荧光粉，可呈现蓝、绿、白等数十种色彩。」",
        verified: true
      },
      {
        id: "F-HK-03",
        claim: "因应《建筑物条例》安全监管，大量大型伸出式霓虹招牌逐步拆卸，民间保育机构正以数字化与展览形式保存工艺。",
        source: "香港屋宇署招牌监管制度说明 & 霓虹交汇（Tetra Neon Exchange）保育记录",
        excerpt: "「在保障行人安全的前提下，保育团体协助抢救具历史价值的霓虹招牌，并通过修复、口述历史及公共展览延续工艺记忆。」",
        verified: true
      }
    ],
    pages: [
      {
        scene: "neon-street",
        title: { zh: "第一幕：油麻地的发光夜空", yue: "第一幕：油麻地嘅發光夜空", en: "Act 1: The Glowing Sky of Yau Ma Tei" },
        text: {
          zh: "傍晚六点半，维港的海风吹过弥敦道。一声轻响，成排悬在半空的汉字同时点亮——当铺的「押」字、茶楼的「茗」字、裁缝店的红蓝线条，把整条街变成了一本发光的立体书。",
          yue: "傍晚六點半，維港嘅海風吹過彌敦道。啪一聲，一排排掛喺半空嘅漢字齊齊著燈——當舖嘅「押」字、茶樓嘅「茗」字、裁縫舖嘅紅藍線條，將成條街變成一本會發光嘅立體書。",
          en: "At 6:30 PM, the Victoria Harbour breeze sweeps down Nathan Road. With a soft hum, suspended Chinese characters ignite—pawnshops, tea houses, and tailor studios turn the street into a luminous pop-up book."
        },
        quiz: {
          zh: "互动思考：为什么老香港招牌喜欢用粗壮有力的「北魏体」汉字？",
          yue: "互動思考：點解舊香港招牌鍾意用粗壯有力嘅「北魏體」漢字？",
          en: "Think: Why did vintage Hong Kong signs favor bold 'Beiwei' calligraphic strokes?"
        }
      },
      {
        scene: "neon-workshop",
        title: { zh: "第二幕：火焰上的玻璃书法家", yue: "第二幕：火焰上嘅玻璃書法家", en: "Act 2: Glass Calligraphers Over Flame" },
        text: {
          zh: "在窄小的工坊里，霓虹师傅把笔直的玻璃管放在高温喷火嘴上烤软，凭双手与眼力弯出汉字的撇捺折钩。每一笔拐弯，都是火候与耐心的对话。",
          yue: "喺細細間工場入面，霓虹師傅將直直嘅玻璃管擺喺高溫火嘴上面燒軟，憑住雙手同眼界屈出漢字嘅撇捺折鉤。每一個轉彎，都係火候同耐性嘅對話。",
          en: "Inside a compact workshop, the neon master softens straight glass tubes over an open flame, bending strokes and hooks solely by hand and eye—a dialogue between heat and patience."
        },
        quiz: {
          zh: "科学小问：纯氖气（Neon）通电后会发出什么颜色的光？",
          yue: "科學小問：純氖氣（Neon）通電之後會發出咩顏色嘅光？",
          en: "Science Check: What color does pure Neon gas emit when electrified?"
        }
      },
      {
        scene: "neon-science",
        title: { zh: "第三幕：气体里的彩虹密码", yue: "第三幕：氣體入面嘅彩虹密碼", en: "Act 3: The Rainbow Code Inside Gas" },
        text: {
          zh: "原来，橙红色来自氖气，清透的蓝与绿则靠氩气与荧光粉联手变出。艺术与物理在玻璃管里握了手，让香港的夜晚有了独一无二的色盘。",
          yue: "原來，橙紅色來自氖氣，清透嘅藍同綠就靠氬氣同螢光粉拍住上變出嚟。藝術同物理喺玻璃管入面握咗手，令香港嘅夜晚有咗獨一無二嘅色盤。",
          en: "Orange-red comes from neon gas, while crisp blues and greens emerge from argon paired with phosphor coatings. Art and physics shake hands inside glass to paint Hong Kong's night palette."
        },
        quiz: {
          zh: "创意任务：如果为你最喜欢的校园社团设计一块霓虹招牌，你会选哪两种颜色？",
          yue: "創意任務：如果幫你最鍾意嘅校園學會設計一塊霓虹招牌，你會揀邊兩種顏色？",
          en: "Creative Prompt: Pick two neon colors to design a sign for your favorite school club."
        }
      },
      {
        scene: "neon-future",
        title: { zh: "第四幕：把光影留给未来", yue: "第四幕：將光影留俾未來", en: "Act 4: Preserving Light for Tomorrow" },
        text: {
          zh: "为了街道安全，许多老招牌慢慢卸下，但它们并没有消失——它们走进博物馆、数字档案与今天的课堂，成为下一代继续创作的灵感火种。",
          yue: "為咗街道安全，好多舊招牌慢慢拆落嚟，但佢哋並冇消失——佢哋行入博物館、數碼檔案同今日嘅課室，成為下一代繼續創作嘅靈感火種。",
          en: "For street safety, many historic signs have been taken down, yet they live on—entering museums, digital archives, and today's classroom as creative sparks for the next generation."
        },
        quiz: {
          zh: "思辨讨论：在「城市安全」与「文化遗产保留」之间，我们可以用哪些科技手段实现双赢？",
          yue: "思辨討論：喺「城市安全」同「文化遺產保留」之間，我哋可以用咩科技手段達致雙贏？",
          en: "Discussion: How can technology balance urban safety with cultural heritage preservation?"
        }
      }
    ],
    activityCard: {
      zh: {
        objectives: [
          "理解香港霓虹招牌在1950–1980年代的城市文化价值与汉字书法特征",
          "掌握惰性气体（氖气/氩气）高压放电发光的基础科学原理",
          "运用三语表达与跨学科思维，探讨非遗保育与城市安全的平衡方案"
        ],
        questions: [
          { q: "Q1（基础观察）：霓虹招牌中的「北魏体」在远距离观看时有什么视觉优势？", a: "笔画方折厚重、结构紧凑、辨识度高，在夜间强光与复杂街景中依然清晰易读。" },
          { q: "Q2（跨学科原理）：如何不靠外部染色漆，仅靠管内气体与涂层得到不同颜色的霓虹光？", a: "纯氖气放电发橙红光；氩气配合微量水银蒸气产生紫外线激发管壁不同荧光粉，从而呈现蓝、绿、白等色。" },
          { q: "Q3（开放思辨）：请你为社区提出一个保留霓虹文化记忆的可行方案。", a: "示例：3D激光扫描建立线上数字街景博物馆；将拆卸招牌修复后移入室内文创空间或社区展览馆。" }
        ],
        homework: "课后10分钟微任务：拍摄身边一块有设计感的汉字招牌，用普通话或粤语录一段30秒语音介绍它的字体特点。"
      },
      yue: {
        objectives: [
          "了解香港霓虹招牌喺1950–1980年代嘅城市文化價值同漢字書法特色",
          "認識惰性氣體（氖氣/氬氣）高壓放電發光嘅基礎科學原理",
          "運用三語表達同跨學科思維，思考非遺保育同城市安全嘅平衡方法"
        ],
        questions: [
          { q: "Q1（基礎觀察）：霓虹招牌入面嘅「北魏體」喺遠處望埋去有咩視覺優勢？", a: "筆畫方折厚重、結構緊湊、辨識度高，喺夜晚強光同複雜街景之下都一樣清清楚楚。" },
          { q: "Q2（跨學科原理）：點解唔使喺外面油漆，單靠管內氣體同塗層都可以出到唔同顏色？", a: "純氖氣放電會出橙紅光；氬氣配微量水銀蒸氣激發管壁唔同螢光粉，就可以變出藍、綠、白等多種顏色。" },
          { q: "Q3（開放思辨）：請你幫社區構思一個保留霓虹文化記憶嘅可行方案。", a: "例子：用3D掃描建立線上數碼街景館；將拆落嚟嘅招牌修復後搬入室內文創空間或社區展廳。" }
        ],
        homework: "課後10分鐘微任務：影低身邊一塊有設計感嘅漢字招牌，用粵語錄一段30秒語音介紹佢嘅字體特色。"
      },
      en: {
        objectives: [
          "Analyze the cultural significance and calligraphic style of 1950s–1980s Hong Kong neon signs.",
          "Explain basic noble-gas discharge physics (Neon vs. Argon + phosphor coatings).",
          "Evaluate practical ways to balance urban safety with heritage preservation."
        ],
        questions: [
          { q: "Q1 (Observation): Why is Beiwei calligraphy effective for distant night-time legibility?", a: "Its angular, thick strokes and compact geometry resist halation and stay legible against busy streetscapes." },
          { q: "Q2 (STEM Link): How do artisans create blue or green neon without painting the outer glass?", a: "By filling tubes with argon and mercury vapor whose UV emission excites interior phosphor coatings." },
          { q: "Q3 (Synthesis): Propose one sustainable way to preserve neon heritage in your city.", a: "Example: 3D photogrammetry digital archives, plus restoring dismantled signs for indoor community galleries." }
        ],
        homework: "10-min Mini Task: Photograph a local typographic sign and record a 30-second audio note analyzing its lettering."
      }
    }
  },

  "jinan-springs": {
    id: "jinan-springs",
    badge: "齐鲁文脉 · 生态与水文",
    title: {
      zh: "济南七十二名泉：石缝里流淌的诗城",
      yue: "濟南七十二名泉：石縫入面流淌嘅詩城",
      en: "Seventy-Two Springs of Jinan: A City Born of Karst Water"
    },
    subtitle: {
      zh: "从喀斯特地下水文到「家家泉水，户户垂杨」的千年古城生活",
      yue: "由喀斯特地下水文到「家家泉水，戶戶垂楊」嘅千年古城生活",
      en: "From karst hydrogeology to a thousand-year-old poetic water city"
    },
    grade: "小学高年级 / 初中（地理、历史与语文跨学科）",
    duration: "45 分钟",
    facts: [
      {
        id: "F-JN-01",
        claim: "济南南部为泰山北麓石灰岩山区，北部为火成岩隔水层，地下水向北流动受阻后沿岩溶裂隙喷涌成泉。",
        source: "《济南泉水志》水文地质成因章节",
        excerpt: "「南高北低的地形与石灰岩溶洞导水、北部辉长岩体阻水，共同造就了济南老城区承压地下水集中涌出的自然奇观。」",
        verified: true
      },
      {
        id: "F-JN-02",
        claim: "清代文学家刘鹗在《老残游记》中以「家家泉水，户户垂杨」精准概括了济南老城风貌。",
        source: "刘鹗《老残游记》第二回原文",
        excerpt: "「到了济南府，进得城来，家家泉水，户户垂杨，比那江南风景，觉得更为有趣。」",
        verified: true
      }
    ],
    pages: [
      {
        scene: "spring-karst",
        title: { zh: "第一幕：藏在泰山脚下的地下河", yue: "第一幕：匿埋喺泰山腳下嘅地下河", en: "Act 1: The Underground River Beneath Mount Tai" },
        text: {
          zh: "雨水落在泰山北麓的石灰岩山坡上，顺着看不见的溶洞一路向北奔跑。当它撞上老城北边坚硬的岩石墙，便欢快地向上跃出地面——这就是济南的泉。",
          yue: "雨水落喺泰山北麓嘅石灰岩山坡上面，順住睇唔見嘅溶洞一路向北跑。當佢撞到老城北邊硬淨嘅岩石牆，就開開心心咁向上跳出地面——呢啲就係濟南嘅泉。",
          en: "Rainwater seeps through limestone slopes north of Mount Tai, racing through hidden karst caverns until an impermeable rock wall forces it upward—giving birth to Jinan's springs."
        },
        quiz: {
          zh: "地理快问：如果南部山区过度硬化地面、雨水无法下渗，泉水会发生什么变化？",
          yue: "地理快問：如果南部山區過度硬化地面、雨水滲唔落去，泉水會有咩變化？",
          en: "Geo Check: What happens to the springs if southern recharge areas are paved over?"
        }
      },
      {
        scene: "spring-courtyard",
        title: { zh: "第二幕：家家泉水，户户垂杨", yue: "第二幕：家家泉水，戶戶垂楊", en: "Act 2: Springs by Every Door" },
        text: {
          zh: "在曲水亭街的青石板旁，清冽的泉水常年保持在18℃左右。夏天冰镇西瓜，冬天氤氲白雾，诗人与居民在同一池水边写下了千年的烟火气。",
          yue: "喺曲水亭街嘅青石板旁邊，清涼嘅泉水長年保持喺18℃左右。夏天浸凍西瓜，冬天冒出白霧，詩人同街坊喺同一池水邊寫低咗千年嘅煙火氣。",
          en: "Along Qushuiting Street, crystal spring water stays near 18°C year-round—chilling melons in summer and steaming gently in winter, weaving poetry into daily life."
        },
        quiz: {
          zh: "语文链接：「家家泉水，户户垂杨」出自哪部清代名著？",
          yue: "語文連結：「家家泉水，戶戶垂楊」出自邊部清代名著？",
          en: "Literature Link: Which Qing-dynasty classic coined 'springs at every home, willows at every door'?"
        }
      }
    ],
    activityCard: {
      zh: {
        objectives: [
          "用简图解释济南「南渗北阻」的喀斯特承压泉成因",
          "体会古典文学描写与真实地理环境的对应关系",
          "建立城市海绵化与地下水补给保护的生态意识"
        ],
        questions: [
          { q: "Q1（水文成因）：为什么泉水集中在济南老城区涌出，而不是平均分布在平原？", a: "南部石灰岩利于雨水下渗导水，北部火成岩隔水层阻挡地下水继续北流，导致承压水在交界处集中喷涌。" },
          { q: "Q2（生态保护）：现代城市建设中如何保护泉水持续喷涌？", a: "保护南部补给区植被、建设渗水铺装（海绵城市）、严控地下水开采与生态补源。" }
        ],
        homework: "画一张「一滴雨水的泉城旅行图」，标出下渗、潜流、受阻、喷涌四个环节。"
      },
      yue: {
        objectives: [
          "用簡圖解釋濟南「南滲北阻」嘅喀斯特承壓泉成因",
          "體會古典文學描寫同真實地理環境嘅對應關係",
          "建立城市海綿化同地下水補給保護嘅生態意識"
        ],
        questions: [
          { q: "Q1（水文成因）：點解泉水集中喺濟南老城區湧出，而唔係平均分佈喺平原？", a: "南部石灰岩利於雨水下滲導水，北部火成岩隔水層擋住地下水繼續向北流，令承壓水喺交界處集中噴湧。" },
          { q: "Q2（生態保護）：現代城市建設點樣保護泉水持續噴湧？", a: "保護南部補給區植被、建設透水鋪裝（海綿城市）、嚴格控制地下水開採。" }
        ],
        homework: "畫一張「一滴雨水嘅泉城旅行圖」，標出下滲、潛流、受阻、噴湧四個環節。"
      },
      en: {
        objectives: [
          "Diagram Jinan's karst artesian spring mechanism (southern recharge + northern barrier).",
          "Connect classical Chinese prose with real hydrological geography.",
          "Evaluate sponge-city strategies for urban groundwater conservation."
        ],
        questions: [
          { q: "Q1 (Hydrology): Why do springs cluster in Jinan's old town rather than across the whole plain?", a: "Permeable southern limestone channels rainwater northward until impermeable igneous rock blocks it, forcing pressurized water upward." },
          { q: "Q2 (Ecology): How can modern urban planning keep the springs flowing?", a: "Protect southern recharge zones, install permeable pavements, and regulate groundwater extraction." }
        ],
        homework: "Sketch 'A Raindrop's Journey Through Jinan' marking infiltration, karst flow, barrier, and emergence."
      }
    }
  },

  "dunhuang-feitian": {
    id: "dunhuang-feitian",
    badge: "丝路文明 · 矿物颜料与数字敦煌",
    title: {
      zh: "敦煌飞天：千年不褪色的丝路矿物色",
      yue: "敦煌飛天：千年唔褪色嘅絲路礦物色",
      en: "Dunhuang Apsaras: Millennial Mineral Pigments of the Silk Road"
    },
    subtitle: {
      zh: "揭秘青金石、孔雀石与数字化扫描如何守护莫高窟壁画",
      yue: "揭秘青金石、孔雀石同數碼化掃描點樣守護莫高窟壁畫",
      en: "How lapis lazuli, malachite, and digital archiving preserve Mogao murals"
    },
    grade: "小学高年级 / 初中（历史、化学与美术跨学科）",
    duration: "45 分钟",
    facts: [
      {
        id: "F-DH-01",
        claim: "敦煌莫高窟壁画大量使用天然矿物颜料，如青金石（群青蓝）、孔雀石（石绿）、朱砂（红），因此历经千年仍色泽稳定。",
        source: "敦煌研究院《莫高窟壁画颜料科学分析报告》",
        excerpt: "「古代画师沿丝绸之路输入阿富汗青金石等珍贵矿物，研磨成粉并调入动物胶绘制壁画，展现出远超植物染料的耐光稳定性。」",
        verified: true
      },
      {
        id: "F-DH-02",
        claim: "敦煌研究院通过高精度摄影采集与多光谱成像建设「数字敦煌」，实现文物永久保存与全球共享。",
        source: "敦煌研究院「数字敦煌」开放素材库介绍",
        excerpt: "「数字化技术不仅记录壁画毫米级纹理，还让全球学生与研究者无需进入脆弱洞窟即可近距离研学。」",
        verified: true
      }
    ],
    pages: [
      {
        scene: "dunhuang-pigment",
        title: { zh: "第一幕：跨越帕米尔高原的蓝色宝石", yue: "第一幕：跨越帕米爾高原嘅藍色寶石", en: "Act 1: Blue Gemstones Across the Silk Road" },
        text: {
          zh: "一千多年前，驼队把来自阿富汗的青金石运到敦煌。画师把宝石磨成细腻粉末，拌入清胶，在幽暗洞窟里画出了飘逸的飞天衣袂——那一抹蓝，至今仍在闪耀。",
          yue: "一千幾年前，駱駝隊將嚟自阿富汗嘅青金石運到敦煌。畫師將寶石磨成幼滑粉末，撈入清膠，喺幽暗洞窟入面畫出飄逸嘅飛天衣帶——嗰一抹藍，到今日依然閃耀。",
          en: "Over a millennium ago, Silk Road caravans carried Afghan lapis lazuli to Dunhuang. Ground into fine powder, it painted flowing Apsara ribbons whose blue still glows today."
        },
        quiz: {
          zh: "化学小问：为什么天然矿物颜料比普通植物染料更不容易褪色？",
          yue: "化學小問：點解天然礦物顏料比普通植物染料更唔容易褪色？",
          en: "Chemistry Check: Why do mineral pigments resist fading better than plant dyes?"
        }
      },
      {
        scene: "dunhuang-digital",
        title: { zh: "第二幕：给洞窟穿上数字保护衣", yue: "第二幕：幫洞窟著上數碼保護衣", en: "Act 2: A Digital Shield for Ancient Caves" },
        text: {
          zh: "风沙与湿度会让壁画起甲酥碱。今天的守护者用高精度相机和AI修复算法，把整座莫高窟搬进云端，让千年飞天在全世界的课堂上重新起舞。",
          yue: "風沙同濕度會令壁畫起甲酥鹼。今日嘅守護者用高精度相機同AI修復算法，將成座莫高窟搬上雲端，令千年飛天喺全世界嘅課室重新起舞。",
          en: "Wind and humidity slowly weather cave walls. Today's conservators use high-precision imaging and AI restoration to bring Mogao into the cloud—letting Apsaras dance in classrooms worldwide."
        },
        quiz: {
          zh: "科技思考：AI能「完全替代」真实文物的保护吗？为什么？",
          yue: "科技思考：AI可唔可以「完全替代」真實文物嘅保護？點解？",
          en: "Critical Thinking: Can digital AI copies ever replace physical conservation? Why or why not?"
        }
      }
    ],
    activityCard: {
      zh: {
        objectives: [
          "认识丝绸之路贸易如何影响敦煌壁画的矿物颜料来源",
          "对比无机矿物颜料与有机植物染料的化学稳定性差异",
          "理解数字人文技术如何赋能文化遗产保护与跨文化教育"
        ],
        questions: [
          { q: "Q1（丝路贸易）：为什么敦煌壁画里会出现产自中亚的青金石？", a: "敦煌是丝绸之路咽喉要道，商贸与文化交流使珍贵矿物得以跨境输入并融入本土艺术。" },
          { q: "Q2（数字伦理）：用AI补全残缺壁画时，为什么必须标明「原貌 vs AI推演」？", a: "避免历史信息失真与幻觉误导，保证学术严谨性与文物真实性。" }
        ],
        homework: "在「数字敦煌」中任选一幅壁画，找出3种主色调并猜测它对应的天然矿物。"
      },
      yue: {
        objectives: [
          "認識絲綢之路貿易點樣影響敦煌壁畫嘅礦物顏料來源",
          "對比無機礦物顏料同有機植物染料嘅化學穩定性差異",
          "理解數碼人文技術點樣賦能文化遺產保護同跨文化教育"
        ],
        questions: [
          { q: "Q1（絲路貿易）：點解敦煌壁畫入面會出現產自中亞嘅青金石？", a: "敦煌係絲綢之路咽喉要道，商貿同文化交流令珍貴礦物得以跨境輸入並融入本土藝術。" },
          { q: "Q2（數碼倫理）：用AI補全殘缺壁畫嗰陣，點解一定要標明「原貌 vs AI推演」？", a: "避免歷史資訊失真同幻覺誤導，確保學術嚴謹性同文物真實性。" }
        ],
        homework: "揀一幅敦煌壁畫，搵出3種主色調並估下佢對應嘅天然礦物。"
      },
      en: {
        objectives: [
          "Trace how Silk Road trade supplied exotic mineral pigments to Dunhuang artisans.",
          "Compare chemical lightfastness of inorganic minerals versus organic plant dyes.",
          "Explain why provenance labeling is vital in AI-assisted heritage restoration."
        ],
        questions: [
          { q: "Q1 (History): How did Afghan lapis lazuli reach Dunhuang's cave painters?", a: "Dunhuang sat at the crossroads of the Silk Road, connecting Central Asian trade networks with Chinese workshops." },
          { q: "Q2 (AI Ethics): Why must AI mural reconstructions clearly separate original vs. inferred areas?", a: "To prevent historical distortion and hallucination while preserving scholarly integrity." }
        ],
        homework: "Inspect one Mogao mural online, identify 3 dominant colors, and match them to likely minerals."
      }
    }
  }
};
