window.PresidentStory = {
  "schemaVersion": "1.0.0",
  "presidentId": "park-chung-hee",
  "chapters": [
    {
      "chapterId": "ch1_youth",
      "title": "第一阶段：贫困、规训与少年心志",
      "period": "1917-1937",
      "nationalStatsMode": "contextual"
    },
    {
      "chapterId": "ch2_colonial",
      "title": "第二阶段：讲台、满洲与帝国崩塌",
      "period": "1937-1945",
      "nationalStatsMode": "contextual"
    }
  ],
  "npcs": [
    {
      "npcId": "park-sang-hee",
      "name": "朴相熙",
      "role": "三兄、新干会善山支会干事、报社支局长",
      "politicalStance": "nationalist_left",
      "trust": 70,
      "affinity": 75
    }
  ],
  "events": [
    {
      "eventId": "pch_ch1_01_birth_sangmori",
      "presidentId": "park-chung-hee",
      "chapterId": "ch1_youth",
      "date": {
        "year": 1917,
        "month": 11,
        "day": 14,
        "display": "1917年11月—1925年"
      },
      "title": "金乌山下的寒冬与茅屋",
      "historicalStatus": "historical",
      "narration": [
        "1917年11月14日，我出生在庆尚北道善山郡龟尾面上毛里一间低矮的茅草屋里。那一年，半岛沦为日本殖民地已有七个年头，金乌山吹下来的北风穿过泥墙的裂缝，把屋里仅有一点柴火的温度刮得干干净净。",
        "我是家中最小的孩子。母亲白南义怀上我时已经四十五岁，长兄和姐姐早已成家，在乡邻眼里，这桩迟来的生育多少带着几分难堪与窘迫。家里的生计全靠母亲侍弄几分贫瘠的佃租薄田支撑；父亲朴成彬早年曾有过武科末职的功名，却在时代更替与生计败落中消磨了心气，常常在酒碗与沉默里打发黄昏。",
        "我对童年最初的记忆，总是与春荒时的饥饿连在一起。大麦尚未抽穗的三四月间，铁锅里煮着掺了松树内皮和野菜根的稀粥，苦涩的草腥味弥漫在矮小的厨房里。母亲总是把碗底沉着几粒麦仁的那一勺舀给我，自己只喝上面发青的清汤。",
        "个子比同龄村童矮小一截的我，渐渐学会了不在外人面前喊饿，也不轻易哭闹。站在村口望着远处通往龟尾驿站的黄土路时，我尚不知道“国家”与“殖民”意味着什么，只隐约明白一件事——贫穷不是书本上的字眼，它是压在脊梁上让人喘不过气的石头。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 10,
          "finance": 12,
          "stability": 30,
          "support": 20,
          "diplomacy": 10,
          "fairness": 12,
          "ruleOfLaw": 15
        }
      },
      "choices": [
        {
          "choiceId": "stoic_solitude",
          "label": "把屈辱与饥饿咽进肚里，独自帮母亲拾柴劳作，绝不向富户村童低头讨要。",
          "historicalTag": "隐忍自强倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 3,
              "interpersonal": -1
            },
            "flagsSet": [
              "trait_stoic_endurance"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_02_gumi_school",
          "conditionalNext": []
        },
        {
          "choiceId": "village_peer_leader",
          "label": "在村里同龄穷孩子中间组织游戏与打柴分工，靠胆识弥补身材的瘦小。",
          "historicalTag": "早期统率倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 2,
              "interpersonal": 2,
              "socialInfluence": 1
            },
            "flagsSet": [
              "trait_early_organizer"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_02_gumi_school",
          "conditionalNext": []
        },
        {
          "choiceId": "listen_to_elders",
          "label": "常坐在院角倾听父亲与乡里老人叹息旧朝往事与世道变迁，早早揣摩大人的世界。",
          "historicalTag": "早慧观察倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 3,
              "negotiation": 1
            },
            "flagsSet": [
              "trait_keen_observer"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_02_gumi_school",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch1_02_gumi_school"
    },
    {
      "eventId": "pch_ch1_02_gumi_school",
      "presidentId": "park-chung-hee",
      "chapterId": "ch1_youth",
      "date": {
        "year": 1926,
        "month": 4,
        "day": 1,
        "display": "1926年—1931年"
      },
      "title": "四十里山路与普通学校的日语课",
      "historicalStatus": "historical",
      "narration": [
        "九岁那年春天，在家人的东拼西凑下，我比同龄人晚一点踏进了龟尾公立普通学校的校门。从上毛里到龟尾面，单程便是二十里山路，每日天不亮就要揣着包在布巾里的杂粮饭团出发，往返四十里，草鞋磨穿了一双又一双。",
        "学校里是另一个截然不同的世界。黑板上方挂着总督府规定的训示，课堂上把日语称作“国语”。佩戴佩剑或制服笔挺的日籍教员站在讲台上，连名字的读音都要按日语改口。镇上殷实人家的孩子端出白米饭与咸鱼便当时，我常常借口去井边喝水，避开旁人的目光，背过身匆匆吞下早已冻硬的大麦团。",
        "然而我很快发现，在考卷和算术黑板面前，家境帮不了任何人。只要我把每一道算式、每一篇课本背得比所有人都熟，级长的袖章就会别在我洗得发白的旧校服袖口上。",
        "冬日放学翻越山岭时，天色往往已经全黑。风吹过枯树林发出呼啸，我攥紧书包带，心里第一次生出一种近乎倔强的念头：唯有读书与秩序，才能让我走出这片被贫穷封死的山谷。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [
        {
          "choiceId": "obsessive_top_grades",
          "label": "把全部精力投入课业竞争，无论严寒酷暑绝不缺勤一日，誓要稳居全校榜首。",
          "historicalTag": "历史轨迹：苦读拔尖",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 3,
              "politicalSkill": 2
            },
            "flagsSet": [
              "gumi_top_student"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_03_brother_shadow",
          "conditionalNext": []
        },
        {
          "choiceId": "help_poor_classmates",
          "label": "在担任级长时暗中照顾同样缴不起学杂费的农家同窗，在乡邻子弟中建立威信。",
          "historicalTag": "乡土同情倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 3,
              "socialInfluence": 2
            },
            "flagsSet": [
              "rural_empathy_rooted"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_03_brother_shadow",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch1_03_brother_shadow"
    },
    {
      "eventId": "pch_ch1_03_brother_shadow",
      "presidentId": "park-chung-hee",
      "chapterId": "ch1_youth",
      "date": {
        "year": 1931,
        "month": 9,
        "day": 20,
        "display": "1931年秋"
      },
      "title": "三兄朴相熙的油灯与新干会风声",
      "historicalStatus": "historical",
      "narration": [
        "在这个家里，真正替我推开外面世界窗户的人，是比我年长十一岁的三兄朴相熙。他身材高大、性情豪爽，在善山与龟尾一带奔走于青年会、“新干会”支会和报社支局之间，家里那盏昏黄的煤油灯下，常常堆着他带回来的《东亚日报》与《朝鲜日报》。",
        "1931年秋天，满洲事变的消息传到乡间，驻在所的日本巡查来家里盘问三兄的次数越来越密。有时深夜醒来，我能隔着纸门听见三兄与几位志同道合的朋友压低嗓音谈论民族自强、农民破产与总督府的查禁令，母亲则在门外忧心忡忡地替他们望风。",
        "普通学校毕业在即，家里根本拿不出供我读普通高等中学的学费。一天夜里，巡查刚走，三兄把我叫到灯下，将一份《大邱师范学校募集要项》推到我面前——官费食宿，免收学费，但十余人中才取一人，且整个庆尚道最拔尖的寒门子弟都在盯着这扇窄门。",
        "三兄拍了拍我单薄的肩膀说，他可以四处奔走碰壁，但我必须先把本事学到手。看着他眼底的血丝，我既敬佩他敢于直面警察佩剑的胆气，又在心底隐隐感到：光靠赤手空拳的呐喊，似乎救不了这满目疮痍的乡土。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "stability": 26,
          "ruleOfLaw": 12
        }
      },
      "choices": [
        {
          "choiceId": "admire_brother_idealism",
          "label": "深夜偷读三兄留下的报刊评论，将他的民族自尊感暗暗埋在心底，全力备考大邱师范。",
          "historicalTag": "敬重兄长与民族意识",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 3,
              "socialInfluence": 2
            },
            "relationships": {
              "park-sang-hee": {
                "trust": 10,
                "affinity": 10
              }
            },
            "flagsSet": [
              "brother_nationalist_imprint"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_04_daegu_normal",
          "conditionalNext": []
        },
        {
          "choiceId": "pragmatic_strength_lesson",
          "label": "感激三兄的扶持，但从他屡遭警察压制的处境中得出结论：没有切实的力量与地位，理想毫无胜算。",
          "historicalTag": "现实主义强力观萌芽",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 3,
              "politicalSkill": 3,
              "interpersonal": -1
            },
            "relationships": {
              "park-sang-hee": {
                "trust": 4,
                "affinity": 3
              }
            },
            "flagsSet": [
              "pragmatic_power_belief"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_04_daegu_normal",
          "conditionalNext": []
        },
        {
          "choiceId": "hesitate_burden_family",
          "label": "心疼母亲与兄长筹措路费的艰辛，曾动念留在面事务所当差贴补家用，最终在三兄劝说下应考。",
          "historicalTag": "重情顾家倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 4,
              "negotiation": 2
            },
            "relationships": {
              "park-sang-hee": {
                "trust": 8,
                "affinity": 12
              }
            },
            "flagsSet": [
              "family_debt_consciousness"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_04_daegu_normal",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch1_04_daegu_normal"
    },
    {
      "eventId": "pch_ch1_04_daegu_normal",
      "presidentId": "park-chung-hee",
      "chapterId": "ch1_youth",
      "date": {
        "year": 1932,
        "month": 4,
        "day": 10,
        "display": "1932年—1935年"
      },
      "title": "大邱师范的起床号与剑道场",
      "historicalStatus": "historical",
      "narration": [
        "1932年春天，我考入大邱师范学校寻常科第四期。跨进校门的第一天我就明白，这里与其说是一座培养小学教员的学堂，不如说是一座没有挂上联队番号的准军营。",
        "清晨六点，铜号准时划破宿舍楼的寂静。叠成豆腐块的被褥、分秒不差的集合点名、日本陆军现役配属将校有川大佐严厉的战术教练课，把每一天的作息切割得像钟表齿轮一样精准。同届近百名学生里，绝大多数是像我一样憋着一口气的朝鲜寒门少年，余下十几名日本学生则天然带着统治者的优越感。",
        "假期回乡时，父亲按旧俗替我包办了一门早早定下的乡间亲事。面对既无感情基础又无法沟通的包办婚姻，加上家中依旧捉襟见肘的窘境，我回到大邱后变得更加寡言阴郁，文化课名次一度滑落到中下游，唯有在两件事上从不让人。",
        "一件是剑道场上的竹刀对决与操场上的军号、队列教练，每当汗水浸透面罩、竹刀重重劈开空气时，胸中那股无处发泄的压抑便化成一股狠劲；另一件，便是在熄灯后的微光里反复翻阅《拿破仑传》——那个同样身材不高、出身边缘科西嘉岛的炮兵军官，究竟是如何用纪律与铁腕重塑一个散漫国家的。"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [
        {
          "choiceId": "excel_in_drill_and_kendo",
          "label": "将苦闷倾注于剑道与军事教练课，在配属将校严苛的队列与战术演练中锤炼铁一般的自制力。",
          "historicalTag": "历史轨迹：军训与剑道专精",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 5,
              "politicalSkill": 1,
              "interpersonal": -1
            },
            "flagsSet": [
              "trait_iron_discipline",
              "napoleon_admirer"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_05_graduation_1937",
          "conditionalNext": []
        },
        {
          "choiceId": "bond_with_korean_classmates",
          "label": "在朝鲜籍同窗与日籍学生发生摩擦时暗中抱团周旋，维系深厚的庆尚道同窗人脉。",
          "historicalTag": "同窗结盟倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 4,
              "negotiation": 3,
              "socialInfluence": 2
            },
            "flagsSet": [
              "daegu_alumni_network"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_05_graduation_1937",
          "conditionalNext": []
        },
        {
          "choiceId": "immerse_in_history_and_literature",
          "label": "避开操场喧嚣，在图书室研读近代列强兴衰史与经济地理，思索弱国富强之道。",
          "historicalTag": "史政思辨倾向",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 4,
              "negotiation": 2
            },
            "flagsSet": [
              "modernization_reader"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch1_05_graduation_1937",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch1_05_graduation_1937"
    },
    {
      "eventId": "pch_ch1_05_graduation_1937",
      "presidentId": "park-chung-hee",
      "chapterId": "ch1_youth",
      "date": {
        "year": 1937,
        "month": 3,
        "day": 25,
        "display": "1937年3月"
      },
      "title": "一九三七年春：风暴前的毕业礼",
      "historicalStatus": "historical",
      "narration": [
        "五年师范生涯结束在1937年早春的料峭寒风里。礼堂内唱毕毕业歌，我领到了总督府学务局签发的训导任用状，赴任地点定在庆尚北道北部群山环抱的闻庆公立普通学校。",
        "走出大邱师范校门时，街头的气氛已经与五年前入校时截然不同。报纸头版充斥着华北局势紧绷与军备扩充的铅字，大邱火车站的站台上，一列列满载兵员与军需物资的列车正喷着黑烟向北驶去。",
        "二十岁的我提着一只简单的木箱站在月台上，身上是一套浆洗笔挺的黑色教员制服。作为官费师范毕业生，我背负着必须服务满年限的义务，每个月几十圆的俸禄终于能让上毛里的老母亲不必再在春荒时剥松树皮充饥。",
        "然而望着铁轨尽头阴沉的天际线，我心里没有多少安稳的喜悦。那座偏僻山城里的三尺讲台，究竟是我安身立命的归宿，还是另一场更大风暴来临前短暂的驿站？"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "economy": 12,
          "finance": 10,
          "stability": 25,
          "fairness": 10,
          "ruleOfLaw": 10
        }
      },
      "choices": [
        {
          "choiceId": "duty_to_mother_and_pupils",
          "label": "先将首月俸禄规划好寄回上毛里奉养父母，立志在闻庆做一名令山村学童敬畏而受益的严师。",
          "historicalTag": "克己尽责的心态",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 2,
              "interpersonal": 3
            },
            "flagsSet": [
              "dutiful_young_teacher"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_01_mungyeong_teacher",
          "conditionalNext": []
        },
        {
          "choiceId": "restless_ambition_at_station",
          "label": "凝视北上的军列，暗自告诫自己绝不能一辈子困死在深山小学的粉笔灰里。",
          "historicalTag": "不甘蛰伏的野心",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 3,
              "leadership": 2
            },
            "flagsSet": [
              "restless_ambition"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_01_mungyeong_teacher",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch2_01_mungyeong_teacher"
    },
    {
      "eventId": "pch_ch2_01_mungyeong_teacher",
      "presidentId": "park-chung-hee",
      "chapterId": "ch2_colonial",
      "date": {
        "year": 1937,
        "month": 10,
        "day": 15,
        "display": "1937年4月—1939年秋"
      },
      "title": "闻庆下里宿所的铜号声",
      "historicalStatus": "historical",
      "narration": [
        "闻庆四面皆山。我在学校附近的下里租了一间简陋的韩屋单间，墙上挂着一把从师范时代带出来的铜军号和一柄竹剑。每天清晨，我把领扣扣到最上面一颗，迈着标准的军人步伐走进教室。",
        "我对班上那群光着脚板、鼻涕未擦的农家孩子极严，队列不齐、指甲藏泥都要挨训；但每当看到因为交不起几钱月谢金而躲在教室窗外偷听的孩子，我总会在他们身上看见十年前那个走四十里山路的自己，默默替他们垫上欠费，或把自己的便当分出一半。",
        "只是讲台上的空气正一天比一天令人窒息。七月战事一起，总督南次郞推行“内鲜一体”，十月起，每天早会我都必须领着这群连日语都说不利索的朝鲜孩童面向东方背诵《皇国臣民誓词》，稍有差池便会招来日籍校长与郡视学官冷厉的训斥。1938年冬父亲病逝，家中包办婚姻的裂痕也已无法弥合。",
        "傍晚放学后，我常常一个人登上闻庆后山，对着苍茫的暮色吹响军号。号声在空旷的山谷里回荡又消散，我留着略长的头发与视学官顶撞，下班后在酒馆里与三两友人闷头饮酒——在这套严密的殖民等级铁网之下，一个二十二岁的乡村教员连呼吸都觉得逼仄。"
      ],
      "prerequisites": {},
      "effects": {
        "national": {
          "stability": 22,
          "support": 15,
          "fairness": 8,
          "ruleOfLaw": 8
        }
      },
      "choices": [
        {
          "choiceId": "strict_shield_for_students",
          "label": "表面维持无可挑剔的队列与课业纪律让视学官挑不出把柄，私下尽力护住贫困辍学孩童。",
          "historicalTag": "外严内护策略",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 3,
              "politicalSkill": 3,
              "socialInfluence": 2
            },
            "flagsSet": [
              "mungyeong_respected_teacher"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_02_manchuria_crossroads",
          "conditionalNext": []
        },
        {
          "choiceId": "clash_with_inspector_resign",
          "label": "不再掩饰对视学官官僚嘴脸的厌恶，当面顶撞后拂袖辞职，彻底斩断按部就班的教员生涯。",
          "historicalTag": "历史轨迹：决绝辞教",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 4,
              "negotiation": -2
            },
            "flagsSet": [
              "resigned_mungyeong_defiantly"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_02_manchuria_crossroads",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch2_02_manchuria_crossroads"
    },
    {
      "eventId": "pch_ch2_02_manchuria_crossroads",
      "presidentId": "park-chung-hee",
      "chapterId": "ch2_colonial",
      "date": {
        "year": 1939,
        "month": 11,
        "day": 20,
        "display": "1939年冬—1940年春"
      },
      "title": "满洲的信函与讲台的边界",
      "historicalStatus": "divergence_point",
      "narration": [
        "1939年的冬天格外阴冷。总督府刚刚颁布了“创氏改名”的制令，古老的朝鲜姓氏被要求换成日式氏名的通告贴满了面事务所的木墙。离开闻庆教室的我，站在二十二岁的人生岔路口，口袋里只剩下几张薄薄的纸币和一份来自关外的招生简章——新京满洲国陆军军官学校。",
        "当时的满洲，在日本关东军刺刀的笼罩下被包装成所谓“五族协和”的新天地。对于在半岛看不到晋升空间的朝鲜青年而言，那座军校几乎是极少数能直接掌握近代军事指挥学、与日本军官平起平坐受训的通道；大邱师范时代配属将校有川大佐的推荐与超龄特许报考的门路，就摆在眼前。",
        "可我心里同样清楚这意味着什么。跨过鸭绿江穿上那身军服、填上日式通名“高木正雄”，就等于主动踏进了殖民帝国的战争机器。三兄朴相熙在善山得知风声后沉默良久，眼神里满是痛惜与不解——他半生都在与这套体制周旋抗争，而他最疼爱的幼弟，却要拿起这套体制锻造的军刀。",
        "煤油灯芯噼啪作响。窗外是沉沉的殖民地长夜：是背负日后洗刷不清的帝国军人烙印，去交换近代军事力量与出人头地的阶梯；还是撕碎手里的申请书，哪怕终身清贫无闻，也绝不踏入那座军校半步？"
      ],
      "prerequisites": {},
      "effects": {},
      "choices": [
        {
          "choiceId": "enlist_manchuria_academy",
          "label": "签下申请书北上新京：哪怕背负殖民体制的原罪，也要亲手掌握近代军队与组织的力量。",
          "historicalTag": "历史选择：投考满洲军校",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 6,
              "politicalSkill": 3,
              "interpersonal": -2
            },
            "relationships": {
              "park-sang-hee": {
                "trust": -12,
                "affinity": -8
              }
            },
            "flagsSet": [
              "manchuria_academy_enrolled",
              "colonial_military_record"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 6,
              "description": "殖民时期满洲国军与日本陆士的服役档案，将在独立建国后的政坛与大选思想论争中成为反对派持续攻击的历史软肋，但同时为你留下了深厚的“满洲系”军界人脉。",
              "effects": {
                "personal": {
                  "socialInfluence": -3
                },
                "flagsSet": [
                  "historical_chinil_controversy",
                  "manchuria_cadre_network"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch2_03_xinjing_zama",
          "conditionalNext": []
        },
        {
          "choiceId": "reluctant_late_mobilization",
          "label": "拒绝主动立誓效忠，先赴满洲谋求文职实业出路，直至战时兵役紧逼下才被动转入军官受训。",
          "historicalTag": "历史微调：被动卷入军务",
          "prerequisites": {},
          "effects": {
            "personal": {
              "negotiation": 4,
              "politicalSkill": 3,
              "leadership": 2
            },
            "relationships": {
              "park-sang-hee": {
                "trust": -4,
                "affinity": -2
              }
            },
            "flagsSet": [
              "manchuria_academy_enrolled",
              "reluctant_colonial_service"
            ]
          },
          "delayedEffects": [
            {
              "delayEvents": 6,
              "description": "由于并非狂热投效，你在满洲军校系中的核心资历略浅，但战后面对殖民履历质询时承受的道德冲击相对缓和。",
              "effects": {
                "flagsSet": [
                  "mild_colonial_controversy",
                  "manchuria_cadre_network"
                ]
              }
            }
          ],
          "nextEvent": "pch_ch2_03_xinjing_zama",
          "conditionalNext": []
        },
        {
          "choiceId": "stay_mungyeong_teacher",
          "label": "将申请书投入火盆：绝不穿上殖民帝国的军装，留在乡土学堂守住教书育人的底线。",
          "historicalTag": "架空历史分流：闻庆的烛火",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 5,
              "socialInfluence": 3
            },
            "relationships": {
              "park-sang-hee": {
                "trust": 15,
                "affinity": 15
              }
            },
            "flagsSet": [
              "refused_colonial_army",
              "route_rural_educator"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_alt_edu_01_wartime_school",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch2_03_xinjing_zama"
    },
    {
      "eventId": "pch_ch2_03_xinjing_zama",
      "presidentId": "park-chung-hee",
      "chapterId": "ch2_colonial",
      "date": {
        "year": 1942,
        "month": 10,
        "day": 1,
        "display": "1940年4月—1944年4月"
      },
      "title": "新京雪原与座间陆士的沙盘",
      "historicalStatus": "historical",
      "narration": [
        "新京拉拉屯的寒风像刀子一样刮过军官学校的操场。零下三十度的黎明，呵出的白气瞬间在帽檐结成冰霜。在满洲国陆军军官学校预科的两年里，我把大邱师范练就的隐忍推到了极致——内务、战术、剑道、射击，我像一台不知疲倦的发条机器，硬是在日、满、朝各族生徒中以第二期榜首结业，拿到了被保送前往日本本土陆军士官学校本科深造的资格。",
        "1942年秋，我渡海来到神奈川县座间的日本陆军士官学校。太平洋上的战局其实已经开始逆转，但在座间的讲堂与战术沙盘前，我第一次近距离窥见了一个现代总体战国家是如何运转的：参谋本部如何计算钢铁与煤炭产能、如何用五年产业计划调配铁路与港口、如何用自上而下的行政命令把一盘散沙的农业社会拧成工业齿轮。",
        "夜晚擦拭军靴时，一种难以言说的割裂感常常袭上心头。在日籍教官眼里，我是纪律严明、沉默寡言的“高木候补生”；可每当星期日外出，和同样来自朝鲜半岛的同期或前后期生——李翰林、金昌龙等人聚在小饭馆里用母语低声交谈时，大家心照不宣地避开了“为谁而战”的问题。",
        "我冷眼记下了参谋作业本上的每一条动员公式与后勤图表。帝国或许终会倾覆，但这套把弱国变成强悍机器的组织术，已经刻进了我的骨血。"
      ],
      "prerequisites": {
        "allFlags": [
          "manchuria_academy_enrolled"
        ]
      },
      "effects": {
        "national": {
          "economy": 9,
          "finance": 7,
          "stability": 18,
          "support": 10,
          "fairness": 6,
          "ruleOfLaw": 5
        }
      },
      "choices": [
        {
          "choiceId": "absorb_total_war_planning",
          "label": "潜心钻研参谋本部的国家总动员、重工后勤与五年产业规划学，将其视为现代建国的方法论。",
          "historicalTag": "历史深层影响：总体战规划思维",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 5,
              "politicalSkill": 4
            },
            "flagsSet": [
              "zama_planning_mindset"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_04_rehe_collapse",
          "conditionalNext": []
        },
        {
          "choiceId": "cultivate_korean_cadets_bond",
          "label": "在严密监视下悉心凝聚同期与前后期的朝鲜籍军校生，结成守望相助的秘密同乡纽带。",
          "historicalTag": "满洲系军脉凝聚",
          "prerequisites": {},
          "effects": {
            "personal": {
              "interpersonal": 5,
              "negotiation": 3,
              "socialInfluence": 2
            },
            "flagsSet": [
              "deep_manchuria_brotherhood"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_04_rehe_collapse",
          "conditionalNext": []
        },
        {
          "choiceId": "pure_tactical_professionalism",
          "label": "专注于纯粹的步兵与炮兵野战指挥技艺，远离任何政治议论，在乱世中先求自保与专精。",
          "historicalTag": "职业军事技术派",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 6,
              "negotiation": 1
            },
            "flagsSet": [
              "tactical_specialist"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch2_04_rehe_collapse",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch2_04_rehe_collapse"
    },
    {
      "eventId": "pch_ch2_04_rehe_collapse",
      "presidentId": "park-chung-hee",
      "chapterId": "ch2_colonial",
      "date": {
        "year": 1945,
        "month": 8,
        "day": 15,
        "display": "1944年7月—1945年8月"
      },
      "title": "热河群山与八月十五日的杂音",
      "historicalStatus": "historical",
      "narration": [
        "从座间毕业后，我被分配到满洲国军步兵第八团，驻扎在长城沿线荒凉险峻的热河省兴隆一带，军衔从少尉升至中尉，担任团副官。四周是连绵的燕山余脉与抗日游击队出没的沟壑，补给日渐匮乏，军营里的日籍军官眼神一天比一天焦躁，连新补充进来的兵员都带着掩饰不住的厌战与惶恐。",
        "1945年8月上旬，苏军越过边境横扫关东军的消息像野火般在防区蔓延，通讯线路接连中断。直到8月15日正午，团部那台老旧的电子管收音机在一阵刺耳的电流杂音后，传出了日本天皇宣布无条件投降的广播。",
        "那一刻，营房外死一般寂静。曾经不可一世、仿佛永远不会坍塌的殖民大帝国，在短短几分钟的广播里化作了灰烬。有的日本军官瘫坐在泥地上失声痛哭，满洲兵四散奔逃，而我和团里几名朝鲜籍军官站在热河刺眼的骄阳下，望着肩上瞬间失去意义的军衔，心中涌起一阵巨大的荒诞与茫然。",
        "祖国光复了——可我们这群穿着敌国军装站在异乡荒野里的二十八岁青年，该以什么样的面目回到故乡？几天后，我们卸下旧军章，徒步向北平跋涉，加入了那里的韩国光复军第三支队。乱世的第一页刚刚烧尽，而半岛真正的风暴，才刚刚在三八线的两侧酝酿。"
      ],
      "prerequisites": {
        "allFlags": [
          "manchuria_academy_enrolled"
        ]
      },
      "effects": {
        "national": {
          "economy": 14,
          "finance": 10,
          "stability": 15,
          "support": 55,
          "diplomacy": 30,
          "fairness": 20,
          "ruleOfLaw": 18
        }
      },
      "choices": [
        {
          "choiceId": "organize_kLA_beiping_unit",
          "label": "在北平光复军第三支队潜心整训溃散的韩籍青年官兵，维持严明军纪，等待乘船归国报效。",
          "historicalTag": "历史轨迹：北平光复军整训",
          "prerequisites": {},
          "effects": {
            "personal": {
              "leadership": 4,
              "interpersonal": 3,
              "socialInfluence": 2
            },
            "flagsSet": [
              "beiping_kla_service"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_01_return_and_october",
          "conditionalNext": []
        },
        {
          "choiceId": "reflect_on_collapsed_empire",
          "label": "在等待遣返的数月里冷眼观察国共内战前夕的华北乱局与美苏动向，提前推演半岛未来的分裂危机。",
          "historicalTag": "地缘政治警觉",
          "prerequisites": {},
          "effects": {
            "personal": {
              "politicalSkill": 5,
              "negotiation": 2
            },
            "flagsSet": [
              "cold_war_early_awareness"
            ]
          },
          "delayedEffects": [],
          "nextEvent": "pch_ch3_01_return_and_october",
          "conditionalNext": []
        }
      ],
      "nextEvent": "pch_ch3_01_return_and_october"
    }
  ]
};
