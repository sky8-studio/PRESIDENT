window.PresidentStoryContinuation = {
  "schemaVersion": "1.0.0",
  "presidentId": "park-chung-hee",
  "chapters": [
    {
      "chapterId": "ch4_coup_transition",
      "title": "第四阶段（下）：财阀交易、军政危机与民政大选",
      "period": "1961.07-1963.12",
      "nationalStatsMode": "active"
    },
    {
      "chapterId": "ch5_industrialization",
      "title": "第五阶段：汉江起飞、血汗外汇与三选改宪",
      "period": "1964-1971",
      "nationalStatsMode": "active"
    }
  ],
  "npcs": [
    {
      "npcId": "lee-byung-chul",
      "name": "李秉喆",
      "role": "三星社长、大企业界领袖代表",
      "politicalStance": "chaebol_capital",
      "trust": 30,
      "affinity": 20
    },
    {
      "npcId": "kim-hak-ryul",
      "name": "金鹤烈",
      "role": "经济企划院核心技术官僚、副总理兼企划院长官",
      "politicalStance": "technocrat",
      "trust": 65,
      "affinity": 60
    },
    {
      "npcId": "lee-hu-rak",
      "name": "李厚洛",
      "role": "最高会议公报室长、青瓦台秘书室长",
      "politicalStance": "loyalist_operator",
      "trust": 60,
      "affinity": 55
    }
  ],
  "events": [
    {
      "eventId": "pch_ch4_06_chaebol_bargain",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_transition",
      "date": {
        "year": 1961,
        "month": 7,
        "day": 15,
        "display": "1961年7月"
      },
      "title": "“不正蓄财者”：监狱还是工厂？",
      "historicalStatus": "historical",
      "narration": [
        "接任最高会议议长后，摆在案头的第一道经济考题便极具火药味。少壮派委员起草的《不正蓄财处理严惩案》杀气腾腾，主张彻底没收李承晚时代靠特惠外汇与政商勾结发家的十余名大富商全部家产，甚至判处重刑以平民愤；而紧挨着它的另一份文件，则是经济企划幕僚呈上的国库实况报表。",
        "报表上的数字冰冷刺眼：国家外汇储备捉襟见肘，粮食连年歉收，全国连一座像样的综合化肥厂和炼油厂都建不起来，美国援助又随时可能因政变而缩水。把大商人游街示众确实能换来街头欢呼，可掌声变不出水泥、钢材与外汇。",
        "下午，刚刚从东京归国接受调查的三星社长李秉喆走进会客室。这位在商界沉浮半生的企业家没有慌乱辩白，只是平静地看着我：把企业家都关进牢房很容易，可关进去之后，谁来替国家筹措外资、兴建工厂、安排几十万失业青年的饭碗？",
        "门外的革命军官们正瞪着眼睛等我杀鸡儆猴；而我心里同样明白，一旦今天与资本握手交易，这头名为财阀的巨兽总有一天会反过来试探国家权力的边界。"
      ],
      "prerequisites": {
        "allFlags": [
          "scnr_chairman_consolidated"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "state_guided_chaebol_pact",
          "label": "释放企业主，将商业银行收归国有卡死信贷命脉，勒令财阀按国家规划建设蔚山基干工厂以股权抵罚。",
          "historicalTag": "历史选择：政府主导的政商发展联盟",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 7,
              "finance": 4,
              "support": -4,
              "fairness": -6,
              "ruleOfLaw": -3
            },
            "personal": {
              "negotiation": 5,
              "politicalSkill": 4
            },
            "relationships": {
              "lee-byung-chul": {
                "trust": 20,
                "affinity": 18
              },
              "kim-hak-ryul": {
                "trust": 10,
                "affinity": 8
              }
            },
            "flagsSet": [
              "chaebol_alliance_formed",
              "state_controlled_banking"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 4,
              "description": "蔚山工业区与首批化肥、轻工出口基地迅速落地，但信贷资源向少数大财阀倾斜的结构性不公开始累积。",
              "effects": {
                "national": {
                  "economy": 7,
                  "fairness": -5
                },
                "flagsSet": [
                  "chaebol_concentration_growing"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch4_07_currency_and_kennedy",
          "conditionalNext": []
        },
        {
          "choiceId": "confiscate_and_soe_route",
          "label": "拒绝与旧财阀妥协！依法重判并没收非法巨产，全部转作国营工业公社资本由国家直接建厂。",
          "historicalTag": "激进清廉与国营路线",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": -4,
              "finance": 7,
              "support": 9,
              "fairness": 8,
              "diplomacy": -6
            },
            "personal": {
              "leadership": 5,
              "negotiation": -3
            },
            "relationships": {
              "lee-byung-chul": {
                "trust": -40,
                "affinity": -45
              },
              "us-envoy": {
                "trust": -8,
                "affinity": -6
              }
            },
            "flagsSet": [
              "chaebol_purged",
              "soe_led_industrialization"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 4,
              "description": "民间资本观望外逃且美方警惕“国有化倾向”，工业起步效率低迷，但贫富悬殊得到一定抑制。",
              "effects": {
                "national": {
                  "economy": -3,
                  "finance": -4,
                  "fairness": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch4_07_currency_and_kennedy",
          "conditionalNext": []
        },
        {
          "choiceId": "sme_and_market_compromise",
          "label": "依法追缴现金罚没款设立农业与中小企业信贷基金，既不给财阀特惠垄断，也不全面收归国营。",
          "historicalTag": "均衡市场与中小实业路线",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 2,
              "finance": 4,
              "fairness": 6,
              "ruleOfLaw": 5
            },
            "personal": {
              "politicalSkill": 3
            },
            "relationships": {
              "lee-byung-chul": {
                "trust": -12,
                "affinity": -10
              },
              "us-envoy": {
                "trust": 6,
                "affinity": 5
              }
            },
            "flagsSet": [
              "balanced_sme_strategy"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 4,
              "description": "地方中小企业稳步发育，社会结构更健康，但在重化大工程上缺乏能够冲锋陷阵的超级企业体量。",
              "effects": {
                "national": {
                  "economy": 3,
                  "fairness": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch4_07_currency_and_kennedy",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_07_currency_and_kennedy"
    },
    {
      "eventId": "pch_ch4_07_currency_and_kennedy",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_transition",
      "date": {
        "year": 1963,
        "month": 3,
        "day": 16,
        "display": "1961年11月—1963年3月"
      },
      "title": "货币改革惨败、证券风波与肯尼迪的粮食绞索",
      "historicalStatus": "historical",
      "narration": [
        "军人出身的我们很快尝到了治国远比攻城艰难的苦果。1961年底我首次访美会见肯尼迪总统，白宫虽礼遇有加，话里话外却钉死了一句底线：必须在1963年还政于民，否则美援免谈。",
        "更糟的是1962年夏天，我们听信少数强硬幕僚的建言，试图用一场瞒着美国人的“紧急货币改革”（十圜换一韩元、冻结大额存款）把民间地下的窖藏游资强行逼进工业投资池。结果民间根本没有多少藏金，反倒把脆弱的商业信用砸得粉碎，中小工厂大批停摆、物价失控飞涨；紧接着，中央情报部为筹措民主共和党创党经费卷入“四大疑惑事件”的消息走漏，金钟泌被迫辞职出国“外游”，军政府原本引以为傲的清廉招牌蒙上了厚厚的灰尘。",
        "1963年3月，面对旧政客的猛烈反攻与军内强硬派将领的躁动，我将一份《延长军政四年国民投票声明》摆上了桌。消息刚一放出，美国大使伯格便冷着脸送来华盛顿的最后通牒：一旦延长军政，美方立刻暂停两千五百万美元紧急粮食与经济援助——那意味着今春全韩城市都会断粮暴动！",
        "内有失信于民的通胀危机与派系裂痕，外有盟友卡住粮食咽喉，究竟是硬扛美方坚持延长军政，还是退后一步脱下军装走上未知的选票战场？"
      ],
      "prerequisites": {
        "allFlags": [
          "scnr_chairman_consolidated"
        ]
      },
      "effects": {
        "national": {
          "finance": -6,
          "support": -8,
          "diplomacy": -6
        }
      },
      "choices": [
        {
          "choiceId": "yield_to_us_retire_and_run",
          "label": "审时度势撤回军政延长声明，整肃涉案幕僚换取美援粮食续命，决定退役组建民主共和党直面大选！",
          "historicalTag": "历史选择：退一步换取宪政入场券",
          "prerequisites": {},
          "effects": {
            "national": {
              "diplomacy": 10,
              "finance": 6,
              "ruleOfLaw": 6,
              "stability": 2
            },
            "personal": {
              "politicalSkill": 6,
              "negotiation": 5
            },
            "relationships": {
              "us-envoy": {
                "trust": 15,
                "affinity": 12
              },
              "kim-jong-pil": {
                "trust": -4,
                "affinity": -2
              }
            },
            "flagsSet": [
              "civilian_transition_agreed",
              "drp_party_ready"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_08_election_1963",
          "conditionalNext": []
        },
        {
          "choiceId": "purge_scandals_openly_and_apologize",
          "label": "公开就货币改革失误向国民致歉并彻查“四大疑惑”以挽回公信，同时严厉安抚军内强硬派支持如期大选。",
          "historicalTag": "壮士断腕挽民心",
          "prerequisites": {},
          "effects": {
            "national": {
              "support": 8,
              "ruleOfLaw": 8,
              "diplomacy": 8,
              "stability": -4
            },
            "personal": {
              "socialInfluence": 5,
              "politicalSkill": 4
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": -12,
                "affinity": -10
              },
              "yuk-young-soo": {
                "trust": 10,
                "affinity": 10
              },
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              }
            },
            "flagsSet": [
              "civilian_transition_agreed",
              "scandal_cleaned_up"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_08_election_1963",
          "conditionalNext": []
        },
        {
          "choiceId": "defy_kennedy_prolong_junta_temporarily",
          "label": "顶住华盛顿威胁强行拖延还政日期半年，动用强硬戒严手段压制旧政客示威与粮食黑市。",
          "historicalTag": "强硬抗美拖延（极大削弱选举与外交根基）",
          "prerequisites": {},
          "effects": {
            "national": {
              "diplomacy": -16,
              "finance": -10,
              "support": -12,
              "ruleOfLaw": -10,
              "stability": 4
            },
            "personal": {
              "leadership": 2,
              "negotiation": -5
            },
            "relationships": {
              "us-envoy": {
                "trust": -25,
                "affinity": -25
              },
              "yun-bo-seon": {
                "trust": -15,
                "affinity": -20
              }
            },
            "flagsSet": [
              "civilian_transition_agreed",
              "us_aid_frozen_scar"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch4_08_election_1963",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch4_08_election_1963"
    },
    {
      "eventId": "pch_ch4_08_election_1963",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_transition",
      "date": {
        "year": 1963,
        "month": 10,
        "day": 15,
        "display": "1963年8月—1963年10月"
      },
      "title": "脱下军装：十五万票的生死大选与思想论争",
      "historicalStatus": "historical",
      "narration": [
        "1963年8月30日，我在铁原前线卸下陆军大将军装，换上灰色西服成为民主共和党总统候选人。然而，没有了戒严布告的保护，真正的选战远比战场更加凶险。",
        "在野党民政党候选人、前总统尹潽善把矛头死死钉在了我一生最不愿被掀开的旧疤上——他在全州游说场上公开质问：“丽顺叛乱事件的涉案主谋究竟是不是现在的民主共和党候选人？”一夜之间，“朴正熙思想可疑”的传单贴满街头。汉城与中北部城市知识分子本就痛恨军事政变与货币改革通胀，如今连反共阵营内部也开始对我投来疑虑的目光。",
        "秘书室长李厚洛神色焦虑地汇报：我们在城市选区全面落后，唯一的翻盘希望在于岭南、湖南广大的贫困农民——只要他们相信一个农家儿子比出身两班名门的尹潽善更懂饥饿，我们就有机会险胜。",
        "十月的秋风吹过汉江。这场选举决定着5·16是会被载入“民族现代化起点”，还是沦为一场被选民彻底清算的短暂篡权。"
      ],
      "prerequisites": {
        "allFlags": [
          "civilian_transition_agreed"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "rural_grassroots_and_nationalism",
          "label": "深入南部农村与佃农席地饮浊酒，痛斥旧两班政客空谈民主不顾春荒，以“实干救贫”硬扛思想攻势！",
          "historicalTag": "历史决胜策：农村包围城市",
          "prerequisites": {},
          "effects": {
            "national": {
              "support": 8,
              "stability": 5,
              "fairness": 2
            },
            "personal": {
              "socialInfluence": 8,
              "politicalSkill": 6
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 6,
                "affinity": 6
              },
              "yun-bo-seon": {
                "trust": -15,
                "affinity": -20
              }
            },
            "flagsSet": [
              "third_republic_president",
              "elected_1963"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch5_01_epb_five_year_plan",
          "conditionalNext": [
            {
              "when": {
                "allFlags": [
                  "us_aid_frozen_scar"
                ],
                "maxNational": {
                  "support": 24
                }
              },
              "nextEvent": "pch_end_1963_election_defeat"
            }
          ]
        },
        {
          "choiceId": "transparent_address_1948_and_urban_pact",
          "label": "在汉城广场坦承青年时代因兄长惨死引发的误入歧途与改过历程，并承诺开放媒体监督换取中间选民信任。",
          "historicalTag": "坦诚危机公关（需较高谈判或清廉底气）",
          "prerequisites": {
            "anyFlags": [
              "yeosu_survived_cleanly",
              "scandal_cleaned_up"
            ]
          },
          "lockReason": "需要此前已妥善洗清四大疑惑丑闻或1948年留有较清白记录，方能以坦诚取信城市选民",
          "effects": {
            "national": {
              "support": 10,
              "ruleOfLaw": 7,
              "stability": 4
            },
            "personal": {
              "negotiation": 5,
              "socialInfluence": 8
            },
            "relationships": {
              "us-envoy": {
                "trust": 8,
                "affinity": 6
              },
              "yuk-young-soo": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "third_republic_president",
              "elected_1963",
              "strong_1963_mandate"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch5_01_epb_five_year_plan",
          "conditionalNext": []
        },
        {
          "choiceId": "mobilize_admin_and_kcia_coercion",
          "label": "默许李厚洛与地方官僚动用行政机关资源及情报网骚扰在野党游说、在偏远票箱制造“绝对优势”。",
          "historicalTag": "官权舞弊压票（重创法治与美韩关系）",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 3,
              "ruleOfLaw": -14,
              "support": -6,
              "diplomacy": -10
            },
            "personal": {
              "politicalSkill": 3,
              "socialInfluence": -5
            },
            "relationships": {
              "lee-hu-rak": {
                "trust": 12,
                "affinity": 10
              },
              "us-envoy": {
                "trust": -12,
                "affinity": -12
              },
              "yun-bo-seon": {
                "trust": -25,
                "affinity": -30
              }
            },
            "flagsSet": [
              "third_republic_president",
              "elected_1963",
              "tainted_1963_election"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "1963年官权选举的阴影在高校学生中埋下怒火，后续外交与政治危机将遭到更加猛烈的街头抗议。",
              "effects": {
                "national": {
                  "stability": -5,
                  "support": -4
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_01_epb_five_year_plan",
          "conditionalNext": [
            {
              "when": {
                "maxNational": {
                  "ruleOfLaw": 8
                }
              },
              "nextEvent": "pch_end_1963_election_defeat"
            }
          ]
        }
      ],
      "nextEvent": "pch_ch5_01_epb_five_year_plan"
    },
    {
      "eventId": "pch_end_1963_election_defeat",
      "presidentId": "park-chung-hee",
      "chapterId": "ch4_coup_transition",
      "date": {
        "year": 1963,
        "month": 10,
        "day": 17,
        "display": "1963年10月17日"
      },
      "title": "十五万票之差：交出青瓦台钥匙的退役大将",
      "historicalStatus": "ending",
      "narration": [
        "10月17日清晨，中央选举管理委员会的计票黑板定格了最终结果。由于前期强硬抗美导致的粮荒与民意流失，尹潽善在汉城、京畿乃至忠清道拉开了难以追回的票差，我们以微弱差距败北。",
        "民主共和党党部死一般寂静。几名情绪激动的少壮派退役军官红着眼睛围上来，低声暗示只要我一声令下，首都警备师团依然可以宣布选举无效、重回军政。我望着窗外秋日清冷的晨光，想起了两年前汉江大桥上的枪声，缓缓摇了摇头。",
        "既然脱下军装走进了投票站，就不能在输掉选票时再拔出手枪。中午时分，我发表简短声明承认败选，致电尹潽善祝贺第三共和国文官政权平稳交接。",
        "十二月的寒风中，我与陆英修搬回新堂洞旧宅。也许尹潽善与传统政客们无法像我构想的那样在十年内建起钢铁与造船帝国，但大韩民国终究没有滑向漫长的军威权循环——而我，作为那个发动过政变却最终服从了选票的复杂军人，退出了历史舞台的中央。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [],
      "nextEvent": null,
      "endingMeta": {
        "endingId": "end_alt_1963_defeat",
        "endingTitle": "服从选票的军政终结者",
        "isHistorical": false,
        "summary": "在1963年极具悬念的总统大选中微弱落败后，你放弃了二次军变而选择承认选民裁决，韩国在尹潽善领导下重归文官保守宪政体制。"
      }
    },
    {
      "eventId": "pch_ch5_01_epb_five_year_plan",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1964,
        "month": 2,
        "day": 10,
        "display": "1964年早春"
      },
      "title": "经济企划院的抉择：出口立国还是稳健内需？",
      "historicalStatus": "historical",
      "narration": [
        "1963年12月我正式宣誓就任第五届总统，搬进了青瓦台。然而推开总统办公室的窗户，眼前的现实依然残酷：全国人均国民收入不足一百美元，比当时的菲律宾乃至北方的朝鲜都要穷困，美援正在逐年削减，第一个五年经济开发计划原本设想的“内需进口替代”路线因缺乏本国市场和外汇已经撞上南墙。",
        "经济企划院的年轻技术官僚金鹤烈与张基荣等人展开了激烈争论。一派主张彻底转向“出口第一主义”：主动将韩元大幅贬值、实行出口企业超低息政策贷款和税收全免，哪怕背负巨额外债、压低工人工资，也要把假发、纺织品、胶合板铺满美国和日本的货架，亲自每月主持“出口振兴扩大会议”考核每个财阀的创汇额。",
        "另一派经济学者却忧心忡忡地警告：孤注一掷押注低工资出口与举债扩张，会让国家财政时刻悬在破产边缘，农村劳力会被抽干，城市底层工人将在血汗工厂里失去议价能力。",
        "青瓦台会议室的白板上画满了外贸逆差红线。大韩民国究竟该走上一条怎样脱胎换骨——或者粉身碎骨的工业化道路？"
      ],
      "prerequisites": {
        "allFlags": [
          "third_republic_president"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "export_first_command_economy",
          "label": "全面转向“出口第一主义”！贬值韩元、每月亲自主持出口考核会，以政策低息贷款与外汇特惠重奖出口大企。",
          "historicalTag": "历史选择：高速出口导向工业化",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 10,
              "finance": -5,
              "fairness": -5,
              "support": -2
            },
            "personal": {
              "leadership": 5,
              "politicalSkill": 4
            },
            "relationships": {
              "kim-hak-ryul": {
                "trust": 15,
                "affinity": 12
              },
              "lee-byung-chul": {
                "trust": 12,
                "affinity": 10
              }
            },
            "flagsSet": [
              "export_first_policy",
              "epb_super_ministry"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "韩国年出口额以惊人增速翻倍飙升，但压低出口成本所依赖的低粮价、低工资政策引发了城乡差距扩大与劳工积怨。",
              "effects": {
                "national": {
                  "economy": 10,
                  "finance": 4,
                  "fairness": -6
                },
                "flagsSet": [
                  "sweatshop_labor_pressure"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch5_02_rok_japan_treaty",
          "conditionalNext": []
        },
        {
          "choiceId": "balanced_agri_light_industry",
          "label": "采取农工并重与劳资保障并行的渐进发展路线：适度鼓励出口，同时提高粮价收购保护农村并严控外债规模。",
          "historicalTag": "稳健均衡发展路线",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 4,
              "finance": 4,
              "fairness": 7,
              "support": 6
            },
            "personal": {
              "negotiation": 3
            },
            "relationships": {
              "kim-hak-ryul": {
                "trust": -4,
                "affinity": -2
              },
              "yuk-young-soo": {
                "trust": 8,
                "affinity": 8
              }
            },
            "flagsSet": [
              "balanced_gradual_growth"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "社会分配与农村收入明显改善，财政赤字可控，但外汇积累缓慢，重工业所需巨额资本筹措困难。",
              "effects": {
                "national": {
                  "economy": 3,
                  "fairness": 5,
                  "finance": 3
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_02_rok_japan_treaty",
          "conditionalNext": []
        },
        {
          "choiceId": "liberalize_market_rates_early",
          "label": "接受美方自由派经济顾问建议，开放利率市场化、减少政府干预配额，让民间市场自然筛选产业方向。",
          "historicalTag": "早期市场自由化路线",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 3,
              "finance": 3,
              "diplomacy": 7,
              "ruleOfLaw": 4,
              "fairness": -2
            },
            "personal": {
              "negotiation": 4
            },
            "relationships": {
              "us-envoy": {
                "trust": 10,
                "affinity": 10
              },
              "lee-byung-chul": {
                "trust": 6,
                "affinity": 5
              }
            },
            "flagsSet": [
              "early_market_liberalism"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "外商投资环境受西方称赞，但本土幼稚工业在缺乏国家定向信贷扶持下难以突破技术壁垒。",
              "effects": {
                "national": {
                  "economy": 2,
                  "diplomacy": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_02_rok_japan_treaty",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_02_rok_japan_treaty"
    },
    {
      "eventId": "pch_ch5_02_rok_japan_treaty",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1965,
        "month": 6,
        "day": 22,
        "display": "1964年3月—1965年6月"
      },
      "title": "六·三学潮的怒火与《韩日基本条约》",
      "historicalStatus": "historical",
      "narration": [
        "要建发电厂、炼钢厂和港口，就需要数亿美元硬通货外汇；而此时此刻，华盛顿正不断催促东北亚两个盟友握手言和，东京手里握着我们最急需的资本与工业成套设备。早在军政时期，金钟泌便已与日本外相大平正芳秘密草签了著名的“金—大平备忘录”：日方提供三亿美元无偿援助、两亿美元低息贷款及三亿以上商业信贷，换取双方关系正常化与请求权一揽子解决。",
        "然而，1964年春天秘密备忘录曝光的一刻，距离光复仅仅十九年、亲身经历过殖民血泪的整个韩国瞬间炸开了锅！高丽大学、首尔大学数万名学生高举“打倒屈辱外交”“卖国贼滚出青瓦台”的横幅冲向中央厅，连在野党议员都绝食抗议。报刊尖锐地讽刺我当年满洲军校的履历，质疑我正以廉价的“独立祝贺金”贱卖三十六年殖民统治的历史正义与强制劳工受害者的血债。",
        "6月3日，愤怒的示威人潮几乎冲破了通往青瓦台的最后一道警方防线。军方将领请示立刻宣布汉城非常戒严、派野战军进城清场；而经济企划院则红着眼提醒我：如果没有这八亿美元日资注入，整个五年计划就会彻底断血！",
        "民族历史尊严的剧痛、汹涌的街头学生，与关乎国家工业命脉的八亿美元资金，同时压在了我的签字笔尖。"
      ],
      "prerequisites": {
        "allFlags": [
          "third_republic_president"
        ]
      },
      "effects": {
        "national": {
          "stability": -10,
          "support": -10
        }
      },
      "choices": [
        {
          "choiceId": "martial_law_and_sign_treaty",
          "label": "宣布汉城非常戒严强力弹压街头示威，哪怕背负“屈辱外交”骂名也要立刻签下条约，拿下八亿美元工业种子资金！",
          "historicalTag": "历史选择：戒严强签换工业资本",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 9,
              "finance": 14,
              "diplomacy": 10,
              "stability": 4,
              "support": -12,
              "ruleOfLaw": -12
            },
            "personal": {
              "leadership": 5,
              "socialInfluence": -6
            },
            "relationships": {
              "kim-jong-pil": {
                "trust": 6,
                "affinity": 5
              },
              "kim-hak-ryul": {
                "trust": 15,
                "affinity": 12
              },
              "us-envoy": {
                "trust": 14,
                "affinity": 12
              },
              "yun-bo-seon": {
                "trust": -20,
                "affinity": -25
              }
            },
            "flagsSet": [
              "rok_japan_treaty_signed",
              "june3_martial_law_scar",
              "posco_seed_capital_ready"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "对日请求权资金注入钢铁与水电基建释放出巨大产能红利，但学生运动与政府之间彻底结下难以弥合的不信任裂痕。",
              "effects": {
                "national": {
                  "economy": 8,
                  "ruleOfLaw": -3
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_03_vietnam_and_expressway",
          "conditionalNext": []
        },
        {
          "choiceId": "renegotiate_apology_and_victim_fund",
          "label": "暂缓动用军队戒严，顶住日方压力重开谈判——要求明确写入殖民反省措辞并将部分请求权款项专款赔付受害劳工。",
          "historicalTag": "艰难强硬谈判（需高谈判能力）",
          "prerequisites": {
            "minPersonal": {
              "negotiation": 32
            }
          },
          "lockReason": "需要个人【谈判能力】达到 32 以上方可迫使东京与华盛顿接受延期重谈",
          "effects": {
            "national": {
              "economy": 4,
              "finance": 7,
              "diplomacy": 6,
              "support": 6,
              "ruleOfLaw": 5,
              "fairness": 6
            },
            "personal": {
              "negotiation": 6,
              "socialInfluence": 7
            },
            "relationships": {
              "us-envoy": {
                "trust": 4,
                "affinity": 3
              },
              "yuk-young-soo": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "rok_japan_treaty_signed",
              "dignified_japan_settlement",
              "posco_seed_capital_ready"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "日资落地延迟两年、金额缩水两成，但避免了大规模学生流血对立，韩国社会对现代化的共识更为稳固。",
              "effects": {
                "national": {
                  "economy": 4,
                  "support": 5
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_03_vietnam_and_expressway",
          "conditionalNext": []
        },
        {
          "choiceId": "shelve_japan_treaty_indefinitely",
          "label": "顺应学生与民族民意无限期搁置《韩日条约》，宁可放慢工业化速度也绝不向东京低头！",
          "historicalTag": "搁置建交：守住民族尊严但资金枯竭",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": -6,
              "finance": -10,
              "diplomacy": -10,
              "support": 12,
              "ruleOfLaw": 6
            },
            "personal": {
              "socialInfluence": 8,
              "politicalSkill": -3
            },
            "relationships": {
              "us-envoy": {
                "trust": -14,
                "affinity": -12
              },
              "kim-hak-ryul": {
                "trust": -15,
                "affinity": -10
              },
              "yun-bo-seon": {
                "trust": 10,
                "affinity": 8
              }
            },
            "flagsSet": [
              "japan_treaty_shelved"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "缺乏对日资金与技术成套设备，浦项综合制铁与大型基建因外汇断流被迫大幅缩水延期。",
              "effects": {
                "national": {
                  "economy": -7,
                  "finance": -6
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_03_vietnam_and_expressway",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_03_vietnam_and_expressway"
    },
    {
      "eventId": "pch_ch5_03_vietnam_and_expressway",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1967,
        "month": 11,
        "day": 20,
        "display": "1965年—1968年"
      },
      "title": "湄公河的血汗外汇与京釜高速公路的豪赌",
      "historicalStatus": "historical",
      "narration": [
        "1965年起，美国深陷越南泥潭，约翰逊总统多次亲函要求韩国派遣精锐战斗师团赴越参战。站在世界地图前，我比任何人都清楚这笔冷酷交易的分量：只要猛虎师团、青龙旅团跨海作战，华盛顿便会在《布朗备忘录》中慷慨签字——全额武装国军现代化装备、向韩国建筑与军需企业开放数亿美元越战特需订单、并给前线官兵发放宝贵的美元津贴。可代价是数以万计韩国青年的青春、五千具盖着太极旗运回故乡的棺木，以及卷入他国内战的沉重道义包袱。",
        "1967年我顺利击败尹潽善赢得总统连任，随即又将一份让整个内阁与世界银行都目瞪口呆的蓝图拍在了桌子上——用不到三年时间、花掉全国近四分之一的年度预算，修筑一条贯穿汉城与釜山、全长四百二十八公里的“京釜高速公路”，并同步在浦项荒滩上兴建韩国第一座现代化综合钢铁厂！",
        "世界银行调查团冷笑着给出结论：“韩国连像样的私家车都没有几辆，修四车道高速公路和钢铁厂是彻头彻尾的财政自杀。”在野党甚至躺在推土机前绝食抗议。而只有我记得十多年前在俄克拉荷马看到的州际动脉——没有高速公路和钢铁，这个国家永远只能靠卖假发和棉布看人脸色。"
      ],
      "prerequisites": {
        "allFlags": [
          "third_republic_president"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "vietnam_troops_and_all_in_highway",
          "label": "大规模派兵赴越换取《布朗备忘录》巨额外汇，顶住世界银行质疑全力押注京釜高速公路与浦项钢铁厂！",
          "historicalTag": "历史豪赌：越战特需驱动超级基建",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 12,
              "finance": -6,
              "diplomacy": 10,
              "support": 3,
              "fairness": -4,
              "ruleOfLaw": -3
            },
            "personal": {
              "leadership": 6,
              "negotiation": 5,
              "socialInfluence": 6
            },
            "relationships": {
              "us-envoy": {
                "trust": 18,
                "affinity": 15
              },
              "kim-hak-ryul": {
                "trust": 12,
                "affinity": 10
              },
              "lee-byung-chul": {
                "trust": 8,
                "affinity": 6
              }
            },
            "flagsSet": [
              "vietnam_combat_deployed",
              "gyeongbu_expressway_built",
              "posco_launched"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "京釜高速全线贯通将全国变成一日生活圈，现代、韩进等企业借越战特需飞速崛起；但逾五千名官兵阵亡与战时伤痛成为一代人的隐痛。",
              "effects": {
                "national": {
                  "economy": 11,
                  "finance": 8,
                  "support": 4
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_04_1968_security_shock",
          "conditionalNext": []
        },
        {
          "choiceId": "noncombat_engineers_and_phased_rail",
          "label": "只派非战斗医疗与工兵部队赴越避免青年大规模流血，国内先升级既有铁路网、分期十年渐进修建高速公路。",
          "historicalTag": "人道审慎与稳健基建",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 4,
              "finance": 4,
              "diplomacy": 2,
              "support": 6,
              "fairness": 4
            },
            "personal": {
              "interpersonal": 4,
              "negotiation": 2
            },
            "relationships": {
              "us-envoy": {
                "trust": -6,
                "affinity": -5
              },
              "yuk-young-soo": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "vietnam_noncombat_only",
              "phased_infrastructure"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "避免了惨重的越战伤亡与预算透支，但未能拿到美军高额特需订单，韩国建筑与重工企业腾飞推迟了近十年。",
              "effects": {
                "national": {
                  "economy": 3,
                  "finance": 3
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_04_1968_security_shock",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_04_1968_security_shock"
    },
    {
      "eventId": "pch_ch5_04_1968_security_shock",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1968,
        "month": 1,
        "day": 23,
        "display": "1968年1月—1969年7月"
      },
      "title": "青瓦台百米外的枪声、普韦布洛号与尼克松主义",
      "historicalStatus": "historical",
      "narration": [
        "1968年1月21日深夜，一阵刺耳的冲锋枪扫射与手榴弹爆炸声骤然划破青瓦台山脚的冬夜。三十一名武装到牙齿的北方特种兵乔装成国军，一路渗透到距离我卧室仅有几百米的紫霞门！钟路警察署长崔圭植当场殉职，我连夜抓起防身手枪守在官邸指挥室，真切听见了死神扣响房门的声音。",
        "更让我感到彻骨冰寒的，是两天之后发生的事：1月23日，美军情报船“普韦布洛号”在元山外海遭北方扣押。面对我方遭到斩首突袭，华盛顿按住国军不许报复反击；而为了救回八十三名美国船员，美国特使竟绕开韩国政府直接与平壤密谈！紧接着1969年夏，新任美国总统尼克松在关岛抛出“亚洲人防卫亚洲”的尼克松主义，明确放风要撤走驻韩美军第七师团。",
        "那一晚我彻夜未眠。我在地图上用红蓝铅笔画了一遍又一遍：当北方把钢枪抵在汉城咽喉、而盟友的保护伞随时可能收走时，我们连一支像样的国产步枪都造不出来！",
        "国防部长与经济官僚的意见瞬间撞车：是立即组建二百五十万乡土预备军、勒紧裤腰带筹建秘密国防科研与军工体系，还是继续押宝外交说服美国留军？"
      ],
      "prerequisites": {
        "allFlags": [
          "third_republic_president"
        ]
      },
      "effects": {
        "national": {
          "stability": -8,
          "diplomacy": -7
        }
      },
      "choices": [
        {
          "choiceId": "self_reliant_defense_and_reserves",
          "label": "不能把国家生死寄托在外国人手里！立即组建250万乡土预备军、推行全国居民登录制并秘密启动自主军工研发。",
          "historicalTag": "历史选择：自主国防与全面战备化",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 10,
              "finance": -8,
              "ruleOfLaw": -7,
              "economy": 2
            },
            "personal": {
              "leadership": 6,
              "politicalSkill": 4
            },
            "relationships": {
              "us-envoy": {
                "trust": -6,
                "affinity": -5
              },
              "chun-doo-hwan": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "self_reliant_defense_started",
              "homeland_reserve_created",
              "deep_security_anxiety"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "自主军工研发为日后重化学工业升级积累了核心机械与冶金技术，但社会军事化动员也引发青年与自由派强烈反弹。",
              "effects": {
                "national": {
                  "economy": 4,
                  "support": -5,
                  "ruleOfLaw": -4
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_05_three_term_amendment",
          "conditionalNext": []
        },
        {
          "choiceId": "diplomatic_alliance_and_targeted_modernization",
          "label": "严守文官预算纪律，派最强外交团赴华盛顿以越战贡献换取美军现代化援助，仅精锐化现役部队而不搞全民军事化。",
          "historicalTag": "同盟外交优先与克制社会管控",
          "prerequisites": {},
          "effects": {
            "national": {
              "diplomacy": 9,
              "finance": -2,
              "stability": 3,
              "ruleOfLaw": 4,
              "support": 3
            },
            "personal": {
              "negotiation": 6
            },
            "relationships": {
              "us-envoy": {
                "trust": 12,
                "affinity": 10
              }
            },
            "flagsSet": [
              "alliance_security_focus"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch5_05_three_term_amendment",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_05_three_term_amendment"
    },
    {
      "eventId": "pch_ch5_05_three_term_amendment",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1969,
        "month": 9,
        "day": 14,
        "display": "1969年7月—1969年10月"
      },
      "title": "三选改宪的凌晨表决：守约退场还是亲手破宪？",
      "historicalStatus": "divergence_point",
      "narration": [
        "1969年夏，我的第二届总统任期已经过半。按照六年前我们亲手制定的第三共和国宪法，总统只能连任一次，1971年我就必须交出权杖。",
        "青瓦台内外暗流汹涌。民主共和党内早已分裂成两派：金钟泌系本以为1971年顺理成章接班，却遭到李厚洛、金炯旭与党内反金“四人帮”的疯狂阻击，后一派反复向我进言——京釜高速、浦项制铁和自主国防全都在半山腰上，一旦换人，党内必乱、经济必停、北方必乘虚而入，唯有修改宪法允许总统三连任才能保住国运！",
        "而另一边，不仅在野党和全国高校掀起狂潮般的“反对三选改宪”游行，连执政党内的开明议员也痛心疾首地提醒我：1954年李承晚正是因为“四舍五入”改宪谋求终身连任，才最终身败名裂、客死夏威夷！就连陆英修在晚饭桌旁也轻声问我，八年里我们已经替国家打了地基，为什么不能体面地把接力棒交出去？",
        "9月14日凌晨两时半，在野党议员正死守国会本会议场，李厚洛汇报执政党议员已在隔壁的国会第三别馆秘密集结完毕，只等我一句话，就能在几分钟内强行敲响表决木槌。"
      ],
      "prerequisites": {
        "allFlags": [
          "third_republic_president"
        ]
      },
      "effects": {},
      "choices": [
        {
          "choiceId": "force_three_term_amendment",
          "label": "下令在国会第三别馆连夜强行通过三选改宪案，以国家发展与安保为名诉诸国民投票，亲自掌舵进入七十年代！",
          "historicalTag": "历史选择：强推三选改宪",
          "prerequisites": {},
          "effects": {
            "national": {
              "stability": 4,
              "ruleOfLaw": -16,
              "support": -10,
              "diplomacy": -4
            },
            "personal": {
              "politicalSkill": 6,
              "leadership": 4,
              "socialInfluence": -5
            },
            "relationships": {
              "lee-hu-rak": {
                "trust": 15,
                "affinity": 12
              },
              "kim-jong-pil": {
                "trust": -12,
                "affinity": -10
              },
              "yuk-young-soo": {
                "trust": -8,
                "affinity": -6
              }
            },
            "flagsSet": [
              "three_term_passed",
              "constitutional_norm_broken"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 2,
              "description": "破宪连任令城市中产阶级、大学生与知识界彻底对执政党绝望，在野党新星金大中与金泳三迅速集结起空前的民主反攻浪潮。",
              "effects": {
                "national": {
                  "support": -6,
                  "ruleOfLaw": -4
                },
                "flagsSet": [
                  "urban_democratization_surge"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch5_06_saemaul_and_jeontaeil",
          "conditionalNext": []
        },
        {
          "choiceId": "honor_two_term_constitution",
          "label": "叫停第三别馆的深夜偷袭！向全国宣布恪守第三共和国两任宪法，绝不重蹈李承晚覆辙，启动执政党公开接班程序。",
          "historicalTag": "架空历史分流：青瓦台的守约者",
          "prerequisites": {},
          "effects": {
            "national": {
              "ruleOfLaw": 18,
              "support": 12,
              "diplomacy": 12,
              "stability": -4
            },
            "personal": {
              "socialInfluence": 15,
              "interpersonal": 8
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 20,
                "affinity": 20
              },
              "kim-jong-pil": {
                "trust": 18,
                "affinity": 15
              },
              "lee-hu-rak": {
                "trust": -15,
                "affinity": -15
              },
              "us-envoy": {
                "trust": 16,
                "affinity": 15
              }
            },
            "flagsSet": [
              "honored_two_term_limit",
              "route_two_term_statesman"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_twoterm_01_successor_primary",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_06_saemaul_and_jeontaeil"
    },
    {
      "eventId": "pch_ch5_06_saemaul_and_jeontaeil",
      "presidentId": "park-chung-hee",
      "chapterId": "ch5_industrialization",
      "date": {
        "year": 1970,
        "month": 11,
        "day": 13,
        "display": "1970年4月—1970年11月"
      },
      "title": "新村的水泥袋与平和市场的火焰",
      "historicalStatus": "historical",
      "narration": [
        "1970年，京釜高速公路全线通车，汉城的高楼拔地而起，可高速增长背后撕开的伤口却再也盖不住了。",
        "一方面，为了压低城市工人工资，我们多年来实行低粮价政策，导致农村极度凋敝、茅草屋破败不堪。春天视察庆尚北道清道郡一座自发修路整村的农庄时，我下令向全国三万三千多个村庄每村无偿发放三百三十五袋水泥，拉开了“勤勉、自助、协同”的新村运动序幕——干得好的村子加发钢筋水泥，偷懒的村子一分不给。",
        "然而就在农村开始焕发生机之时，1970年11月13日，一则来自汉城清溪川平和市场的紧急治安报告让我手里的茶杯停在了半空：一名年仅二十二岁的服装裁缝工全泰壹，在无数次向劳动厅请愿改善十四岁女工每天工作十五小时、无窗无休、肺病缠身的惨状却石沉大海后，手举一本《勤劳基准法》，在街头浇上汽油点燃了自己，高喊着“遵守勤劳基准法！我们不是机器！”",
        "我比谁都清楚那些支撑着韩国纺织品出口奇迹的清溪川鸽子笼车间里是什么模样。可如果现在全面放开独立工会、大幅涨薪并严查工厂，我们的低成本出口竞争力就会立刻被周边国家和地区吞噬；但如果像以往那样冷酷压下消息、继续把工人当作统计表里的廉价燃料，那团火焰迟早会烧穿整个体制的良心。"
      ],
      "prerequisites": {
        "allFlags": [
          "three_term_passed"
        ]
      },
      "effects": {
        "national": {
          "fairness": -4,
          "support": -5
        }
      },
      "choices": [
        {
          "choiceId": "push_saemaul_contain_labor_unions",
          "label": "全力投入“新村运动”稳住农村铁票仓，对平和市场责令做局部卫生改善，但严禁独立工会成立以死守出口成本优势！",
          "historicalTag": "历史选择：扶农控工保出口",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": 7,
              "finance": -4,
              "support": 3,
              "fairness": -4,
              "ruleOfLaw": -6
            },
            "personal": {
              "leadership": 4,
              "politicalSkill": 3
            },
            "relationships": {
              "lee-byung-chul": {
                "trust": 10,
                "affinity": 8
              },
              "yuk-young-soo": {
                "trust": -6,
                "affinity": -5
              }
            },
            "flagsSet": [
              "saemaul_launched_strong",
              "labor_unions_suppressed"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "新村运动令全国农村面貌焕然一新、农户收入追平城市；但长期受压制的纺织女工与产业工人将成为1979年YH事件与政权危机的导火索。",
              "effects": {
                "national": {
                  "economy": 5,
                  "support": 4,
                  "fairness": -5
                },
                "flagsSet": [
                  "latent_labor_powderkeg"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch5_07_election_1971",
          "conditionalNext": []
        },
        {
          "choiceId": "saemaul_plus_enforce_labor_law",
          "label": "在推进新村运动的同时，亲自责令劳动厅严格落实《勤劳基准法》工时与安全底线、设立最低工资试行标准，哪怕出口利润暂时收窄。",
          "historicalTag": "兼顾劳工底线的改良发展",
          "prerequisites": {},
          "effects": {
            "national": {
              "economy": -2,
              "finance": -6,
              "fairness": 10,
              "support": 8,
              "ruleOfLaw": 6
            },
            "personal": {
              "socialInfluence": 5,
              "negotiation": 3
            },
            "relationships": {
              "yuk-young-soo": {
                "trust": 12,
                "affinity": 12
              },
              "lee-byung-chul": {
                "trust": -12,
                "affinity": -10
              },
              "kim-hak-ryul": {
                "trust": -5,
                "affinity": -3
              }
            },
            "flagsSet": [
              "saemaul_launched_strong",
              "labor_standards_enforced"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 3,
              "description": "劳动权益的实质改善大大缓解了底层女工与知识界的对立情绪，但轻纺出口企业抱怨成本上升，被迫提前转型。",
              "effects": {
                "national": {
                  "fairness": 6,
                  "stability": 5,
                  "economy": -2
                }
              }
            }
          ],
          "nextEvent": "pch_ch5_07_election_1971",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch5_07_election_1971"
    }
  ]
};
