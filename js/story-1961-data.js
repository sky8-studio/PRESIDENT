window.PresidentStory1961 = {
  "schemaVersion": "1.0.0",
  "presidentId": "park-chung-hee",
  "chapters": [
    {
      "chapterId": "ch3_rok_army",
      "title": "第三阶段：分裂、肃军与战火升迁",
      "period": "1945-1960",
      "nationalStatsMode": "contextual"
    },
    {
      "chapterId": "ch4_coup_scnr",
      "title": "第四阶段（上）：五·一六政变战术博弈与最高会议夺权",
      "period": "1961.05-1961.07",
      "nationalStatsMode": "active"
    }
  ],
  "npcs": [
    {
      "npcId": "park-sang-hee",
      "name": "朴相熙",
      "role": "三兄、善山地方社会活动家",
      "politicalStance": "nationalist_left",
      "trust": 70,
      "affinity": 75
    },
    {
      "npcId": "baek-seon-yeop",
      "name": "白善烨",
      "role": "陆军本部情报局长、满洲系资深将领",
      "politicalStance": "pro_us_institutional",
      "trust": 50,
      "affinity": 45
    },
    {
      "npcId": "yuk-young-soo",
      "name": "陆英修",
      "role": "妻子",
      "politicalStance": "moderate_conscience",
      "trust": 80,
      "affinity": 85
    },
    {
      "npcId": "kim-jong-pil",
      "name": "金钟泌",
      "role": "侄女婿、陆士八期核心、政变总策划",
      "politicalStance": "developmental_strategist",
      "trust": 80,
      "affinity": 78
    },
    {
      "npcId": "chang-do-young",
      "name": "张都映",
      "role": "陆军参谋总长",
      "politicalStance": "wavering_establishment",
      "trust": 40,
      "affinity": 30
    },
    {
      "npcId": "yun-bo-seon",
      "name": "尹潽善",
      "role": "第二共和国总统",
      "politicalStance": "conservative_opposition",
      "trust": 35,
      "affinity": 20
    },
    {
      "npcId": "chun-doo-hwan",
      "name": "全斗焕",
      "role": "陆士十一期大尉、首尔大学ROTC教官",
      "politicalStance": "hanahoe_praetorian",
      "trust": 55,
      "affinity": 50
    },
    {
      "npcId": "us-envoy",
      "name": "美方驻韩代表（马格鲁德将军 / 格林代办）",
      "role": "联合国军司令与美国驻韩使馆代办",
      "politicalStance": "cold_war_ally_watchdog",
      "trust": 40,
      "affinity": 35
    }
  ],
  "events": [
    {
      "eventId": "pch_ch3_01_return_and_october",
      "presidentId": "park-chung-hee",
      "chapterId": "ch3_rok_army",
      "date": {
        "year": 1946,
        "month": 10,
        "day": 6,
        "display": "1946年5月—1946年10月"
      },
      "title": "归乡轮船与大邱十月的枪声",
      "historicalStatus": "historical",
      "narration": [
        "1946年5月，我挤在美军登陆舰潮湿的甲板上从天津回到釜山。光复后的故土并没有想象中的欢庆：三八线将半岛拦腰截断，美军政厅治下的南方米价飞涨、霍乱流行，回上毛里老家没过几个月，迫于生计与唯一的军事专长，我考入了泰陵的朝鲜警备士官学校第二期。",
        "十月初的一个阴雨天，噩耗像闷雷一样砸进军校宿舍——大邱爆发抗议美军政厅强征夏粮与警察暴行的民众骚乱，风潮蔓延到善山与龟尾；三兄朴相熙为了出面调停并约束愤怒的人群，竟在混乱中被警察当街开枪击毙。",
        "赶回善山老家时，院子里只有母亲哭干了眼泪的哀嚎和一口薄薄的木棺。那个从小替我点灯、劝我考大邱师范、连日本巡查都没能折断他脊梁的三兄，竟然死在了自己同胞警察的枪口之下。",
        "葬礼过后，三兄生前的左翼挚友黄泰成、李在福等人悄悄找上了正在警备队任职的我。他们痛骂美军政厅留用亲日警察的腐败无能，问我愿不愿意替死去的兄长守望这片苦难的土地。烛火摇曳，胸中的悲愤与军人的理智正在激烈撕扯。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 11,
          "finance": 9,
          "stability": 12,
          "support": 28,
          "diplomacy": 35,
          "fairness": 16,
          "ruleOfLaw": 16
        }
      },
      "choices": [
        {
          "choiceId": "entangle_brother_leftist_circle",
          "label": "怀着丧兄之痛秘密接纳三兄挚友的联络，在军内与不满现状的南劳党青年军官暗通声气。",
          "historicalTag": "历史轨迹：卷入南劳党军内网",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 4,
              "politicalSkill": 2
            },
            "relationships": {
              "park-sang-hee": {
                "trust": 15,
                "affinity": 15
              }
            },
            "flagsSet": [
              "skwp_military_cell_linked"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 1,
              "description": "你在军内左翼组织留下的名册记录，将在建国后的大肃军中引来杀身之祸。",
              "effects": {
                "flagsSet": [
                  "high_purge_risk_1948"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch3_02_yeosu_purge",
          "conditionalNext": []
        },
        {
          "choiceId": "sympathize_but_refuse_membership",
          "label": "礼貌安抚兄长故交并资助遗孤，但严守职业军官底线，拒绝在任何秘密党派名册上落笔。",
          "historicalTag": "审慎距离策略",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 4,
              "leadership": 2,
              "interpersonal": -1
            },
            "flagsSet": [
              "skwp_peripheral_suspect"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_02_yeosu_purge",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch3_02_yeosu_purge"
    },
    {
      "eventId": "pch_ch3_02_yeosu_purge",
      "presidentId": "park-chung-hee",
      "chapterId": "ch3_rok_army",
      "date": {
        "year": 1948,
        "month": 11,
        "day": 15,
        "display": "1948年11月—1949年2月"
      },
      "title": "丽顺事变与生死审讯室",
      "historicalStatus": "historical",
      "narration": [
        "1948年8月大韩民国刚刚宣告成立，十月，驻丽水的第十四团便爆发了震惊全国的左翼军人叛乱。血腥镇压之后，陆军防谍队队长金昌龙掀起了席卷全军的“肃军运动”，成批青年军官被押上刑场。十一月的一个寒夜，宪兵的手铐终于铐上了我这名陆军少校的手腕。",
        "地下审讯室的灯泡昼夜不熄。军法会议的起诉书上写着足以判处死刑或无期徒刑的罪名。铁窗之外，每隔几天就能听见押赴水色刑场的卡车引擎声；铁窗之内，满洲军校出身的陆军情报局长白善烨大领与丁一权等人惜我军事才干，正冒着政治风险四处奔走求情。",
        "深夜，审讯官将一叠空白供词纸推到我面前，低声挑明了唯一的活路：只要彻底交代我所知晓的军内南劳党组织联络网以证悔过，情报局便能以“利用其专业才干戴罪立功”为由保住我的性命。",
        "钢笔冰冷如铁。写下去，我或许能走出这间死牢，却要一辈子活在背叛旧友的阴影与右翼政客随时翻旧账的猜忌里；若咬紧牙关拒不开口，明天的黎明或许就是生命的终点。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "stability": 18,
          "ruleOfLaw": 14
        }
      },
      "choices": [
        {
          "choiceId": "cooperate_military_list_only",
          "label": "接过钢笔供述已暴露的军内联络线以求生机，同时死守底线绝不牵连地方亲友与无辜同窗。",
          "historicalTag": "历史选择：绝境求生与戴罪留用",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 5,
              "negotiation": 3,
              "socialInfluence": -3
            },
            "relationships": {
              "baek-seon-yeop": {
                "trust": 18,
                "affinity": 15
              }
            },
            "flagsSet": [
              "yeosu_survived_by_baek",
              "red_stigma_vulnerability"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 8,
              "description": "1948年的南劳党涉案档案始终锁在美军与韩国防谍部门柜中，政变与大选时都将引发美方与反对派对你的“思想怀疑”。",
              "effects": {
                "flagsSet": [
                  "cia_red_file_on_park"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch3_03_korean_war_yuk",
          "conditionalNext": []
        },
        {
          "choiceId": "rely_on_innocence_and_manchuria_peers",
          "label": "坚持未参与实质叛乱，依靠前期审慎自持与满洲系同僚联名担保争取从轻发落。",
          "historicalTag": "依托军脉脱险",
          "prerequisites": {
            "allFlags": [
              "skwp_peripheral_suspect"
            ]
          },
          "lockReason": "由于此前已深度卷入军内左翼联络网，仅靠辩白无法免除重刑",
          "effects": {
            "personal": {
              "leadership": 3,
              "interpersonal": 4
            },
            "relationships": {
              "baek-seon-yeop": {
                "trust": 12,
                "affinity": 12
              }
            },
            "flagsSet": [
              "yeosu_survived_cleanly"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_03_korean_war_yuk",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch3_03_korean_war_yuk"
    },
    {
      "eventId": "pch_ch3_03_korean_war_yuk",
      "presidentId": "park-chung-hee",
      "chapterId": "ch3_rok_army",
      "date": {
        "year": 1950,
        "month": 12,
        "day": 12,
        "display": "1950年6月—1953年7月"
      },
      "title": "六二五战火与大邱教堂的婚礼",
      "historicalStatus": "historical",
      "narration": [
        "1950年6月25日黎明，北方的坦克越过三八线，汉城在三天内陷落。国家危亡之际，急需熟谙作战与情报的参谋人才，被剥夺军籍在情报局默默画了一年多作战地图的我，于6月30日重获少校军衔，随南撤的陆军本部一路退往大邱与釜山环形防线。母亲已在前一年夏天离世，乱世之中，是战争把我从政治死囚重新拉回了军旅舞台。",
        "在挤满难民的釜山与大邱，命运给了我两份影响后半生的馈赠。其一是在情报局共事并迎娶了我三兄长女朴荣玉的年轻中尉金钟泌——这位陆士八期的高材生头脑敏锐、胆略过人，看我的眼神满是敬服；其二，则是忠清北道沃川大家闺秀陆英修。",
        "陆英修的父亲嫌我出身贫寒、有过婚史又是朝不保夕的军人，极力反对这门亲事；但她却看中了我沉默背后的笃定，毅然离开家门随我来到战时临时首都。1950年12月12日，大邱计算洞圣堂外远处仍有炮火余音，我穿着借来的礼服牵起她的手。",
        "三年血战把整个半岛炸成了一片焦土，也让我从少校一路晋升为准将。看着大邱街头衣衫褴褛的战争孤儿和温柔坚韧的妻子，我第一次觉得，自己肩上的将星不该只是为了在废墟上打仗。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 6,
          "finance": 8,
          "stability": 20,
          "support": 32,
          "diplomacy": 48,
          "fairness": 25,
          "ruleOfLaw": 20
        }
      },
      "choices": [
        {
          "choiceId": "mentor_kjp_and_young_officers",
          "label": "在战地参谋业务中悉心栽培金钟泌等陆士八期青年军官，构建跨期数的少壮派信任核心。",
          "historicalTag": "历史轨迹：凝聚八期班底",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 4,
              "politicalSkill": 3,
              "interpersonal": 3
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 15,
                "affinity": 15
              },
              "yuk-young-soo": {
                "trust": 5,
                "affinity": 5
              }
            },
            "flagsSet": [
              "kma8_core_mentor"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_04_postwar_general",
          "conditionalNext": []
        },
        {
          "choiceId": "cherish_home_and_frontline_reputation",
          "label": "倾听陆英修对民间疾苦的体察，在前线师团与炮兵指挥中以身作则，树立纯粹战将威望。",
          "historicalTag": "稳固家风与军誉",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 5,
              "socialInfluence": 4
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 12,
                "affinity": 12
              },
              "baek-seon-yeop": {
                "trust": 8,
                "affinity": 6
              }
            },
            "flagsSet": [
              "frontline_clean_general"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_04_postwar_general",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch3_04_postwar_general"
    },
    {
      "eventId": "pch_ch3_04_postwar_general",
      "presidentId": "park-chung-hee",
      "chapterId": "ch3_rok_army",
      "date": {
        "year": 1956,
        "month": 7,
        "day": 1,
        "display": "1954年—1959年"
      },
      "title": "俄克拉荷马的公路与饥饿的军营",
      "historicalStatus": "historical",
      "narration": [
        "停战次年，我奉派前往美国俄克拉荷马州锡尔堡陆军炮兵学校进修半年。那是我平生第一次踏上西方工业强国的土地：笔直宽阔的州际高速公路一望无际，工厂烟囱昼夜轰鸣，普通美国家庭餐桌上的牛奶与肉食比我们将军官邸还要丰盛。而美军教官谈起韩国时，眼神里总带着施舍乞丐般的轻蔑。",
        "归国后的落差令人窒息。李承晚总统日渐衰老独断，自由党政客把美国援助当成私产瓜分；军队高层为了凑齐献给执政党的政治资金，竟然克扣前线士兵的副食费与冬衣军需，连卡车汽油都被倒卖到黑市。",
        "先后担任第五、第七师团长与第一野战军参谋长期间，我严令部属不得挪用一粒军粮，家里清贫得连陆英修都要靠踩缝纫机和节省炭火度日。“清廉却不好说话的朴少将”之名渐渐在年轻军官中传开。",
        "每逢周末，新堂洞那栋窄小的木屋里便坐满了金钟泌、金东河等满腹牢骚的中下级军官。他们喝着廉价烧酒拍案质问：难道我们流血守住的国家，就注定要烂在腐败政客和买办奸商手里吗？"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 15,
          "finance": 16,
          "stability": 28,
          "support": 25,
          "diplomacy": 45,
          "fairness": 22,
          "ruleOfLaw": 22
        }
      },
      "choices": [
        {
          "choiceId": "study_economic_infrastructure",
          "label": "将在美见闻的高速公路、电力与重工体系整理成册，悄悄与经济学界及技术官僚接触请教。",
          "historicalTag": "提前储备建国蓝图",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 4,
              "negotiation": 3
            },
            "flagsSet": [
              "us_highway_inspiration"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_05_april_revolution",
          "conditionalNext": []
        },
        {
          "choiceId": "shield_clean_junior_officers",
          "label": "拒绝向自由党上缴任何政治献金，公开庇护抵制军需贪腐的少壮派军官，哪怕因此屡遭调任闲职。",
          "historicalTag": "历史轨迹：少壮派精神旗帜",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 4,
              "socialInfluence": 6,
              "interpersonal": 3
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "incorruptible_general_prestige"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_05_april_revolution",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch3_05_april_revolution"
    },
    {
      "eventId": "pch_ch3_05_april_revolution",
      "presidentId": "park-chung-hee",
      "chapterId": "ch3_rok_army",
      "date": {
        "year": 1960,
        "month": 11,
        "day": 15,
        "display": "1960年3月—1960年12月"
      },
      "title": "四·一九的街头与折戟的整军运动",
      "historicalStatus": "historical",
      "narration": [
        "1960年春，担任釜山军需基地司令官的我亲眼见证了第一共和国的崩塌。自由党在3·15选举中的无耻舞弊点燃了全国学生的怒火，马山少年金朱烈的尸体浮上海面后，釜山数十万市民涌上街头。奉命兼任戒严事务所长的我严令部队枪口朝天、绝不向学生开火，甚至暗中致信陆军参谋总长宋尧赞促请李承晚下野。",
        "四·一九革命胜利了，尹潽善与张勉组建的第二共和国在内阁制下登场。全国沉浸在民主自由的狂喜中，可短短半年过去，街头每天都有数十起游行罢工，民主党内新旧两派为了分官夺权吵得不可开交，物价飞涨，北方又抛出南北联邦与学生会谈的攻势。",
        "在军队内部，金钟泌等十六名少壮派军官发起要求清洗贪腐将领的“整军运动”，不仅遭张勉内阁与美军司令马格鲁德联手压制，金钟泌等人反被勒令退役，而我也被调往大邱任第二军副司令官，明升暗降，几近边缘。",
        "1960年深秋的新堂洞夜色深沉。九名核心少壮派军官围坐在我的狭小客厅里，金钟泌压低声音说：合法的整军请愿已经死了，只有用军队的手术刀直接接管政权。桌上铺着汉城卫戍布防图，一旦点头，便再无回头路。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 18,
          "finance": 22,
          "stability": 25,
          "support": 40,
          "diplomacy": 45,
          "fairness": 38,
          "ruleOfLaw": 48
        }
      },
      "choices": [
        {
          "choiceId": "form_sindangdong_coup_hq",
          "label": "拍板组建秘密革命核心：授权金钟泌串联空输团、海军陆战队与第六管区炮兵，锁定五月举事。",
          "historicalTag": "历史选择：启动政变倒计时",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 4,
              "politicalSkill": 4
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 12,
                "affinity": 12
              }
            },
            "flagsSet": [
              "coup_plot_initiated",
              "coup_core_prepared"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_01_eve_of_may16",
          "conditionalNext": []
        },
        {
          "choiceId": "court_chang_do_young_ambiguity",
          "label": "在筹备兵力的同时，频繁拜访优柔寡断的陆军参谋总长张都映，用含糊言辞拉拢麻痹这位最高军头。",
          "historicalTag": "历史权谋：麻痹张都映",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 5,
              "negotiation": 4
            },
            "relationships": {
              "chang-do-young": {
                "trust": 12,
                "affinity": 10
              },
              "kim-jong-pil": {
                "trust": 6,
                "affinity": 6
              }
            },
            "flagsSet": [
              "coup_plot_initiated",
              "chang_pre_softened"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_01_eve_of_may16",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_01_eve_of_may16"
    },
    {
      "eventId": "pch_ch4_01_eve_of_may16",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 5,
        "day": 15,
        "display": "1961年5月15日 深夜22时30分"
      },
      "title": "五·一六第一关：第六管区的泄密警报",
      "historicalStatus": "historical",
      "narration": [
        "行动定在5月16日零时至凌晨三时。我换上作战军装走出新堂洞家门，陆英修默默替我理好衣领，没有多问一句，只是眼神里满是彻夜难眠的忧惧。然而刚赶到作为指挥部的文来洞第六管区司令部，最坏的消息便当头砸下——计划泄露了！",
        "原本参与举事的第30预备师团内部出现动摇军官向防谍队告密，陆军参谋总长张都映已经接到了“朴正熙今夜带兵进城”的紧急报告！此时此刻，五十余名效忠陆军本部的宪兵已经冲进第六管区大院，正试图扣押集结中的政变参谋。",
        "指挥室里的电话铃声凄厉刺耳，几位中领和大领脸色煞白，有人主张立刻销毁名册推迟举事，金钟泌则死死盯着我，手已经按在了腰间的手枪套上：箭已离弦，金浦的海军陆战队和空输特战团一旦失去联络，天亮前我们所有人都会被绑进西大门监狱！",
        "院外宪兵与卫兵已经推搡叫骂起来，距离零时出兵只剩不到九十分钟。"
      ],
      "prerequisites": {
        "allFlags": [
          "coup_plot_initiated"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "confront_mps_personally",
          "label": "挺身走出指挥室直面宪兵队长，以将军威严厉声喝退来人，严令空输团与陆战队不惜一切准时开拔！",
          "historicalTag": "历史选择：临危弹压宪兵",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -2
            },
            "personal": {
              "leadership": 5,
              "socialInfluence": 3
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 8,
                "affinity": 6
              }
            },
            "flagsSet": [
              "sixth_district_secured"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_02_han_river_bridge",
          "conditionalNext": []
        },
        {
          "choiceId": "stall_chang_on_telephone",
          "label": "亲自拨通张都映专线，以“年轻军官激愤难抑、我正前往安抚”拖延其下达全面镇压令，派金钟泌先赶去印制布告。",
          "historicalTag": "心理麻痹战术",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 5,
              "negotiation": 3
            },
            "relationships": {
              "chang-do-young": {
                "trust": 4,
                "affinity": 2
              }
            },
            "flagsSet": [
              "chang_hesitated_midnight"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_02_han_river_bridge",
          "conditionalNext": []
        },
        {
          "choiceId": "scramble_partial_delay",
          "label": "先销毁书面名册并临时调整行军路线避开宪兵主力，导致各路部队集结时间出现两小时混乱落差。",
          "historicalTag": "慌乱保守处置（高危隐患）",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": -4,
              "politicalSkill": -2
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": -8,
                "affinity": -6
              }
            },
            "flagsSet": [
              "coup_disorganized_start"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_02_han_river_bridge",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_02_han_river_bridge"
    },
    {
      "eventId": "pch_ch4_02_han_river_bridge",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 5,
        "day": 16,
        "display": "1961年5月16日 凌晨3时15分"
      },
      "title": "五·一六第二关：汉江大桥上的宪兵火线",
      "historicalStatus": "divergence_point",
      "narration": [
        "五月中旬的江风寒意刺骨。吉普车驶抵永登浦通往市中心的咽喉——汉江人道桥南端时，桥面已被张都映紧急调来的陆军宪兵第七中队用七辆重型卡车与铁丝网死死封锁，探照灯把沥青路面照得惨白。",
        "“不准过桥！违令者开枪！”宪兵哨卡率先扣动扳机，卡宾枪与机枪子弹擦着钢梁呼啸而过，打前阵的海军陆战队第一旅士兵被迫卧倒在桥栏两侧，队列一时停滞。几名年轻连长回过头望向我的吉普车，只差一步，这支仅三千六百人的孤军就会在天亮前溃散在江岸。",
        "脚下是奔流不息的汉江水。跨过这座桥，第二共和国由学生鲜血换来的宪政程序将在军靴下碎裂，我将终生背负政变夺权的原罪；若在此刻抬手止步，虽能免去同室操戈的流血，等待我的或许是军法审判，或许是一个继续在党争与贫困中摇摆的文官共和国。",
        "枪声在夜空回荡，距离夺取南山KBS广播电台的五点钟整点播音期限只剩最后一小时。"
      ],
      "prerequisites": {
        "allFlags": [
          "coup_plot_initiated"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "walk_into_fire_cross_bridge",
          "label": "推开车门步行走向探照灯光柱最前线，命令陆战队推开卡车拒马强行渡江，直扑南山中央广播电台！",
          "historicalTag": "历史选择：冒弹雨督战过桥",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -8,
              "ruleOfLaw": -20,
              "diplomacy": -10
            },
            "personal": {
              "leadership": 7,
              "socialInfluence": 12
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 10,
                "affinity": 10
              },
              "chang-do-young": {
                "trust": -15,
                "affinity": -18
              },
              "yun-bo-seon": {
                "trust": -15,
                "affinity": -20
              },
              "us-envoy": {
                "trust": -16,
                "affinity": -15
              }
            },
            "flagsSet": [
              "may16_coup_executed",
              "kbs_captured_dawn"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_03_blue_house_and_us_standoff",
          "conditionalNext": []
        },
        {
          "choiceId": "psychological_parley_at_bridge",
          "label": "严令前线停止还击避免伤亡，派参谋向桥头宪兵喊话劝降，以“清君侧救国”瓦解守桥官兵斗志。",
          "historicalTag": "少流血劝降过桥",
          "prerequisites": {
            "minPersonal": {
              "negotiation": 16
            }
          },
          "lockReason": "需要个人【谈判能力】达到 16 以上方可在火线上稳住守军",
          "effects": {
            "national": {
              "stability": -4,
              "ruleOfLaw": -15,
              "diplomacy": -7
            },
            "personal": {
              "negotiation": 5,
              "politicalSkill": 4
            },
            "relationships": {
              "chang-do-young": {
                "trust": -5,
                "affinity": -5
              },
              "us-envoy": {
                "trust": -10,
                "affinity": -10
              }
            },
            "flagsSet": [
              "may16_coup_executed",
              "bridge_crossed_bloodlessly"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_03_blue_house_and_us_standoff",
          "conditionalNext": []
        },
        {
          "choiceId": "abort_coup_at_han_river",
          "label": "勒住缰绳：下令全军熄火后撤、停止向本国士兵开火，天亮后独自承担整军抗命之责。",
          "historicalTag": "架空历史分流：止步汉江",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 4,
              "ruleOfLaw": 8,
              "support": 3
            },
            "personal": {
              "leadership": -4,
              "socialInfluence": 6,
              "interpersonal": 4
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": -25,
                "affinity": -20
              },
              "baek-seon-yeop": {
                "trust": 10,
                "affinity": 10
              },
              "yuk-young-soo": {
                "trust": 12,
                "affinity": 12
              },
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              }
            },
            "flagsSet": [
              "may16_aborted",
              "route_constitutional_soldier"
            ],
            "flagsCleared": [
              "coup_plot_initiated"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_const_01_aftermath_inquiry",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_03_blue_house_and_us_standoff"
    },
    {
      "eventId": "pch_ch4_03_blue_house_and_us_standoff",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 5,
        "day": 16,
        "display": "1961年5月16日 上午9时—下午3时"
      },
      "title": "五·一六第三关：消失的总理、美军声明与青瓦台摊牌",
      "historicalStatus": "historical",
      "narration": [
        "清晨五点，南山KBS电台准时播出了《革命公约》六条，汉城市民在广播声中惊醒。可占领陆军本部的喜悦还没持续两个小时，三道致命危机便接踵而至：第一，张勉总理在突击队破门前几分钟逃进惠化洞天主教修女院隐匿不出，内阁未辞职，我们便毫无宪政合法性；第二，联合国军司令马格鲁德上将与美国代办格林公开发表声明，宣布“全力支持张勉合宪政府”，并带着1948年我的南劳党旧档案怀疑这场政变背后有赤色背景！",
        "最危险的是第三道危机：驻扎原州的第一野战军司令李翰林中将手握四十万前线大军，只要青瓦台里的尹潽善总统签下一纸讨伐令，我们这三千六百名政变官兵不到半天就会被野战军与美军第八军碾成齑粉。",
        "上午九点半，我带着张都映驱车赶赴青瓦台面见尹潽善总统。尹潽善平日与张勉旧派与新派积怨极深，听到政变消息时冷冷地说了一句“该来的终究来了”，但马格鲁德将军随后便闯进青瓦台，当面要求尹潽善授权美韩联军立刻反击平叛！",
        "会客厅内空气凝固到了极点：一边是摇摆不定的张都映和随时可能下令讨伐的总统，另一边是虎视眈眈的美军与四十万第一野战军。"
      ],
      "prerequisites": {
        "allFlags": [
          "may16_coup_executed"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "elevate_chang_and_plead_yun",
          "label": "执礼甚恭地恳请尹潽善总统留任并致函野战军“避免内战引狼入室”，同时强推张都映挂名军革委议长稳住军心。",
          "historicalTag": "历史精妙操盘：借壳分化反扑",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 6,
              "diplomacy": 3
            },
            "personal": {
              "politicalSkill": 6,
              "negotiation": 4
            },
            "relationships": {
              "yun-bo-seon": {
                "trust": 8,
                "affinity": 5
              },
              "chang-do-young": {
                "trust": 6,
                "affinity": 4
              },
              "kim-jong-pil": {
                "trust": -2,
                "affinity": 0
              }
            },
            "flagsSet": [
              "yun_blocked_counterattack",
              "chang_installed_figurehead"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_04_first_army_and_kma_parade",
          "conditionalNext": []
        },
        {
          "choiceId": "secret_manchuria_envoy_to_lee",
          "label": "动用早年满洲军校与日本陆士同窗私交，火速派亲信直飞原州游说第一野战军司令李翰林以大局为重按兵不动。",
          "historicalTag": "满洲系同窗暗线（需早年军脉）",
          "prerequisites": {
            "anyFlags": [
              "manchuria_cadre_network",
              "deep_manchuria_brotherhood"
            ]
          },
          "lockReason": "需要第二阶段积累【满洲军校同窗人脉】方可直通李翰林司令部",
          "effects": {
            "national": {
              "stability": 8,
              "ruleOfLaw": 2
            },
            "personal": {
              "interpersonal": 5,
              "negotiation": 4
            },
            "flagsSet": [
              "first_army_pacified_by_ties",
              "chang_installed_figurehead"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_04_first_army_and_kma_parade",
          "conditionalNext": []
        },
        {
          "choiceId": "hardline_depose_president_defy_us",
          "label": "拒绝任何挂名妥协！当场软禁尹潽善与张都映，自行宣布接任国家元首并下令空输团对美军防区构筑街垒。",
          "historicalTag": "鲁莽强硬夺权（极高失败风险）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -12,
              "diplomacy": -18,
              "ruleOfLaw": -12,
              "support": -8
            },
            "personal": {
              "leadership": 2,
              "politicalSkill": -6
            },
            "relationships": {
              "yun-bo-seon": {
                "trust": -30,
                "affinity": -35
              },
              "chang-do-young": {
                "trust": -25,
                "affinity": -30
              },
              "us-envoy": {
                "trust": -25,
                "affinity": -25
              }
            },
            "flagsSet": [
              "coup_reckless_overreach"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_04_first_army_and_kma_parade",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_04_first_army_and_kma_parade"
    },
    {
      "eventId": "pch_ch4_04_first_army_and_kma_parade",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 5,
        "day": 18,
        "display": "1961年5月17日—5月18日"
      },
      "title": "五·一六第四关：终局裁决——第一野战军与全斗焕的陆士游行",
      "historicalStatus": "historical",
      "narration": [
        "政变进入第四十八个小时，胜负仍悬于一线。原州的第一野战军内部反对政变的声音依旧高涨，汉城市民观望沉默，华盛顿迟迟不肯承认军革委，连被推上议长席位的张都映也在暗中首鼠两端。",
        "就在这令人窒息的僵持时刻，一名身材敦实、目光灼灼的年轻大尉通过秘书闯进了我的办公室——他是陆军士官学校第十一期出身、现任首尔大学ROTC教官的全斗焕。作为第一代四年制正规陆士毕业生的领头人物，他亢奋地向我请命：只要我点头，他立刻回泰陵串联卢泰愚等同期骨干，发动八百名陆士在校生徒全副礼服穿行汉城大道公开游行支持革命！",
        "与此同时，金钟泌也递来两条紧急战报：一是特工已查明张勉总理藏身的修女院位置，可以劝诱或威逼其出面召开最后一次内阁会议“合法总辞”；二是可以派精锐宪兵潜入原州，在黎明前突袭逮捕第一野战军司令李翰林。",
        "看着眼前满脸狂热效忠之色的全斗焕大尉，我深知：让军校学生走上街头干政，能瞬间击垮国内外对军心分裂的观望，却也会在这些二十多岁的未来将领心里埋下“政治投机可获破格重赏”的种子；而若此刻处置失当，第一野战军的坦克明天就会开进汉城。"
      ],
      "prerequisites": {
        "allFlags": [
          "may16_coup_executed"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "approve_chun_parade_and_cabinet_resign",
          "label": "当场嘉许并批准全斗焕发动陆士生徒大游行！同步控制李翰林并促成张勉内阁召开总辞会议完成权力交接。",
          "historicalTag": "历史决胜手：陆士游行与形式合法交接",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 12,
              "support": 5,
              "ruleOfLaw": -6,
              "diplomacy": 4
            },
            "personal": {
              "leadership": 5,
              "politicalSkill": 5,
              "socialInfluence": 12
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": 22,
                "affinity": 20
              },
              "kim-jong-pil": {
                "trust": 8,
                "affinity": 8
              },
              "us-envoy": {
                "trust": 5,
                "affinity": 4
              }
            },
            "flagsSet": [
              "coup_succeeded_decisively",
              "hanahoe_seeded"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 7,
              "description": "全斗焕等正规陆士十一期军官因政变护驾之功倍受宠信，军内以岭南籍正规陆士为核心的私组织“一心会”悄然坐大。",
              "effects": {
                "flagsSet": [
                  "hanahoe_growing_in_army"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch4_05_scnr_and_kcia",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "coup_reckless_overreach",
                  "coup_disorganized_start"
                ]
              },
              "nextEvent": "pch_end_coup_failed"
            }
          ]
        },
        {
          "choiceId": "forbid_cadet_politics_rely_on_diplomacy",
          "label": "严词拒绝全斗焕让军校生上街干政的提议！以“坚决反共与尽快还政”说服美方默许，并礼送张勉内阁体面总辞。",
          "historicalTag": "克制整军手：阻断新军部干政火种",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 5,
              "diplomacy": 10,
              "ruleOfLaw": 5,
              "support": 3
            },
            "personal": {
              "negotiation": 6,
              "politicalSkill": 5
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": -10,
                "affinity": -8
              },
              "baek-seon-yeop": {
                "trust": 8,
                "affinity": 8
              },
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              }
            },
            "flagsSet": [
              "coup_succeeded_restrained",
              "kma_kept_apolitical"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_05_scnr_and_kcia",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "coup_reckless_overreach"
                ]
              },
              "nextEvent": "pch_end_coup_failed"
            }
          ]
        },
        {
          "choiceId": "brute_force_crush_all_resistance",
          "label": "无视张勉内阁辞职程序与美军警告，直接调动炮兵对原州方向摆出开战姿态，强逼全军无条件臣服！",
          "historicalTag": "孤注一掷武力威胁（极易兵败）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -8,
              "diplomacy": -12,
              "ruleOfLaw": -10,
              "support": -8
            },
            "personal": {
              "leadership": 3,
              "negotiation": -6
            },
            "flagsSet": [
              "coup_succeeded_bloody"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_05_scnr_and_kcia",
          "conditionalNext": [
            {
              "when": {
                "notFlags": [
                  "first_army_pacified_by_ties"
                ]
              },
              "nextEvent": "pch_end_coup_failed"
            }
          ]
        }
      ],
      "nextEvent": "pch_ch4_05_scnr_and_kcia"
    },
    {
      "eventId": "pch_end_coup_failed",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 5,
        "day": 19,
        "display": "1961年5月19日"
      },
      "title": "折戟汉江：三日天下与西大门军法处",
      "historicalStatus": "ending",
      "narration": [
        "5月19日拂晓，汉城外围传来了震耳欲聋的坦克履带轰鸣声——但那不是效忠我们的部队。由于我们在政治分化与盟友安抚上的连续失算，第一野战军主力在联合国军司令马格鲁德的空中掩护下沿京春公路合围汉城，原本首鼠两端的张都映见风向逆转，当即在广播里宣布自己系“遭叛军胁迫”，倒戈下令卫戍宪兵反击。",
        "三千六百名孤立无援的政变官兵在十倍兵力的包围下迅速瓦解。为了避免汉城化作焦土，我在陆军本部烧毁了最后的行动手稿，解下配枪放在办公桌上。",
        "走出大楼被宪兵押上吉普车时，五月刺眼的阳光照在街道两侧散落的《革命公约》传单上。车窗外，疲惫而惶惑的市民冷漠地注视着我们这群失败的叛将，张勉内阁在惊魂未定中重返国会大厦，继续他们吵闹而低效的议程。",
        "西大门监狱的铁门在身后重重合拢。我脑海中那些关于高速公路、蔚山钢铁厂与五年计划的草图，永远停留在了一名四十四岁落败少将的囚室梦境里；而大韩民国将在另一条没有朴正熙的动荡轨道上，摸索它未知的命运。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_may16_failed",
        "endingTitle": "折戟汉江：未竟的军事革命",
        "isHistorical": false,
        "summary": "由于在5·16政变关键72小时内失去政治缓冲与军心制衡，军事接管在美军第八军与第一野战军联合反制下宣告破产，朴正熙的政治生命止步于1961年5月。"
      }
    },
    {
      "eventId": "pch_ch4_05_scnr_and_kcia",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_scnr",
      "date": {
        "year": 1961,
        "month": 7,
        "day": 3,
        "display": "1961年5月下旬—7月"
      },
      "title": "五·一六第五关：国家重建最高会议、肃清张都映与中央情报部",
      "historicalStatus": "historical",
      "narration": [
        "政变的硝烟散去，“军事革命委员会”正式改组为掌握立法、行政、司法全权的“国家重建最高会议”。首尔街头的不良帮派被集中清剿，农渔村高利贷宣布整理，久旱逢甘霖的一场春雨让厌倦混乱的市民对新军政投来了夹杂着敬畏的期盼。",
        "但最高权力容不下两颗头颅。挂名议长张都映及其平安道派系军官很快试图架空我们这批真正的举事核心，甚至想在访美与人事任命上独揽大权；与此同时，金钟泌呈上了一份足以改变韩国未来数十年政治生态的方案——组建直属最高权力、凌驾于一切部委之上的“中央情报部”（KCIA），统筹国内外情报与反间谍、监控一切潜在政敌。",
        "议长办公室外，因陆士游行立功的全斗焕大尉也正等候着是否调入议长室担任民愿秘书官的任命状。7月初的深夜，我手握最高会议的人事大权：是以铁腕清洗张都映系、赋予中央情报部无孔不入的权力来铸造绝对稳定的施政铁笼，还是在革命之初便给情报特权套上缰绳？"
      ],
      "prerequisites": {
        "anyFlags": [
          "coup_succeeded_decisively",
          "coup_succeeded_restrained",
          "coup_succeeded_bloody"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "purge_chang_empower_kcia_and_chun",
          "label": "果断以反革命案清洗张都映系接任最高议长！批准金钟泌组建强力中央情报部，并召全斗焕入议长室贴身历练。",
          "historicalTag": "历史选择：铁腕集权与情报建制",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 14,
              "finance": -3,
              "ruleOfLaw": -10,
              "support": 2
            },
            "personal": {
              "politicalSkill": 6,
              "leadership": 5
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 12,
                "affinity": 10
              },
              "chang-do-young": {
                "trust": -40,
                "affinity": -50
              },
              "chun-doo-hwan": {
                "trust": 12,
                "affinity": 12
              }
            },
            "flagsSet": [
              "scnr_chairman_consolidated",
              "kcia_unrestricted_power",
              "chun_in_chairman_office"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 5,
              "description": "不受制约的中央情报部在高效弹压反对派的同时，其证券风波与监听越权也将不断侵蚀政府法治公信力。",
              "effects": {
                "national": {
                  "ruleOfLaw": -5,
                  "support": -3
                },
                "flagsSet": [
                  "kcia_scandal_prone"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch4_06_chaebol_bargain",
          "conditionalNext": []
        },
        {
          "choiceId": "retire_chang_softly_limit_kcia",
          "label": "令张都映体面辞职赴美而不兴大狱，严格限定中央情报部仅负责对朝防谍、不得介入国内民事与经济运行。",
          "historicalTag": "温和整肃与限制特务政治",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 5,
              "ruleOfLaw": 4,
              "diplomacy": 6,
              "support": 4
            },
            "personal": {
              "negotiation": 4,
              "politicalSkill": 4
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": -6,
                "affinity": -4
              },
              "chang-do-young": {
                "trust": -10,
                "affinity": -10
              },
              "us-envoy": {
                "trust": 8,
                "affinity": 8
              }
            },
            "flagsSet": [
              "scnr_chairman_consolidated",
              "kcia_strictly_external"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_06_chaebol_bargain",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_06_chaebol_bargain"
    }
  ]
};
