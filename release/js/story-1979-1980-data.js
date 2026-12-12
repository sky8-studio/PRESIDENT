window.PresidentStory1979_1980 = {
  "schemaVersion": "1.0.0",
  "presidentId": "park-chung-hee",
  "chapters": [
    {
      "chapterId": "ch7_crisis_1979",
      "title": "第七阶段：釜马风雷、宫井洞之夜与历史审判",
      "period": "1979-1980+",
      "nationalStatsMode": "active"
    }
  ],
  "npcs": [
    {
      "npcId": "chun-doo-hwan",
      "name": "全斗焕",
      "role": "第一师团长 / 国军保安司令官候选人、“一心会”首脑",
      "politicalStance": "hanahoe_praetorian",
      "trust": 70,
      "affinity": 65
    },
    {
      "npcId": "kim-jae-gyu",
      "name": "金载圭",
      "role": "中央情报部长、陆士二期同窗兼善山同乡",
      "politicalStance": "security_moderate_late",
      "trust": 60,
      "affinity": 55
    },
    {
      "npcId": "cha-ji-cheol",
      "name": "车智澈",
      "role": "总统警卫室长",
      "politicalStance": "hardline_praetorian",
      "trust": 80,
      "affinity": 75
    },
    {
      "npcId": "kim-young-sam",
      "name": "金泳三",
      "role": "新民党总裁",
      "politicalStance": "parliamentary_opposition",
      "trust": 15,
      "affinity": 10
    },
    {
      "npcId": "kim-dae-jung",
      "name": "金大中",
      "role": "软禁中的在野党民主运动领袖",
      "politicalStance": "reformist_opposition",
      "trust": 10,
      "affinity": 5
    },
    {
      "npcId": "us-envoy",
      "name": "威廉·格莱斯顿",
      "role": "美国驻韩大使",
      "politicalStance": "cold_war_ally_watchdog",
      "trust": 30,
      "affinity": 25
    }
  ],
  "events": [
    {
      "eventId": "pch_ch7_01_stabilization_and_yh",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 8,
        "day": 11,
        "display": "1979年3月—1979年8月"
      },
      "title": "保安司帅印、滞胀阵痛与YH女工的黎明",
      "historicalStatus": "historical",
      "narration": [
        "1979年的春天来得格外阴沉。伊朗革命引爆了第二次石油危机，过去六年倾尽国力举债猛推的重化学工业终于撞上了剧烈的滞胀冰山：物价飙升、中小出口企业成批倒闭，我不得不忍痛批准副总理申铉确与经济企划官僚金在益的《经济综合安定化措施》，踩下急刹车紧缩信贷——这意味着失业与破产的寒风正吹向每一个普通家庭。",
        "三月间，主管全军将领监听与军政防谍的最关键岗位——国军保安司令官出现空缺。若六年前“一心会”未被连根拔起，昔日陆士游行的先锋、如今的第一师团长全斗焕少将便是摆在案头最耀眼也最锋利的候选人；他精力充沛、忠诚老练，却也手握一张庞大的岭南军脉网络。",
        "紧缩的苦果在盛夏彻底引爆。8月9日，曾获政府出口嘉奖的假发厂“YH贸易”在社长卷款潜逃美国后突然倒闭，近两百名走投无路的年轻女工闯入在野党新民党总部静坐绝食，高喊“让我们活下去”。新任新民党总裁金泳三公开声援女工，把劳资悲剧迅速烧成了冲击维新体制的政治烈火。",
        "8月11日凌晨，一千余名防暴警察已将新民党大厦团团围住。警卫室主战派催促立刻破门清场、严惩挑衅维新的在野党；而内阁温和派却警告，棍棒砸向哭喊的底层女工，只会彻底点燃全国压抑十年的怒火。"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "economy": -4,
          "finance": -4,
          "support": -6
        }
      },
      "choices": [
        {
          "choiceId": "appoint_chun_and_storm_yh",
          "label": "任命全斗焕执掌国军保安司坐镇全军！下令警方凌晨强行攻入新民党总部清场，绝不容许劳工与在野党合流！",
          "historicalTag": "历史选择：保安司授印全斗焕 + 强攻YH事件",
          "prerequisites": {
            "notFlags": [
              "hanahoe_dismantled"
            ]
          },
          "lockReason": "由于1973年已彻底解散一心会并剥夺全斗焕实权，其已不具备接掌保安司资格",
          "effects": {
            "national": {
              "stability": -4,
              "support": -10,
              "fairness": -8,
              "ruleOfLaw": -10,
              "diplomacy": -5
            },
            "personal": {
              "leadership": 2,
              "socialInfluence": -6
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": 20,
                "affinity": 18
              },
              "cha-ji-cheol": {
                "trust": 10,
                "affinity": 8
              },
              "kim-young-sam": {
                "trust": -20,
                "affinity": -25
              }
            },
            "flagsSet": [
              "chun_dsc_commander",
              "yh_raid_tragedy"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_02_kys_expulsion_buma",
          "conditionalNext": []
        },
        {
          "choiceId": "regular_general_dsc_and_storm_yh",
          "label": "由正规陆军非派系将领接任保安司令官，但仍下令警方凌晨强行驱散新民党总部内的YH静坐女工以维持秩序。",
          "historicalTag": "军务避开全斗焕但强硬镇压YH",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -3,
              "support": -9,
              "fairness": -7,
              "ruleOfLaw": -9
            },
            "personal": {
              "socialInfluence": -5
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": -15,
                "affinity": -15
              },
              "kim-young-sam": {
                "trust": -20,
                "affinity": -22
              }
            },
            "flagsSet": [
              "regular_dsc_commander",
              "yh_raid_tragedy"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_02_kys_expulsion_buma",
          "conditionalNext": []
        },
        {
          "choiceId": "compensate_workers_avoid_raid",
          "label": "严令警方不得踏入在野党总部半步！责令劳动厅查封潜逃资方资产代发欠薪、由正规无派系将领接掌保安司。",
          "historicalTag": "克制化解劳资危机",
          "prerequisites": {},
          "effects": {
            "national": {
              "finance": -4,
              "fairness": 8,
              "support": 7,
              "ruleOfLaw": 6,
              "stability": 3
            },
            "personal": {
              "negotiation": 5,
              "socialInfluence": 5
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": 10,
                "affinity": 10
              },
              "kim-young-sam": {
                "trust": 6,
                "affinity": 5
              },
              "cha-ji-cheol": {
                "trust": -12,
                "affinity": -10
              },
              "chun-doo-hwan": {
                "trust": -12,
                "affinity": -12
              }
            },
            "flagsSet": [
              "regular_dsc_commander",
              "yh_peacefully_settled"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_02_kys_expulsion_buma",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch7_02_kys_expulsion_buma"
    },
    {
      "eventId": "pch_ch7_02_kys_expulsion_buma",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 10,
        "day": 18,
        "display": "1979年9月—1979年10月18日"
      },
      "title": "金泳三除名案与釜马街头的火光",
      "historicalStatus": "historical",
      "narration": [
        "秋天刚至，对抗便彻底失控。新民党总裁金泳三接受《纽约时报》采访时公开呼吁美国卡特政府停止支持我的独裁政权。看到译文的那一刻，胸口积压已久的怒火彻底冲垮了理智——在野党领袖竟然借助外国报纸来推翻大韩民国总统！",
        "10月4日，在车智澈等强硬派力主下，执政党与维政会议员仅用十分钟便强行通过了韩国宪政史上前所未有的决议：剥夺第一在野党总裁金泳三的国会议员资格！随后，新民党全体六十六名议员集体递交辞呈，美国政府震怒之下召回驻韩大使格莱斯顿以示严正抗议。",
        "真正的晴天霹雳在十月中旬轰然炸响。不是在汉城，也不是在湖南，而是在我执政十八年最稳固的岭南基本盘、金泳三的政治故乡——釜山与马山！10月16日，釜山大学学生冲出校门，原本以为只是又一场普通学潮，可仅仅一夜之间，数以万计的普通市民、出租车司机、小商贩和工厂工人纷纷加入怒潮，火光映红了釜山南浦洞与马山出口自由地域的夜空，派出所、税关与执政党部被怒火吞没。",
        "我不得不下令对釜山宣布非常戒严、对马山颁布卫戍令并调动空输特战旅进驻。10月18日，亲赴釜山微服察看的中央情报部长金载圭脸色惨白地回到青瓦台汇报：“阁下，这不是少数不纯分子煽动，而是物价、税负与十八年积怨引发的彻底民乱！如果不靠政治方式妥协，火势马上就会烧到汉城与全国！”"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "stability": -14,
          "support": -12,
          "diplomacy": -10
        }
      },
      "choices": [
        {
          "choiceId": "enforce_martial_law_and_scold_kcia",
          "label": "绝不能在暴徒面前示弱！严斥金载圭情报失职、命令空输部队在釜山与马山采取一切强力手段恢复秩序！",
          "historicalTag": "历史选择：釜马戒严强压与苛责金载圭",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -6,
              "ruleOfLaw": -12,
              "support": -10,
              "diplomacy": -8
            },
            "personal": {
              "politicalSkill": -4
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": -22,
                "affinity": -20
              },
              "cha-ji-cheol": {
                "trust": 12,
                "affinity": 10
              },
              "kim-young-sam": {
                "trust": -15,
                "affinity": -15
              },
              "us-envoy": {
                "trust": -12,
                "affinity": -12
              }
            },
            "flagsSet": [
              "buma_hard_crackdown",
              "kcia_humiliated"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_03_blue_house_rift",
          "conditionalNext": []
        },
        {
          "choiceId": "restrain_troops_listen_to_kim_jae_gyu",
          "label": "令进驻釜马的部队严禁实弹开火、避免任何市民死亡，深夜单独召见金载圭与总理细听实情，重新评估政治出路。",
          "historicalTag": "压住火线：听取情报部长警讯",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 3,
              "ruleOfLaw": 5,
              "support": 5,
              "diplomacy": 4
            },
            "personal": {
              "negotiation": 4,
              "politicalSkill": 4
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": 12,
                "affinity": 12
              },
              "cha-ji-cheol": {
                "trust": -15,
                "affinity": -12
              }
            },
            "flagsSet": [
              "buma_troops_restrained"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_03_blue_house_rift",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch7_03_blue_house_rift"
    },
    {
      "eventId": "pch_ch7_03_blue_house_rift",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 10,
        "day": 24,
        "display": "1979年10月19日—10月25日"
      },
      "title": "十月悬崖：坦克镇压还是政治破局？",
      "historicalStatus": "divergence_point",
      "narration": [
        "1979年10月下旬的青瓦台，像一座随时可能从内部炸裂的高压熔炉。窗外的红枫已经深透，而屋内两名我最核心的近臣正处于不共戴天的决裂边缘。",
        "一边是手握警卫重兵、气焰熏天的车智澈。他在我的面前肆无忌惮地羞辱金载圭软弱无能，甚至拍着胸脯吐出令所有文官幕僚脊背发凉的狂言：“阁下，柬埔寨死了两三百万人也没事！汉城要是敢闹事，我们就开坦克碾过去，哪怕碾死一两百万人也要死保维新体制！”",
        "另一边，则是与我同出善山、同为陆士二期同窗的中央情报部长金载圭。连日来他面色枯槁、神经紧绷到极点，私下里甚至流露出被逼至死角的绝望；据传他不仅在焦虑自己随时会被撤职顶罪，更深信只要车智澈还在我身边鼓吹血洗街头，不仅数百万市民将血流成河，连我亲手缔造的国家与我本人的名誉都将毁于一旦。",
        "同时，美国驻韩大使馆已传话警告：若韩国在釜马之后演变为大规模屠杀，美韩同盟与西方商业信贷将瞬间冻结。我独自站在空荡荡的青瓦台官邸走廊上，仿佛又听见五年前陆英修轻声劝我的话语。",
        "十八年铁腕统治走到了最后一道十字路口：继续偏信强硬派维持高压、准备撤换软弱的同窗；趁一切尚未彻底崩毁之前罢免车智澈、向在野党伸出修宪退场的橄榄枝；抑或干脆先发制人清洗金载圭，把整个国家彻底交给戒严坦克？"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "back_cha_plan_replace_kim",
          "label": "斥责金载圭患得患失、情报部门毫无威慑力！默许车智澈的强硬备战方案，暗中准备在秋季人事调整中撤换金载圭。",
          "historicalTag": "历史选择：孤立于强硬回音室（走向10·26宫井洞）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -6,
              "ruleOfLaw": -8
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": -40,
                "affinity": -40
              },
              "cha-ji-cheol": {
                "trust": 15,
                "affinity": 12
              }
            },
            "flagsSet": [
              "kim_jae_gyu_cornered",
              "historical_oct26_triggered"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_04_gongjeongdong",
          "conditionalNext": []
        },
        {
          "choiceId": "dismiss_cha_open_constitutional_talks",
          "label": "猛然警醒于那句“碾死百万人”的疯狂！当即罢免车智澈警卫室长职务，解除马山卫戍令，委派金载圭与总理秘密接触金泳三开启1981修宪直选谈判！",
          "historicalTag": "架空历史分流 E1：维新政治软着陆（需前期留有缓和余地或高谈判力）",
          "prerequisites": {
            "anyFlags": [
              "heeded_1978_warning",
              "cha_ji_cheol_checked",
              "buma_troops_restrained",
              "yh_peacefully_settled"
            ]
          },
          "lockReason": "你在1978—1979年间一味高压拒绝所有缓冲信号，朝野互信与青瓦台温和渠道已彻底断绝，此刻无人相信你的谈判诚意",
          "effects": {
            "national": {
              "ruleOfLaw": 16,
              "diplomacy": 14,
              "support": 12,
              "stability": -4
            },
            "personal": {
              "politicalSkill": 8,
              "negotiation": 8,
              "socialInfluence": 10
            },
            "relationships": {
              "cha-ji-cheol": {
                "trust": -60,
                "affinity": -60
              },
              "kim-jae-gyu": {
                "trust": 25,
                "affinity": 22
              },
              "kim-young-sam": {
                "trust": 18,
                "affinity": 15
              },
              "us-envoy": {
                "trust": 20,
                "affinity": 18
              }
            },
            "flagsSet": [
              "cha_dismissed_oct1979",
              "route_1979_soft_landing"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_1979_compromise",
          "conditionalNext": []
        },
        {
          "choiceId": "preemptive_arrest_kim_unleash_tanks",
          "label": "敏锐察觉金载圭眼神异样与情报部动摇！抢先下令保安司突袭解除金载圭职务并软禁，全国实施紧急戒严、由车智澈与军中强硬派铁腕清剿一切抗议！",
          "historicalTag": "架空历史分流 E2：先发清洗与坦克戒严",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -8,
              "ruleOfLaw": -22,
              "support": -20,
              "diplomacy": -22,
              "finance": -10
            },
            "personal": {
              "leadership": 2,
              "socialInfluence": -15
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": -60,
                "affinity": -60
              },
              "cha-ji-cheol": {
                "trust": 20,
                "affinity": 20
              },
              "chun-doo-hwan": {
                "trust": 15,
                "affinity": 12
              },
              "us-envoy": {
                "trust": -30,
                "affinity": -30
              }
            },
            "flagsSet": [
              "kim_jae_gyu_purged_oct1979",
              "route_1979_iron_fist"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_1979_ironfist",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch7_04_gongjeongdong"
    },
    {
      "eventId": "pch_ch7_04_gongjeongdong",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 10,
        "day": 26,
        "display": "1979年10月26日 晚19时40分"
      },
      "title": "宫井洞之夜：插桥川的秋风与最后的晚宴",
      "historicalStatus": "historical",
      "narration": [
        "1979年10月26日白昼，秋高气爽。我乘直升机赴忠清南道出席插桥川防潮堤竣工典礼——看着原本贫瘠的盐碱滩涂化作万顷良田与宽阔水库，连日来被釜马抗争压得喘不过气的胸口，难得透进了一丝宽慰。这是我一生最熟悉的画面：把荒山变成绿林，把泥路铺成高速，把饥饿的农庄变成工业基地。",
        "傍晚返回汉城，我通知宫井洞中央情报部安全屋准备晚宴。狭小的宴会厅里坐着秘书室长金桂元、警卫室长车智澈，以及神色阴郁、几乎一言不发的中央情报部长金载圭。电视机正在播报插桥川的新闻，酒杯渐空，话题却不可避免地滑回到了釜山、马山与在野党的抗争上。",
        "车智澈借着酒意再次高声斥责中央情报部软弱无能，连我也在疲惫与恼怒中冷声质问情报部究竟在干什么。坐在对面的金载圭默默起身离开了宴会厅，几分钟后又推门走了回来——他的西装口袋沉甸甸的，额头上沁满细密的冷汗，双唇紧抿，目光直勾勾地穿过餐桌。",
        "没有人知道，从1917年善山郡那间茅屋出发、走过四十里泥土路、新京雪原、丽顺死牢、汉江大桥与十八年青瓦台风云的漫长人生，竟然只剩下最后几十秒。就在他突然拍向金桂元肩膀、厉声喝道“阁下，您带着这样的废物能搞好政治吗”的刹那，那支瓦尔特PPK手枪的枪口亮起了刺眼的火光。"
      ],
      "prerequisites": {
        "allFlags": [
          "historical_oct26_triggered"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "final_words_im_fine",
          "label": "捂住灼痛的胸口，在混乱的硝烟中低声说出那句最后的话语：“我……没关系。”",
          "historicalTag": "历史终幕：宫井洞枪声落下",
          "prerequisites": {},
          "effects": {
            "flagsSet": [
              "park_assassinated_oct26"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_historical_1979_chun_coup",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "hanahoe_dismantled"
                ]
              },
              "nextEvent": "pch_end_historical_1979_seoul_spring"
            }
          ]
        },
        {
          "choiceId": "final_silent_flashback",
          "label": "在意识沉入黑暗前的刹那，眼前闪过金乌山的寒冬、京釜高速的烟尘与陆英修远去的背影。",
          "historicalTag": "历史终幕：回望六十二载浮沉",
          "prerequisites": {},
          "effects": {
            "flagsSet": [
              "park_assassinated_oct26"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_historical_1979_chun_coup",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "hanahoe_dismantled"
                ]
              },
              "nextEvent": "pch_end_historical_1979_seoul_spring"
            }
          ]
        }
      ],
      "nextEvent": "pch_end_historical_1979_chun_coup"
    },
    {
      "eventId": "pch_end_historical_1979_chun_coup",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 12,
        "day": 12,
        "display": "1979年10月26日之后（真实历史延展）"
      },
      "title": "历史终局：钢铁巨人与未熄的军靴回响",
      "historicalStatus": "ending",
      "narration": [
        "1979年11月3日，国葬车队缓缓驶过汉城光化门大道，数十万市民在初冬寒风中低头啜泣——有人哀悼那个带领国家摆脱千年饥荒与贫穷的铁腕奠基人，也有人在沉默中长舒一口气，期盼着压在头顶七年的维新铁幕终于碎裂。",
        "然而，历史的回声比任何人预料的都要沉重。因为当年你亲手保下了“一心会”并将国军保安司令部的帅印交到全斗焕手里，10·26事件发生仅仅四十七天后的12月12日，全斗焕与卢泰愚便以调查弑君案为名调动前线精锐突袭陆军本部，发动了12·12军事叛乱。你十八年前跨过汉江大桥时开启的“军人干政”先例，以更加冷酷的方式在你身后的土地上重演；次年五月，光州街头的鲜血染红了南国初夏，韩国又经历八年新军部威权统治，直到1987年六月民主抗争才真正迎来直选宪政。",
        "数十年后，大韩民国跻身世界发达工业与科技强国之列。浦项的钢水、蔚山的巨轮、贯穿半岛的高速公路与全球领先的半导体产业，无一不烙印着那个时代拼死奠基的筋骨；而同样深深刻在这片土地记忆里的，是殖民军校的原罪争议、劳工与民主人士在铁幕下的血泪、大财阀与社会不公的结构性遗患，以及宫井洞那声令人扼腕的枪响。",
        "历史没有给你一张非黑即白的判决书。功过是非，尽留后世评说。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_historical_1979_true",
        "endingTitle": "结局达成：循规蹈矩",
        "isHistorical": true,
        "summary": "你走完了朴正熙极具张力的真实历史人生——以绝对集权换取举世瞩目的工业跃升，却也在宫井洞的枪声中谢幕，而未被清除的“一心会”令韩国在1980年再度跌入军人政变的循环。",
        "epilogueVariants": [
          {
            "when": {
              "minNational": {
                "economy": 70
              }
            },
            "tag": "工业评价：世界级制造强国基石",
            "text": "你留下的钢铁、造船、电子与高速公路网络在1980年代爆发惊人红利，令韩国成为二十世纪唯一从赤贫殖民地跨入发达工业国行列的典范。"
          },
          {
            "when": {
              "maxNational": {
                "economy": 45
              }
            },
            "tag": "工业评价：未竟的工业蓝图",
            "text": "由于执政期多次在重化扩张与外资谈判中犹豫收缩，你身后的韩国虽然财政负担较轻，却未能建立足以傲视全球的重工业与财阀舰队。"
          },
          {
            "when": {
              "minNational": {
                "fairness": 45
              }
            },
            "tag": "社会评价：更具温度的发展遗产",
            "text": "因你在全泰壹事件与新村运动间守住了劳工与分配底线，后世对你的批评中多了几分体谅，称你为“未曾彻底忘却穷苦出身的严厉家长”。"
          },
          {
            "when": {
              "maxNational": {
                "ruleOfLaw": 20
              }
            },
            "tag": "宪政评价：深重的威权伤痕",
            "text": "长期紧急措施、情报越权与司法高压给韩国公民社会留下漫长创伤，数代知识分子与民主人士始终将维新时期视为共和国最黑暗的宪政寒冬。"
          }
        ],
        "achievement": "循规蹈矩",
        "achievementId": "ach_true_history_1979"
      }
    },
    {
      "eventId": "pch_end_historical_1979_seoul_spring",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1980,
        "month": 5,
        "day": 15,
        "display": "1979年10月26日之后（身后架空分流）"
      },
      "title": "历史变奏：枪声之后，没有坦克的“首尔之春”",
      "historicalStatus": "ending",
      "narration": [
        "1979年10月26日宫井洞的枪声依然夺走了你的生命，维新体制在一夜之间轰然倒塌。可这一次，你生前留下的最后一道制度防火墙，在最危急的时刻拯救了身后的共和国。",
        "因为早在1973年尹必镛事件中你便力排众议彻底解散了秘密私组织“一心会”，剥夺了全斗焕等政治军人的兵权，10·26之后，正规陆军参谋总长郑升和与严守军纪的野战将领稳稳掌控住了全军指挥链，无人能够调动前线师团进京作乱。历史上的12·12军事叛乱没有发生，5·18光州流血悲剧从未降临在这片半岛上。",
        "1980年的“首尔之春”没有被履带碾碎。代总统崔圭夏与朝野政党在平稳的军政秩序下迅速完成修宪，年底举行了公开公正的总统直选——无论是金大中、金泳三还是金钟泌，韩国提前整整七年告别了军人政治，昂首迈入工业发达与宪政民主并行的新纪元。",
        "后世史家在为你立传时，总会在批评维新体制的章节末尾添上一笔深沉的敬意：这位亲手打开军队干政大门的总统，至少在生前亲手折断了军内私组织延续独裁的锁链，让大韩民国在自己倒下之后，直接走向了春天。"
      ],
      "prerequisites": {
        "allFlags": [
          "park_assassinated_oct26",
          "hanahoe_dismantled"
        ]
      },
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_historical_1979_no_1212",
        "endingTitle": "宫井洞后的首尔之春：断绝新军部的遗产",
        "isHistorical": false,
        "summary": "你倒在了1979年的宫井洞，但因1973年铁腕清除“一心会”的远见，全斗焕无力发动12·12叛乱，1980年的首尔之春没有流血，韩国提前七年平稳进入民主时代。",
        "epilogueVariants": [
          {
            "when": {
              "minNational": {
                "economy": 65
              }
            },
            "tag": "双轨遗产：带着重工业腾飞的民主共和国",
            "text": "1980年诞生的新文官政府完整承接了浦项钢铁、蔚山造船与京釜动脉，没有历经军变内耗的韩国在八十年代迎来更加稳健的繁荣。"
          }
        ]
      }
    },
    {
      "eventId": "pch_alt_1979_compromise",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 11,
        "day": 18,
        "display": "1979年11月—1980年2月"
      },
      "title": "架空 E1：青瓦台圆桌谈判与新军部的暗夜异动",
      "historicalStatus": "alternate",
      "narration": [
        "1979年10月26日平静地过去了，宫井洞没有响起枪声。我当机立断解除车智澈的警卫室长职务、取消马山卫戍令并撤回对金泳三的除名案，像一盆清凉的秋雨瞬间浇熄了釜山与马山蔓延的火光；华盛顿立刻恢复大使派驻，长期紧绷的国内外局势奇迹般地迎来了一线生机。",
        "十一月中旬，金泳三与获释解除软禁的金大中在重重警卫下踏入青瓦台——这是维新七年来，总统与两位最锋利的在野党领袖首次面对面坐在同一张圆桌旁。经过数周惊心动魄的拉锯，我们草签了《汉江宪政过渡协议》：取消紧急措施第九号，一年内由朝野合议起草恢复总统直选的新宪法，我承诺主持1981年大选后彻底退出政坛，换取新政府保障重化学工业规划连续性与军队和平过渡。",
        "然而，就在协议即将向全国广播的前夜，金载圭面色铁青地冲进书房递来一份最高级别密报：陆军内部极度敌视政治让步的强硬派正在蠢蠢欲动！如果六年前我曾庇护过全斗焕与“一心会”，如今手握国军保安司大权的全斗焕与特战司、首警司的岭南少壮派正以“防止赤化、保卫阁下与维新功业”为名密谋在黎明前封锁青瓦台、发动“清君侧”式军事接管！",
        "十八年前我用少壮派军官推翻了第二共和国；如今，当年亲手喂大的年轻狼群，正试图把我锁进“荣誉退隐”的黄金牢笼里。这是我作为最高统帅的最后一场决战。"
      ],
      "prerequisites": {
        "allFlags": [
          "route_1979_soft_landing"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "neutralize_hanahoe_and_broadcast_accord",
          "label": "连夜亲临陆军本部与首都警备司令部坐镇，依靠正规军将领与最高统帅铁腕先手解除保安司兵权，天明时向全国发表《还政于民修宪宣言》！",
          "historicalTag": "统帅压阵：完成和平修宪交权（需已解散一心会或极高领导能力）",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": 18,
              "stability": 8,
              "diplomacy": 14,
              "support": 16
            },
            "personal": {
              "leadership": 6,
              "socialInfluence": 15
            },
            "relationships": {
              "kim-jae-gyu": {
                "trust": 15,
                "affinity": 15
              },
              "kim-young-sam": {
                "trust": 15,
                "affinity": 12
              },
              "kim-dae-jung": {
                "trust": 12,
                "affinity": 10
              },
              "chun-doo-hwan": {
                "trust": -40,
                "affinity": -40
              }
            },
            "flagsSet": [
              "transition_accord_secured"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_alt_soft_landing",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "hanahoe_protected",
                  "chun_dsc_commander"
                ],
                "maxPersonal": {
                  "leadership": 58
                }
              },
              "nextEvent": "pch_end_alt_hanahoe_palace_coup"
            }
          ]
        },
        {
          "choiceId": "compromise_with_young_officers_slow_reform",
          "label": "顾忌军队分裂，私下安抚全斗焕与少壮派，承诺把直选过渡期拉长至五年、并允许新军部派系在过渡内阁中掌握国防与情报部。",
          "historicalTag": "向少壮派妥协（纵虎归山隐患）",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": -6,
              "support": -10,
              "stability": -6
            },
            "relationships": {
              "kim-young-sam": {
                "trust": -20,
                "affinity": -20
              },
              "chun-doo-hwan": {
                "trust": 10,
                "affinity": 5
              }
            }
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_alt_hanahoe_palace_coup",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "hanahoe_dismantled"
                ]
              },
              "nextEvent": "pch_end_alt_soft_landing"
            }
          ]
        }
      ],
      "nextEvent": "pch_end_alt_soft_landing"
    },
    {
      "eventId": "pch_end_alt_soft_landing",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1981,
        "month": 3,
        "day": 3,
        "display": "1981年3月3日"
      },
      "title": "架空结局 E1：威权的开启者，亦是威权的终结者",
      "historicalStatus": "ending",
      "narration": [
        "1981年3月3日，汉城奖忠体育馆春阳和煦。六十三岁的我最后一次以总统身份走上宣誓台，将国玺亲手移交给了经由全民直接投票选出的新任文官总统。台下响起的掌声里没有狂热的个人崇拜，却有一种久违的、沉甸甸的释然——在野党领袖起立致意，美国特使微微颔首，而台下前排坐着的陆军将领们笔直如松，彻底断绝了干政的念头。",
        "退任仪式结束后，我坐进一辆普通的国产现代轿车，缓缓驶离居住了十八年的青瓦台。途经汉江大桥时，我摇下车窗望向宽阔的江面：二十年前那个凌晨，我正是冒着枪声跨过这座桥夺取了政权；二十年后，江岸已是高楼林立、车水马龙，汉城再也不是当年那个靠美援救济粮度日的破败之都。",
        "退休后的岁月里，我回到善山与大邱乡间种松读书，女儿常陪在身旁。报刊上依然每天都有人猛烈抨击我当年发动政变与建立维新体制的过错，但也有越来越多的青年学者承认：历史上有无数靠刺刀上台的强人，绝大多数都死于拒绝放手的偏执，唯有在悬崖边亲手拆解自己缔造的铁幕、让工业巨人平稳过渡到宪政轨道，才算没有辜负这片生养我的苦难土地。"
      ],
      "prerequisites": {
        "allFlags": [
          "route_1979_soft_landing"
        ]
      },
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_1979_soft_landing",
        "endingTitle": "汉江软着陆：亲手拆解铁幕的奠基人",
        "isHistorical": false,
        "summary": "你逃过了宫井洞的宿命，以最高统帅威望压服军内强硬派，在1981年亲手将完成了重工业起飞的大韩民国和平移交给民选文官政府，成就东亚罕见的威权和平转型。"
      }
    },
    {
      "eventId": "pch_end_alt_hanahoe_palace_coup",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1979,
        "month": 12,
        "day": 12,
        "display": "1979年12月12日 深夜"
      },
      "title": "架空结局 E1-失算：被子弟兵“保护”的太上皇",
      "historicalStatus": "ending",
      "narration": [
        "12月12日午夜，青瓦台外围传来了熟悉的装甲车履带声。我拉开窗帘，看着车灯划破冬夜——这一次，率领空输旅与第九师团封锁景福宫的不是叛乱的在野党，而是我亲手从大尉提拔上来、在1973年亲手保下性命的全斗焕少将和他的“一心会”子弟兵。",
        "天亮前，全斗焕笔挺地走进我的客厅，行了一个标准得无可挑剔的军礼，声音诚恳而冰冷：“阁下，您被金载圭与亲北在野党蒙蔽了。为了保卫您亲手缔造的维新大业与国家安保，军方已连夜接管中央情报部与戒严司令部。请阁下放心在青瓦台静养，一切善后由我们这些忠心耿耿的晚辈为您分忧。”",
        "我死死盯着他肩上的将星，忽然发出一声苦涩而苍凉的笑。十八年前，我们也是这样恭敬地“请”尹潽善总统留在青瓦台静养的。原来当你用军刀替一个国家开辟道路时，这把军刀就再也不会听从任何一纸宪法，甚至不会永远听从它最初的主人。",
        "几个月后，我以“健康原因”正式签署了退位文书，被体面地软禁在清净的山间别墅里。收音机里正传来新军部强硬镇压全国各地抗议的戒严广播——我活过了1979年10月26日，却眼睁睁看着自己一生最不愿见到的宿命，在自己亲手培养的继承者手中彻底重演。"
      ],
      "prerequisites": {
        "allFlags": [
          "route_1979_soft_landing",
          "hanahoe_protected"
        ]
      },
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_1979_hanahoe_coup",
        "endingTitle": "养虎成患：清君侧的黄金牢笼",
        "isHistorical": false,
        "summary": "试图在1979年底推行政治软着陆时，你早年庇护并重用的全斗焕与“一心会”发动预防性军变架空了你的权力。你在沉默的软禁中见证了自己亲手开启的军人政治法则反噬自身。"
      }
    },
    {
      "eventId": "pch_alt_1979_ironfist",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1980,
        "month": 5,
        "day": 20,
        "display": "1979年11月—1980年5月"
      },
      "title": "架空 E2：坦克碾过釜马与四面楚歌的1980之春",
      "historicalStatus": "alternate",
      "narration": [
        "1979年10月25日深夜，先发制人的抓捕行动成功解除金载圭职务并清洗了中央情报部温和派，我躲过了死神的伏击。紧接着，按照车智澈与军中强硬派的方案，装甲师团与空输旅开进釜山与马山，用催泪弹、刺刀与实弹强行扑灭了街头的火焰，数百名市民与学生倒在血泊里。",
        "表面上的死寂只维持了一个冬天。1980年春天，血腥镇压釜马的真相彻底激怒了整个大韩民国与国际社会：先是美国卡特政府宣布全面冻结美韩进出口银行信贷、无限期推迟贸易配额并启动撤军程序；紧接着国际油价高企叠加外资抽逃，本就负债累累的重化学工业财阀接连出现资金链断裂预警。",
        "五月，大邱、光州、仁川与汉城爆发了前所未有的全国总罢工与百万市民大抗争——这一次，走上街头的不仅是学生与劳工，连银行职员、中小企业主和普通主妇都站在了路障后面。电话那头，几名一线野战军师团长第一次公然拖延执行向市民开火的戒严令，连车智澈的声音都开始发颤。",
        "青瓦台外围回荡着震天的口号声。没有了外资、没有了盟友、连曾为你欢呼的岭南父老都已彻底背过身去，这个靠铁腕撑起来的体制已经走到了物理极限。"
      ],
      "prerequisites": {
        "allFlags": [
          "route_1979_iron_fist"
        ]
      },
      "effects": {
        "national": {
          "economy": -14,
          "finance": -16,
          "stability": -20,
          "support": -20,
          "diplomacy": -18
        }
      },
      "choices": [
        {
          "choiceId": "resign_to_prevent_civil_war",
          "label": "拒绝签署对汉城市民全面开火的命令：承认大势已去，签署下野声明避免国家陷入全面内战。",
          "historicalTag": "最后刹住屠杀：被迫下野",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": 6,
              "stability": -4
            }
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_alt_regime_collapse",
          "conditionalNext": []
        },
        {
          "choiceId": "order_final_siege_abandoned_by_army",
          "label": "孤注一掷命令首都警备部队全面武装清场——却等到一线将领集体抗命、宣布拥护临时国民内阁的电报。",
          "historicalTag": "众叛亲离的体制崩盘",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -15,
              "ruleOfLaw": -10,
              "support": -15
            }
          },
          "delayedEffects": [],
          "nextEvent": "pch_end_alt_regime_collapse",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_end_alt_regime_collapse"
    },
    {
      "eventId": "pch_end_alt_regime_collapse",
      "presidentId": "park-chung-hee",
      "chapterId": "ch7_crisis_1979",
      "date": {
        "year": 1980,
        "month": 6,
        "day": 1,
        "display": "1980年夏"
      },
      "title": "架空结局 E2：铁幕倾覆——重演的“四·一九”",
      "historicalStatus": "ending",
      "narration": [
        "1980年夏，维新体制在百万人的街头呐喊与外债违约的警报声中轰然倒塌。我躲过了1979年10月26日那一颗手枪子弹，却没能躲过历史更加冷酷的清算。",
        "在军方温和将领与美方特使的斡旋下，流血扩大被强行止住，临时过渡政府接管了汉城。当年曾痛斥李承晚死抓权位不放、以“拯救国家”之名跨过汉江大桥的那个年轻少将，最终却以几乎一模一样的方式，在民众的愤怒与盟友的抛弃中仓皇黯然谢幕，等待着漫长的司法追责或孤寂的海外流亡。",
        "由于1980年春季剧烈的金融震荡与停工潮，韩国重化学工业被迫经历了长达数年的惨痛重组才重回正轨；而那段本应充满荣耀与争议的十八年工业化史诗，最终因为末年不肯放手的铁腕镇压，被抹上了最沉重、最难以洗刷的阴影。"
      ],
      "prerequisites": {
        "allFlags": [
          "route_1979_iron_fist"
        ]
      },
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_1980_regime_collapse",
        "endingTitle": "铁幕崩塌：躲过枪声却输给时代",
        "isHistorical": false,
        "summary": "先发清洗金载圭与血腥镇压釜马虽让你活过了1979年10月26日，却在1980年春引爆全国总抗争、美援冻结与军内分裂，十八年体制在众叛亲离中彻底崩盘。"
      }
    }
  ],
  "achievements": [
    {
      "achievementId": "ach_circumspect_route",
      "title": "循规蹈矩",
      "subtitle": "沿主干历史路线走到1979年宫井洞结局。",
      "route": "main_historical",
      "unlockEndingId": "end_historical_1979_true",
      "rarity": "standard"
    }
  ]
};
