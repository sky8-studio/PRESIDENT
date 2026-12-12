window.PresidentStory1971_1978 = {
  "schemaVersion": "1.0.0",
  "presidentId": "park-chung-hee",
  "chapters": [
    {
      "chapterId": "ch5_election_1971",
      "title": "第五阶段（终）：1971生死选战",
      "period": "1971",
      "nationalStatsMode": "active"
    },
    {
      "chapterId": "ch6_yushin",
      "title": "第六阶段：十月维新、重化豪赌与孤寂青瓦台",
      "period": "1972-1978",
      "nationalStatsMode": "active"
    }
  ],
  "npcs": [
    {
      "npcId": "kim-dae-jung",
      "name": "金大中",
      "role": "新民党总统候选人、民主化运动核心领袖",
      "politicalStance": "reformist_opposition",
      "trust": 15,
      "affinity": 10
    },
    {
      "npcId": "o-won-chul",
      "name": "吴源哲",
      "role": "青瓦台经济第二首席秘书官、重化学工业化总工程师",
      "politicalStance": "technocrat",
      "trust": 75,
      "affinity": 70
    },
    {
      "npcId": "kim-jae-gyu",
      "name": "金载圭",
      "role": "陆士二期同窗兼善山同乡、建设部长官、后任中央情报部长",
      "politicalStance": "security_moderate_late",
      "trust": 75,
      "affinity": 72
    },
    {
      "npcId": "cha-ji-cheol",
      "name": "车智澈",
      "role": "5·16空输大尉出身、国会议员、后任总统警卫室长",
      "politicalStance": "hardline_praetorian",
      "trust": 70,
      "affinity": 65
    },
    {
      "npcId": "kim-young-sam",
      "name": "金泳三",
      "role": "新民党少壮派领袖、后任新民党总裁",
      "politicalStance": "parliamentary_opposition",
      "trust": 20,
      "affinity": 15
    }
  ],
  "events": [
    {
      "eventId": "pch_ch5_07_election_1971",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_election_1971",
      "date": {
        "year": 1971,
        "month": 4,
        "day": 27,
        "display": "1971年4月—1971年5月"
      },
      "title": "奖忠坛公园的人海：迎战金大中",
      "historicalStatus": "historical",
      "narration": [
        "1971年春天，强行通过三选改宪后迎来的第七届总统大选，变成了我执政十年来最凶险的一场恶战。新民党推出的对手不再是老迈保守的尹潽善，而是年仅四十六岁、口才极具煽动力的湖南籍政治新星——金大中。",
        "他站在奖忠坛公园近百万听众面前，高喊着“废除乡土预备军”、“大众经济论”、“美日中苏四大国保障半岛和平”，更直指我的要害：“如果这一次再选朴正熙，他就会建立终身总统的总统制，以后再也不会有选举了！”台下雷鸣般的欢呼声通过情报部的监听录音传到青瓦台，令我手心的汗渍浸湿了讲稿。",
        "为了安抚动摇的选民，我在奖忠坛的雨中举起双手，对着话筒说出了一句重逾千钧的誓言：“这是我最后一次请求各位投票给我。”然而，在野党的攻势与城市选民对三选改宪的愤怒依然如潮水般涌来；执政党内，有人暗中鼓动利用岭南与湖南的地域对立情绪、动用行政机器和情报资金死保选票。",
        "四月的选票箱即将开启。无论胜负，这场大选都将决定第三共和国是走向政党轮替，还是滑向更深的权力漩涡。"
      ],
      "prerequisites": {
        "allFlags": [
          "three_term_passed"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "promise_final_term_and_mobilize",
          "label": "公开立誓“这是最后一次请求选票”，同时全力动员执政党组织网与岭南基建政绩死守基本盘。",
          "historicalTag": "历史选择：苦战险胜但埋下地域与失信隐雷",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 4,
              "support": -4,
              "fairness": -5,
              "ruleOfLaw": -6
            },
            "personal": {
              "politicalSkill": 5,
              "socialInfluence": -3
            },
            "relationships": {
              "kim-dae-jung": {
                "trust": -15,
                "affinity": -20
              },
              "lee-hu-rak": {
                "trust": 10,
                "affinity": 8
              }
            },
            "flagsSet": [
              "won_1971_election",
              "promised_final_term_1971",
              "regionalism_scar"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch6_01_july4_and_october_yushin",
          "conditionalNext": [
            {
              "when": {
                "maxNational": {
                  "support": 20,
                  "economy": 28
                }
              },
              "nextEvent": "pch_end_1971_kdj_victory"
            }
          ]
        },
        {
          "choiceId": "clean_policy_debate_against_kdj",
          "label": "严禁党部煽动地域歧视或搞暗箱舞弊，全凭过去八年高速增长、新村运动与安保实绩与金大中正面交锋。",
          "historicalTag": "堂堂正正选战（若支持度不足极易败北）",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": 8,
              "support": 4,
              "diplomacy": 6
            },
            "personal": {
              "socialInfluence": 6,
              "negotiation": 4
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 10,
                "affinity": 10
              },
              "kim-dae-jung": {
                "trust": 5,
                "affinity": 0
              }
            },
            "flagsSet": [
              "won_1971_election",
              "clean_1971_campaign"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch6_01_july4_and_october_yushin",
          "conditionalNext": [
            {
              "when": {
                "maxNational": {
                  "support": 38
                }
              },
              "nextEvent": "pch_end_1971_kdj_victory"
            }
          ]
        },
        {
          "choiceId": "all_out_kcia_and_money_election",
          "label": "授权李厚洛全面动用财阀巨额政治献金、行政黑箱与情报干扰，不惜一切代价彻底压垮金大中声势。",
          "historicalTag": "重金官权碾压（严重透支财政与法治）",
          "prerequisites": {},
          "effects": {
            "national": {
              "finance": -8,
              "ruleOfLaw": -14,
              "support": -8,
              "diplomacy": -8,
              "stability": 5
            },
            "personal": {
              "politicalSkill": 3,
              "socialInfluence": -8
            },
            "relationships": {
              "lee-hu-rak": {
                "trust": 15,
                "affinity": 12
              },
              "kim-dae-jung": {
                "trust": -25,
                "affinity": -30
              },
              "us-envoy": {
                "trust": -10,
                "affinity": -10
              }
            },
            "flagsSet": [
              "won_1971_election",
              "tainted_1971_election"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch6_01_july4_and_october_yushin",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_01_july4_and_october_yushin"
    },
    {
      "eventId": "pch_end_1971_kdj_victory",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_election_1971",
      "date": {
        "year": 1971,
        "month": 4,
        "day": 29,
        "display": "1971年4月29日"
      },
      "title": "奖忠坛的逆转：提早二十六年的政权交替",
      "historicalStatus": "ending",
      "narration": [
        "计票大厅的灯火通明了一整夜，当汉城、釜山与湖南的选票最终汇入总表时，金大中以微弱优势赢下了第七届总统大选。青瓦台秘书室里一片死寂，李厚洛脸色发青，军方个别强硬派将领甚至连夜致电试探是否宣布非常戒严、以“防备亲北混乱”为名推翻选举结果。",
        "我独自站在青瓦台二楼窗前，看着清晨薄雾中的北岳山。十年前我跨过汉江大桥时曾向国民发誓要终结贫困；十年过去，京釜高速公路已经通车，浦项的熔炉正准备点火，而国民也已经用选票做出了自己的裁决——他们不再满足于只有面包的威权家长。",
        "清晨七点，我亲自致电陆军参谋总长下令全军严守政治中立，随后签署了祝贺当选人金大中的公函。七月一日交接典礼后，我与陆英修平静地搬离青瓦台。",
        "韩国提前二十六年迎来了自由派在野党执政。历史不再有十月维新，不再有宫井洞的枪声，也没有了重化学工业的铁腕豪赌；在更温和、却也更艰难的议会博弈中，这片半岛将带着我留下的基础设施骨架，驶向截然不同的七十年代。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_1971_kdj_victory",
        "endingTitle": "1971政权轮替：未曾降临的维新",
        "isHistorical": false,
        "summary": "在1971年总统大选中败给金大中后，你压住了军内异动并完成和平交权。大韩民国避开了十月维新与长达十六年的威权对抗，提早进入宪政政党轮替时代。"
      }
    },
    {
      "eventId": "pch_ch6_01_july4_and_october_yushin",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1972,
        "month": 10,
        "day": 17,
        "display": "1972年5月—1972年10月17日"
      },
      "title": "七·四南北声明与十月维新：冻结共和国的宪法",
      "historicalStatus": "divergence_point",
      "narration": [
        "1972年，冷战的天空仿佛一夜之间塌了下来。二月，尼克松总统越过太平洋飞抵北京握手言和，随后东京迅速与北京建交，驻韩美军第七师团的两万名官兵真的撤走了。我们这些前线小盟友，在大国交易的棋盘上随时可能变成被抛弃的筹码。",
        "为了应对剧变，五月我密派中央情报部长李厚洛冒着服毒自尽的觉悟潜入平壤面见金日成，并于7月4日震惊全球地共同发表了主张“自主、和平、民族大团结”的《七·四南北共同声明》。然而秘密接触的真相只有我最清楚：北方早已建成庞大的重工业与军工体系，而我们的国会却在5月选举后被在野党卡死了修宪权，劳资抗议与学生游行接连不断。",
        "青瓦台密室的灯光亮到凌晨。金基春等法学幕僚与李厚洛呈上了一份令空气瞬间冻结的方案——代号“丰年事业”的《维新宪法》草案：解散国会、暂停现行宪法、取消总统直选改为由“统一主体国民会议”间接选举且取消连任限制、由总统直接委任三分之一国会议员、并赋予总统随时颁布超越法律的“紧急措施”之权。",
        "我凝视着这份彻底粉碎自由民主制衡的文件。签署它，我就成了自己当年立誓绝不成为的终身独裁者，却能把全国的钢铁、造船、军工与外汇拧成一根无坚不摧的钢鞭，在美军撤离前拼死抢出十年的国家生存空间；撕毁它，我便要在处处掣肘的国会与日益逼近的1975年卸任期限里，独自面对汹涌的冷战惊涛。"
      ],
      "prerequisites": {
        "allFlags": [
          "won_1971_election"
        ]
      },
      "effects": {
        "national": {
          "diplomacy": -5,
          "stability": -4
        }
      },
      "choices": [
        {
          "choiceId": "declare_october_yushin",
          "label": "签署《十·一七特别宣言》！宣布全国非常戒严、解散国会、颁布《维新宪法》，以绝对集权换取国家工业化与安保总动员！",
          "historicalTag": "历史选择：建立维新体制",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 12,
              "economy": 4,
              "ruleOfLaw": -26,
              "support": -14,
              "diplomacy": -10
            },
            "personal": {
              "leadership": 6,
              "politicalSkill": 6,
              "socialInfluence": -8
            },
            "relationships": {
              "lee-hu-rak": {
                "trust": 15,
                "affinity": 12
              },
              "o-won-chul": {
                "trust": 12,
                "affinity": 10
              },
              "kim-dae-jung": {
                "trust": -30,
                "affinity": -35
              },
              "kim-young-sam": {
                "trust": -25,
                "affinity": -30
              },
              "us-envoy": {
                "trust": -16,
                "affinity": -15
              }
            },
            "flagsSet": [
              "yushin_regime_established",
              "democracy_suspended"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "维新体制彻底排除了国会阻挠，使重化学工业计划得以雷厉风行，但也让宗教界、学生、知识分子与美国国会对青瓦台展开持久抗争。",
              "effects": {
                "national": {
                  "economy": 5,
                  "ruleOfLaw": -5,
                  "support": -5
                }
              }
            }
          ],
          "nextEvent": "pch_ch6_02_yun_pilyong_hanahoe",
          "conditionalNext": []
        },
        {
          "choiceId": "reject_yushin_constitutional_coalition",
          "label": "将“丰年事业”草案锁进碎纸机！拒绝摧毁第三共和国宪政，邀请新民党召开朝野安保圆桌会，在保留国会与直选前提下寻求国策共识。",
          "historicalTag": "架空历史分流：无维新的第三共和国深化线",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": 16,
              "diplomacy": 12,
              "support": 10,
              "stability": -5
            },
            "personal": {
              "negotiation": 8,
              "socialInfluence": 10
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 16,
                "affinity": 18
              },
              "kim-young-sam": {
                "trust": 12,
                "affinity": 10
              },
              "kim-dae-jung": {
                "trust": 10,
                "affinity": 8
              },
              "lee-hu-rak": {
                "trust": -18,
                "affinity": -15
              },
              "us-envoy": {
                "trust": 16,
                "affinity": 15
              }
            },
            "flagsSet": [
              "yushin_rejected",
              "route_no_yushin_republic"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_noyushin_01_hci_bill_battle",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_02_yun_pilyong_hanahoe"
    },
    {
      "eventId": "pch_ch6_02_yun_pilyong_hanahoe",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1973,
        "month": 4,
        "day": 10,
        "display": "1973年3月—1973年4月"
      },
      "title": "尹必镛事件与“一心会”密册：全斗焕的命运关口",
      "historicalStatus": "historical",
      "narration": [
        "维新体制建立不到半年，一场风暴就在军队核心悄然引爆。素来深得我信任的首都警备司令官尹必镛少将，竟在酒席上对李厚洛大放厥词：“阁下已经老了，以后该由李部长接班！”震怒之下，我严令陆军保安司令官姜昌成彻底清查尹必镛及其亲信网。",
        "谁也没有料到，姜昌成顺藤摸瓜，竟向我的办公桌呈上了一份触目惊心的绝密名册——军队内部早已潜伏着一个等级森严的秘密私人结社，名叫“一心会”（하나회）！",
        "名册上的核心名字让我眉头紧锁：全斗焕准将、卢泰愚大领、郑镐溶……清一色是当年在5·16游行中替我摇旗呐喊的正规陆士十一期以降的庆尚道少壮军官。他们秘密宣誓效忠、私下收受政治献金、互相安插进首警司、特战司与保安司等咽喉要害，俨然已是军中之军！",
        "姜昌成慷慨陈词：“阁下，军队里若容许私组织坐大，将来必成大患，请准我一网打尽！”可话音未落，警卫室长朴钟圭便私下替全斗焕等人苦苦求情：“阁下，全斗焕他们对您忠心耿耿，一心会不过是岭南子弟兵抱团护驾，维新初立，您正需要这样一批绝对听话的禁卫少壮派啊！”",
        "我摩挲着那份写着全斗焕名字的红色卷宗。养虎防狼，还是今日挥刀断腕？"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "spare_hanahoe_and_protect_chun",
          "label": "只严办狂妄的尹必镛，叫停对“一心会”的深挖并将姜昌成调离保安司——留着全斗焕这批死忠子弟兵护卫维新！",
          "historicalTag": "历史选择：庇护全斗焕与一心会（埋下1979巨患）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 6,
              "ruleOfLaw": -6
            },
            "personal": {
              "politicalSkill": 4,
              "leadership": 2
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": 25,
                "affinity": 25
              },
              "kim-jae-gyu": {
                "trust": -4,
                "affinity": -2
              }
            },
            "flagsSet": [
              "hanahoe_protected",
              "chun_indebted_to_park"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 4,
              "description": "逃过一劫的全斗焕与“一心会”核心迅速占据特战司、青瓦台警卫室次长与国军保安司要职，形成尾大不掉的新军部暗流。",
              "effects": {
                "flagsSet": [
                  "hanahoe_entrenched_in_command"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch6_03_hci_and_oil_shock",
          "conditionalNext": []
        },
        {
          "choiceId": "dismantle_hanahoe_purge_chun",
          "label": "支持姜昌成一查到底！严令彻底解散“一心会”，剥夺全斗焕、卢泰愚等核心的野战与警卫实权，恢复国军正规军纪！",
          "historicalTag": "制度化整军：提前斩断新军部干政链条",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -6,
              "ruleOfLaw": 10,
              "support": 3
            },
            "personal": {
              "leadership": 5,
              "interpersonal": -5
            },
            "relationships": {
              "chun-doo-hwan": {
                "trust": -50,
                "affinity": -55
              },
              "baek-seon-yeop": {
                "trust": 10,
                "affinity": 10
              },
              "kim-jae-gyu": {
                "trust": 8,
                "affinity": 6
              }
            },
            "flagsSet": [
              "hanahoe_dismantled",
              "army_depoliticized"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 4,
              "description": "正规陆军人事秩序重获清朗，虽令部分岭南少壮派失落，但彻底消除了军内秘密派系将来发动兵变的组织基础。",
              "effects": {
                "national": {
                  "ruleOfLaw": 6,
                  "stability": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch6_03_hci_and_oil_shock",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_03_hci_and_oil_shock"
    },
    {
      "eventId": "pch_ch6_03_hci_and_oil_shock",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1973,
        "month": 11,
        "day": 15,
        "display": "1973年1月—1974年2月"
      },
      "title": "重化学工业宣言与第一次石油危机：在破产边缘孤注一掷",
      "historicalStatus": "historical",
      "narration": [
        "1973年1月，我在新年记者会上宣布了一项令国内外经济学界目瞪口呆的国运豪赌——《重化学工业化宣言》：由青瓦台经济第二首席吴源哲直接操盘，跳过常规发展阶段，在浦项、昌原、蔚山、丽川、龟尾与玉浦同时兴建钢铁、造船、石化、机械、电子与有色金属六大战略基地！这既是出口百亿美元的经济跃升，更是能够随时转产坦克、大炮与舰艇的自主国防脊梁。",
        "然而造化弄人。就在推土机刚刚开进蔚山造船厂与昌原机械园区的1973年10月，第四次中东战争爆发，阿拉伯产油国宣布石油禁运，国际油价一夜之间暴涨四倍！不产一滴石油的韩国瞬间被推到国家破产的悬崖边：外汇储备眼看只够支撑不到二十天进口，物价暴涨，日本和西方银行纷纷收紧贷款，连世界银行都发出严厉警告，劝我们立刻停掉这些疯狂的重工业工程！",
        "青瓦台深夜紧急会议上，财务官僚双手发抖地汇报外债违约倒计时；而吴源哲与现代集团郑周永却死死盯着中东地图——产油国暴富之后正疯狂兴建港口和高速公路，如果韩国逆周期举债硬挺重工业，并把成千上万韩国建筑工人送进五十度高温的中东沙漠抢赚石油美元，也许就能绝处逢生！",
        "停下来收缩保财政，还是在世界经济寒冬里踩死油门冲向重工业强国？"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "finance": -12,
          "economy": -4,
          "support": -5
        }
      },
      "choices": [
        {
          "choiceId": "all_in_hci_and_middle_east_rush",
          "label": "绝不后退半步！借尽外债设立国民投资基金死保六大重化基地，同时派建筑大军挺进中东沙漠抢赚石油美元！",
          "historicalTag": "历史豪赌：逆周期冲出重化强国（高通胀代价）",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 14,
              "finance": -10,
              "fairness": -8,
              "support": -4
            },
            "personal": {
              "leadership": 7,
              "negotiation": 4
            },
            "relationships": {
              "o-won-chul": {
                "trust": 20,
                "affinity": 18
              },
              "lee-byung-chul": {
                "trust": 15,
                "affinity": 12
              }
            },
            "flagsSet": [
              "hci_all_in_gamble",
              "middle_east_petrodollar_boom",
              "hci_overheated_debt"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "现代造船厂下水巨轮、浦项钢铁与龟尾电子傲视亚洲，中东汇回巨额美元；但重化过度投资与货币超发也点燃了1978—1979年的恶性通胀危机。",
              "effects": {
                "national": {
                  "economy": 15,
                  "finance": 6,
                  "fairness": -6,
                  "support": -5
                },
                "flagsSet": [
                  "inflation_crisis_1979_primed"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch6_04_kdj_kidnapping_decrees",
          "conditionalNext": []
        },
        {
          "choiceId": "selective_hci_fiscal_discipline",
          "label": "暂缓石化与全面汽车扩张，集中有限外汇只保浦项钢铁与国防机械两项核心，严守通胀红线与中小企业喘息空间。",
          "historicalTag": "审慎收缩保财政路线",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 5,
              "finance": 6,
              "fairness": 5,
              "support": 4
            },
            "personal": {
              "politicalSkill": 3
            },
            "relationships": {
              "o-won-chul": {
                "trust": -10,
                "affinity": -8
              },
              "kim-hak-ryul": {
                "trust": 8,
                "affinity": 6
              }
            },
            "flagsSet": [
              "hci_prudent_scale"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "国家外债与物价得到妥善控制，1979年经济阵痛大幅减轻；但造船与电子产业错失七十年代黄金窗口期，增速明显放缓。",
              "effects": {
                "national": {
                  "economy": 4,
                  "finance": 6,
                  "stability": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch6_04_kdj_kidnapping_decrees",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_04_kdj_kidnapping_decrees"
    },
    {
      "eventId": "pch_ch6_04_kdj_kidnapping_decrees",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1975,
        "month": 5,
        "day": 13,
        "display": "1973年8月—1975年5月"
      },
      "title": "东京格兰帕里斯酒店与紧急措施第九号",
      "historicalStatus": "historical",
      "narration": [
        "绝对的权力并没有带来安宁，反倒让每一声反对的呐喊都显得格外刺耳。1973年8月，流亡海外猛烈抨击维新体制的金大中，竟然在东京一家酒店被中央情报部特工秘密绑架上船！若不是美国中情局与美军直升机在公海紧急拦截干预，险些酿成彻底摧毁美日韩关系的国际惨案。我虽震怒撤换了李厚洛、勉强向东京低头了结风波，但国际舆论对韩国人权的谴责已如山洪决堤。",
        "国内的反抗同样愈演愈烈。张俊河与知识分子发起了“改宪百万人签名运动”，明洞天主教堂的钟声下聚集着越来越多的大学生、神父与被解雇的女工。1975年4月，南越首都西贡在北越坦克下沦陷的电视画面传回汉城，更让整个青瓦台陷入了草木皆兵的安保恐慌——我深信，只要内部有一丝混乱，北方就会趁虚而入。",
        "办公桌上已经放好了《总统紧急措施第九号》的草案：严禁一切否定、反对、诽谤乃至议论修改《维新宪法》的言论与集会，违者无需法院逮捕令即可直接拘捕并判处一年以上重刑；与此同时，公安机关呈上了涉嫌“民青学联背后操纵”的人革党再建委案死刑核准卷宗。",
        "法务幕僚沉默地站在桌前，等待着我决定：究竟要把维新体制的铁闸彻底落死，还是在国家安全与基本法治之间留出一线透气缝隙？"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "diplomacy": -8,
          "ruleOfLaw": -6
        }
      },
      "choices": [
        {
          "choiceId": "issue_em9_and_iron_crackdown",
          "label": "西贡已陷，绝不容许后方动摇！颁布《紧急措施第九号》全面封禁改宪言论，以雷霆司法手段震慑一切地下异议！",
          "historicalTag": "历史选择：紧急措施九号与高压封控",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 9,
              "ruleOfLaw": -18,
              "diplomacy": -10,
              "support": -10
            },
            "personal": {
              "leadership": 3,
              "socialInfluence": -8
            },
            "relationships": {
              "kim-dae-jung": {
                "trust": -20,
                "affinity": -20
              },
              "kim-young-sam": {
                "trust": -18,
                "affinity": -20
              },
              "us-envoy": {
                "trust": -14,
                "affinity": -14
              }
            },
            "flagsSet": [
              "em9_promulgated",
              "yushin_hardline_decrees"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "紧急措施第九号令街头暂时归于死寂，却将大批原本温和的宗教界人士、学者与中产市民推向彻底反体制的绝望边缘，并激怒美国国会人权派。",
              "effects": {
                "national": {
                  "support": -6,
                  "diplomacy": -6
                },
                "flagsSet": [
                  "deep_civil_alienation"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch6_05_august15_tragedy",
          "conditionalNext": []
        },
        {
          "choiceId": "restrict_decrees_and_commute_prp",
          "label": "严惩越权绑架的KCIA派系，将紧急措施严格限定于武装渗透与间谍罪，退回人革党案重审、允许国会内和平讨论修宪。",
          "historicalTag": "限缩高压与留存法理底线",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": -4,
              "ruleOfLaw": 8,
              "diplomacy": 8,
              "support": 6
            },
            "personal": {
              "negotiation": 5,
              "socialInfluence": 5
            },
            "relationships": {
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              },
              "kim-jae-gyu": {
                "trust": 8,
                "affinity": 8
              },
              "kim-young-sam": {
                "trust": 6,
                "affinity": 5
              }
            },
            "flagsSet": [
              "yushin_softened_control"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch6_05_august15_tragedy",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_05_august15_tragedy"
    },
    {
      "eventId": "pch_ch6_05_august15_tragedy",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1974,
        "month": 8,
        "day": 15,
        "display": "1974年8月15日—8月下旬"
      },
      "title": "国立剧场的枪声：青瓦台失去了最后的“在野党”",
      "historicalStatus": "historical",
      "narration": [
        "1974年8月15日上午十时，汉城奖忠洞国立剧场灯火辉煌，我正在台上宣读第二十九届光复节致词。突然，观众席走道中冲出一名身穿深色西装的青年，掏出左轮手枪朝着讲台疯狂扣动扳机——那是受海外势力蛊惑潜入的旅日朝侨文世光！",
        "警卫扑上前的瞬间，我本能地伏身躲到防弹讲台后面，可另一颗飞偏的子弹却穿透空气，击中了坐在我身后第一排正端庄微笑的妻子陆英修的头部。",
        "舞台乱作一团，鲜血染红了她淡青色的韩服裙摆。救护人员抬走她后，剧场里死一般寂静。我站在满地狼藉的讲台前，捡起地上的眼镜戴好，强压住几乎要撕裂胸膛的颤抖，哑着声音把剩下的讲稿一字不落地读到了最后——那一刻，我既是丈夫，也是不能在刺客面前倒下的国家元首。傍晚，首尔大学医院传来了她抢救无效的噩耗。",
        "葬礼过后，巨大的空洞吞噬了整座青瓦台。长女朴槿惠不得不中断法国留学归国代行第一夫人职责。过去十三年里，只有陆英修敢在餐桌旁把百姓的抱怨、女工的泪水与在野党的声音如实告诉我，连我自己都称她为“青瓦台内的在野党”。如今她不在了，警卫室长朴钟圭引咎辞职——摆在我面前的继任者名单上，第一个名字便是5·16时曾冲在最前面、对我狂热崇拜却性格暴戾骄横的前空输军官：车智澈。"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "support": 6,
          "diplomacy": -4
        },
        "personal": {
          "interpersonal": -8
        }
      },
      "choices": [
        {
          "choiceId": "appoint_cha_ji_cheol_security_chief",
          "label": "任命对我绝对死忠的强硬派车智澈出任总统警卫室长，赋予其绝对警卫大权与随时进言之便，绝不再让刺客靠近青瓦台半步！",
          "historicalTag": "历史选择：启用车智澈（埋下宫井洞死局）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 5,
              "ruleOfLaw": -6
            },
            "personal": {
              "interpersonal": -5,
              "politicalSkill": -3
            },
            "relationships": {
              "cha-ji-cheol": {
                "trust": 25,
                "affinity": 22
              },
              "kim-jae-gyu": {
                "trust": -10,
                "affinity": -8
              },
              "kim-jong-pil": {
                "trust": -8,
                "affinity": -8
              }
            },
            "flagsSet": [
              "cha_ji_cheol_empowered",
              "blue_house_isolated"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "车智澈自诩“副总统”，肆意凌驾于内阁、总理与中央情报部之上，甚至当众羞辱金载圭，将青瓦台彻底变成与民情隔绝的孤岛。",
              "effects": {
                "national": {
                  "support": -5,
                  "stability": -4
                },
                "relationships": {
                  "kim-jae-gyu": {
                    "trust": -15,
                    "affinity": -15
                  }
                },
                "flagsSet": [
                  "cha_kim_mortal_feud"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch6_06_carter_and_10b_exports",
          "conditionalNext": []
        },
        {
          "choiceId": "appoint_restrained_professional_guard",
          "label": "铭记陆英修生前的温和劝谏，挑选严守军人本分、绝不涉政的职业警卫官接任，并嘱托同窗金载圭与秘书室保持民情渠道畅通。",
          "historicalTag": "克制用人：守住青瓦台内外部制衡",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 2,
              "ruleOfLaw": 4,
              "support": 3
            },
            "personal": {
              "politicalSkill": 4,
              "interpersonal": 3
            },
            "relationships": {
              "cha-ji-cheol": {
                "trust": -15,
                "affinity": -15
              },
              "kim-jae-gyu": {
                "trust": 12,
                "affinity": 12
              }
            },
            "flagsSet": [
              "cha_ji_cheol_checked",
              "channels_kept_open"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch6_06_carter_and_10b_exports",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch6_06_carter_and_10b_exports"
    },
    {
      "eventId": "pch_ch6_06_carter_and_10b_exports",
      "presidentId": "park-chung-hee",
      "chapterId": "ch6_yushin",
      "date": {
        "year": 1978,
        "month": 12,
        "day": 13,
        "display": "1977年—1978年12月"
      },
      "title": "百亿美元出口塔、卡特撤军风波与那百分之一的警钟",
      "historicalStatus": "historical",
      "narration": [
        "1977年底，韩国历史上第一次跨越了出口一百亿美元大关，“统一稻”普及让我们彻底终结了千百年来的春荒，人均国民收入突破一千美元。站在光化门广场的庆祝烟火下，没人再敢嘲笑韩国是“没有希望的扶不起之国”。",
        "但繁荣的幕布背后，裂缝正在发出清脆的断裂声。为了给庞大财政买单，1977年7月强行开征的附加价值税（VAT）叠加上中东热钱与重化举债，让物价和江南房价彻底失控，工薪阶层怨声载道。大洋彼岸，新入主白宫的美国总统吉米·卡特挥舞“人权外交”大棒，以“韩国游说门（朴东宣案）”和紧急措施为由，公开宣称要撤光所有驻韩美军地面部队——迫使我一面秘密加紧国产“白熊”地对地导弹与核能技术研发，一面忍受与盟友几近冰点的关系。",
        "真正的警钟敲响在1978年12月12日的第十届国会选举之夜。尽管凭借维新宪法赋予我的“维政会”委任议席，执政党依然稳握国会多数，但当真实民意投出的政党总得票率公布时，整个青瓦台鸦雀无声：在野党新民党在全国总得票率上，竟然历史性地反超民主共和党整整1.1%！汉城、釜山、大邱的市民用选票给出了最冰冷的回答。",
        "那晚，六十一岁的我独自对着选举地图抽完了一整包香烟。这是山崩之前最后的温和预警。"
      ],
      "prerequisites": {
        "allFlags": [
          "yushin_regime_established"
        ]
      },
      "effects": {
        "national": {
          "economy": 8,
          "support": -7,
          "diplomacy": -8
        }
      },
      "choices": [
        {
          "choiceId": "defy_carter_and_dismiss_vote_warning",
          "label": "拒绝向卡特的人权说教低头！加速秘密国防导弹研发，依靠维政会绝对议席无视这1.1%的票差，继续铁腕维稳！",
          "historicalTag": "历史选择：强硬抗美并忽视民意预警",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 3,
              "diplomacy": -8,
              "support": -7,
              "ruleOfLaw": -6
            },
            "personal": {
              "leadership": 3,
              "politicalSkill": -3
            },
            "relationships": {
              "cha-ji-cheol": {
                "trust": 10,
                "affinity": 10
              },
              "us-envoy": {
                "trust": -12,
                "affinity": -12
              },
              "kim-young-sam": {
                "trust": -10,
                "affinity": -10
              }
            },
            "flagsSet": [
              "ignored_1978_warning",
              "carter_clash_peak"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_01_stabilization_and_yh",
          "conditionalNext": []
        },
        {
          "choiceId": "heed_1978_warning_start_decompression",
          "label": "正视在野党得票反超的严峻信号！大赦释放部分政治犯缓和卡特撤军压力，责成金载圭与总理筹划渐进修宪解压方案。",
          "historicalTag": "及时听取警钟：为1979软着陆埋下生机",
          "prerequisites": {},
          "effects": {
            "national": {
              "diplomacy": 9,
              "support": 7,
              "ruleOfLaw": 8,
              "stability": -2
            },
            "personal": {
              "negotiation": 6,
              "politicalSkill": 5
            },
            "relationships": {
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              },
              "kim-jae-gyu": {
                "trust": 12,
                "affinity": 12
              },
              "cha-ji-cheol": {
                "trust": -12,
                "affinity": -10
              }
            },
            "flagsSet": [
              "heeded_1978_warning",
              "soft_landing_prepared"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch7_01_stabilization_and_yh",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch7_01_stabilization_and_yh"
    }
  ]
};
