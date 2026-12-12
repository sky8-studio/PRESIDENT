(() => {
  const script=window.PresidentStory1961;
  const event=id=>script.events.find(item=>item.eventId===id);
  const choice=(eventId,id)=>event(eventId).choices.find(item=>item.choiceId===id);
  const setChoice=(eventId,id,label,tag,patch={})=>{const item=choice(eventId,id);item.label=label;item.historicalTag=tag;Object.assign(item,patch)};
  const addDelay=(item,description,effects)=>{item.delayedEffects=[{delayEvents:2,description,effects}]};
  const addEffects=(item,{personal,national,relationships,flagsSet,delayed})=>{
    item.effects=item.effects||{};
    item.effects.personal={...(item.effects.personal||{}),...personal};
    item.effects.national={...(item.effects.national||{}),...national};
    item.effects.relationships={...(item.effects.relationships||{}),...relationships};
    item.effects.flagsSet=[...new Set([...(item.effects.flagsSet||[]),...flagsSet])];
    if(delayed)addDelay(item,delayed.description,delayed.effects);
  };
  const labels={
    form_sindangdong_coup_hq:['在四月革命后的政治动荡中，与少壮派军官秘密讨论以非常手段改变政府，承担破坏宪政秩序的重大风险。','密谋政变：高风险政治选择'],
    court_chang_do_young_ambiguity:['尝试争取陆军参谋总长张都映的支持，判断军队高层是否愿意接受政治变局。','争取高级将领支持'],
    confront_mps_personally:['选择强硬推进，要求支持者继续行动；军中声望可能上升，但文官政府与社会的信任会受损。','强硬推进'],
    stall_chang_on_telephone:['争取与张都映继续沟通，为政治协商留出时间；若沟通失败，支持者可能认为你优柔寡断。','争取协商时间'],
    scramble_partial_delay:['承认内部意见分裂，暂停推进并重新评估局势；准备不足会削弱同僚对你的信任。','暂停并重新评估'],
    walk_into_fire_cross_bridge:['以强制方式突破文官政府的阻拦，试图迅速确立新权力中心；军事冲突、伤亡与合法性危机可能扩大。','强制升级：高风险'],
    psychological_parley_at_bridge:['要求各方克制并展开政治谈判，争取减少伤亡；此选项要求足够的谈判能力。','谈判降级'],
    abort_coup_at_han_river:['停止政变并接受依法调查，优先避免军队内部流血；个人前途与同僚关系可能因此受损。','架空分流：停止政变'],
    elevate_chang_and_plead_yun:['寻求尹潽善总统留任，并让张都映参与过渡安排；以制度妥协降低冲突，但可能限制自身权力。','文官协商与权力妥协'],
    secret_manchuria_envoy_to_lee:['依靠既有人际关系争取军方高层暂缓对抗；这会强化私人关系在政治决策中的影响。','人际关系斡旋'],
    hardline_depose_president_defy_us:['拒绝妥协并单方面主张最高权力；这会严重损害宪政合法性、民众支持与国际关系。','强硬越权：极高风险'],
    approve_chun_parade_and_cabinet_resign:['允许军校生参与公开政治表态，并继续推动权力交接；军队政治化风险随之上升。','扩大军队政治影响'],
    forbid_cadet_politics_rely_on_diplomacy:['禁止军校生介入政治，提出恢复文官治理的承诺并争取外部支持；需要承受军内不满并兑现承诺。','克制并承诺文官治理'],
    brute_force_crush_all_resistance:['拒绝政治协商并威胁扩大军事对抗；可能短期获得服从，也可能造成失控、国际孤立和严重社会伤害。','以威胁压制反对：高风险'],
    purge_chang_empower_kcia_and_chun:['以政治清洗排除张都映派系，并建立权力集中的情报机关；短期稳定可能上升，法治和公民权利将承受长期代价。','集中权力与扩大情报机关'],
    retire_chang_softly_limit_kcia:['允许张都映退出政治，并以法律限制情报机关权限；这有助于法治与外部信任，但会引发强硬派不满。','限制情报权与制度约束']
  };
  const phaseEvents=['pch_ch4_01_eve_of_may16','pch_ch4_02_han_river_bridge','pch_ch4_03_blue_house_and_us_standoff','pch_ch4_04_first_army_and_kma_parade'];
  phaseEvents.forEach((id,index)=>{const item=event(id);item.eventMode='major';item.majorEventId='may16_1961';item.majorPhase=index+1;});
  const april=event('pch_ch3_05_april_revolution');
  april.title='四月革命后的抉择';
  april.narration=['1960年春，学生运动与社会抗议推动第一共和国结束。尹潽善与张勉领导的第二共和国成立，民主政治空间扩大，但新政府很快面对经济困难、党内分歧与持续的社会动荡。','我在军中看到改革呼声与文官政府之间的紧张不断加深。围绕军队人事与责任的争论，也使我和金钟泌等军官对未来道路产生不同判断。','到了1960年秋，我开始面对一个越过宪政边界的选择：继续寻求制度内改革，还是支持以非常手段改变政府。','以下第一人称心理与人物互动是游戏演绎。事件不呈现政变的部署、路线、目标或执行方法。'];
  event('pch_ch4_05_scnr_and_kcia').nextEvent=null;
  event('pch_ch4_05_scnr_and_kcia').eventMode='major-aftermath';
  const safeText={
    pch_ch4_01_eve_of_may16:{narration:['1961年5月15日晚，军中关于以非常手段改变政府的计划已经泄露。陆军高层获悉消息，首都的政治局势迅速紧张。','我抵达临时议事地点时，支持者意见分裂：有人主张继续，有人要求暂停。金钟泌和其他同僚都在等待我的决定。','陆英修担心局势演变为军队内部冲突，也忧虑文官政府和宪政秩序被推翻。','我必须决定继续强硬推进、争取政治协商时间，或承认准备不足并暂停行动。']},
    pch_ch4_02_han_river_bridge:{narration:['5月16日凌晨，支持政变的一方与忠于合法政府的力量在汉江一带发生对峙，局势随时可能升级。','此刻不仅是力量对比的考验，也意味着以强制方式改变政府将直接冲击共和国的宪政秩序。','我此前积累的谈判能力、军中关系与民众支持，会影响各方是否愿意克制；若继续强压，伤亡与政治创伤可能扩大。','我可以选择升级对抗、尝试降级谈判，或停止政变并接受调查。']},
    pch_ch4_03_blue_house_and_us_standoff:{narration:['5月16日上午，文官政府的权力交接陷入不确定。尹潽善总统、张勉内阁、军方领导人与美国代表各自面对不同的制度与政治判断。','争论集中在合法政府是否继续履职、临时军事委员会的权力边界，以及冲突是否会扩大。','我可以寻求尹潽善与张都映参与过渡安排，依靠既有人际关系争取克制，或拒绝妥协并单方面取得最高权力。','每种选择都会改变人物关系、民众支持与外部信任，也会影响政变是否能够维持。']},
    pch_ch4_04_first_army_and_kma_parade:{narration:['5月17日至18日，政变后的权力仍未稳固。文官政府、军方高层、民众与美国政府对新当局的态度都影响局势。','全斗焕提出让军校学生参与公开政治表态。这个建议可能增强政变支持者的信心，也会冲击军队职业中立。','我必须决定是否扩大军队在政治中的角色，还是阻止军校生参与政治并承诺恢复文官治理。也可以用强硬威胁压制反对，但社会伤害与失败风险都会显著增加。']},
    pch_ch4_05_scnr_and_kcia:{narration:['政变成功后，军事革命委员会改组为国家重建最高会议，开始接管国家治理。社会对新当局既有结束混乱的期待，也有对军方掌权和公民权利受损的担忧。','张都映与政变核心之间的权力竞争逐渐公开。金钟泌提出建立中央情报部，围绕情报机关的权限、监督与政治用途产生争议。','我可以选择集中权力并扩大情报机关的职能，或限制其权限并接受制度监督。两种选择会改变权力结构，并进入不同的后续剧情。']},
    pch_end_coup_failed:{narration:['由于政治支持不足、文官政府和军方高层拒绝接受政变，5月16日的权力行动以失败告终。尹潽善总统与张勉内阁恢复执政，朴正熙被捕并接受审判。','失败避免了更大范围的武装冲突，但军政关系、公众信任与个人前途都留下深刻创伤。此路线在此结束，不会接回朴正熙的真实总统生涯。']}
  };
  for(const [id,text] of Object.entries(safeText)){event(id).narration=text.narration;}
  for(const [id,[label,tag]] of Object.entries(labels)){
    const owners=script.events.filter(item=>item.choices.some(option=>option.choiceId===id));
    if(owners.length){const item=owners[0],option=item.choices.find(option=>option.choiceId===id);option.label=label;option.historicalTag=tag;}
  }
  setChoice('pch_ch4_02_han_river_bridge','abort_coup_at_han_river',labels.abort_coup_at_han_river[0],labels.abort_coup_at_han_river[1],{majorOutcome:'constitutional_withdrawal',nextEvent:'pch_alt_const_01_aftermath_inquiry'});
  const ch1=event('pch_ch4_01_eve_of_may16');
  addEffects(choice(ch1.eventId,'confront_mps_personally'),{personal:{leadership:0},national:{ruleOfLaw:-2},relationships:{'yun-bo-seon':{trust:-4,affinity:-3}},flagsSet:['political_cohesion_claimed'],delayed:{description:'强硬姿态短期鼓舞了支持者，也加深了文官阵营对越权的疑虑。',effects:{national:{support:-2},relationships:{'yun-bo-seon':{trust:-2,affinity:-2}}}}});
  addEffects(choice(ch1.eventId,'stall_chang_on_telephone'),{personal:{negotiation:0},national:{stability:1},relationships:{'chang-do-young':{trust:0,affinity:0}},flagsSet:['chang_contact_open'],delayed:{description:'暂缓升级为沟通留下空间，但同僚会观察谈判能否兑现。',effects:{personal:{politicalSkill:1},relationships:{'chang-do-young':{trust:2,affinity:1}}}}});
  addEffects(choice(ch1.eventId,'scramble_partial_delay'),{personal:{discipline:-1},national:{stability:-2},relationships:{'kim-jong-pil':{trust:0,affinity:0}},flagsSet:['coup_disorganized_start'],delayed:{description:'准备失当会持续削弱团队对决策的信心。',effects:{personal:{leadership:-1},relationships:{'kim-jong-pil':{trust:-2,affinity:-1}}}}});
  const bridge=event('pch_ch4_02_han_river_bridge');
  addEffects(choice(bridge.eventId,'walk_into_fire_cross_bridge'),{personal:{leadership:0},national:{stability:-2,support:-2},relationships:{'chang-do-young':{trust:-4,affinity:-4}},flagsSet:['may16_coup_executed','coup_force_escalation'],delayed:{description:'强制升级扩大了制度冲突，社会对新当局的疑虑将在后续继续累积。',effects:{national:{ruleOfLaw:-4,diplomacy:-2},relationships:{'us-envoy':{trust:-3,affinity:-3}}}}});
  addEffects(choice(bridge.eventId,'psychological_parley_at_bridge'),{personal:{negotiation:0},national:{stability:1,ruleOfLaw:1},relationships:{'chang-do-young':{trust:2,affinity:2},'us-envoy':{trust:2,affinity:1}},flagsSet:['may16_coup_executed','bridge_negotiated'],delayed:{description:'克制降低了眼前冲突，但仍无法消除政变对宪政秩序造成的损害。',effects:{national:{support:2},relationships:{'yuk-young-soo':{trust:2,affinity:2}}}}});
  addEffects(choice(bridge.eventId,'abort_coup_at_han_river'),{personal:{leadership:0},national:{stability:2,ruleOfLaw:4,support:2},relationships:{'baek-seon-yeop':{trust:5,affinity:4}},flagsSet:['may16_aborted','route_constitutional_soldier'],delayed:{description:'停止政变减少了冲突，但军中支持者对你的信任会出现分化。',effects:{personal:{socialInfluence:-1},relationships:{'kim-jong-pil':{trust:-5,affinity:-4}}}}});
  const political=event('pch_ch4_03_blue_house_and_us_standoff');
  addEffects(choice(political.eventId,'elevate_chang_and_plead_yun'),{personal:{politicalSkill:0},national:{stability:1},relationships:{'yun-bo-seon':{trust:0,affinity:0}},flagsSet:['civilian_compromise','chang_installed_figurehead'],delayed:{description:'权力妥协缓和了短期对抗，但过渡安排的合法性仍受到质疑。',effects:{national:{ruleOfLaw:2,support:1},relationships:{'chang-do-young':{trust:2,affinity:1}}}}});
  addEffects(choice(political.eventId,'secret_manchuria_envoy_to_lee'),{personal:{negotiation:0},national:{stability:2},relationships:{'baek-seon-yeop':{trust:3,affinity:2}},flagsSet:['first_army_pacified_by_ties'],delayed:{description:'通过私人关系达成的克制能降低眼前风险，却加深政治对个人网络的依赖。',effects:{national:{ruleOfLaw:-1},relationships:{'chang-do-young':{trust:1,affinity:1}}}}});
  addEffects(choice(political.eventId,'hardline_depose_president_defy_us'),{personal:{politicalSkill:0},national:{stability:-2,ruleOfLaw:-2},relationships:{'yun-bo-seon':{trust:-2,affinity:-2}},flagsSet:['coup_reckless_overreach'],delayed:{description:'单方面扩大权力会削弱外部信任，并使军政冲突更难降级。',effects:{national:{diplomacy:-3,support:-2},relationships:{'us-envoy':{trust:-3,affinity:-3}}}}});
  const final=event('pch_ch4_04_first_army_and_kma_parade');
  addEffects(choice(final.eventId,'approve_chun_parade_and_cabinet_resign'),{personal:{leadership:0},national:{ruleOfLaw:-1},relationships:{'yun-bo-seon':{trust:-2,affinity:-2}},flagsSet:['coup_succeeded_decisively'],delayed:{description:'让军校生介入政治可能形成长期军内派系影响。',effects:{flagsSet:['hanahoe_growing_in_army'],national:{ruleOfLaw:-2}}}});
  addEffects(choice(final.eventId,'forbid_cadet_politics_rely_on_diplomacy'),{personal:{negotiation:0},national:{ruleOfLaw:1,support:1},relationships:{'baek-seon-yeop':{trust:2,affinity:2}},flagsSet:['coup_succeeded_restrained','kma_kept_apolitical'],delayed:{description:'限制军队政治化提升制度信任，但必须兑现恢复文官治理的承诺。',effects:{national:{support:2},relationships:{'chun-doo-hwan':{trust:-2,affinity:-2}}}}});
  addEffects(choice(final.eventId,'brute_force_crush_all_resistance'),{personal:{leadership:0},national:{ruleOfLaw:-2,support:-2},relationships:{'chang-do-young':{trust:-3,affinity:-3}},flagsSet:['coup_succeeded_bloody'],delayed:{description:'威胁升级即使暂时得手，也会留下社会创伤并侵蚀执政合法性。',effects:{national:{diplomacy:-3,ruleOfLaw:-3},relationships:{'us-envoy':{trust:-3,affinity:-3}}}}});
  const scnr=event('pch_ch4_05_scnr_and_kcia');
  const historicalRoute=choice(scnr.eventId,'purge_chang_empower_kcia_and_chun');historicalRoute.nextEvent='pch_ch4_06_chaebol_bargain';historicalRoute.effects.flagsSet=[...new Set([...(historicalRoute.effects.flagsSet||[]),'scnr_chairman_consolidated'])];
  choice(scnr.eventId,'retire_chang_softly_limit_kcia').nextEvent='pch_alt_postcoup_oversight';
  const makeChoice=(id,label,tag,next,effects,delayed)=>({choiceId:id,label,historicalTag:tag,prerequisites:{},effects,immediateEffects:{summary:tag},delayedEffects:[{delayEvents:2,description:delayed.description,effects:delayed.effects}],nextEvent:next,conditionalNext:[]});
  const makeEvent=(id,title,date,narration,choices=[],status='divergence_point',mode='story')=>({eventId:id,presidentId:'park-chung-hee',chapterId:'ch4_coup_transition',date:{year:date[0],month:date[1],day:date[2],display:date[3]},title,historicalStatus:status,eventMode:mode,narration,prerequisites:{},effects:{},choices,nextEvent:null});
  const ending=(id,title,date,narration)=>makeEvent(id,title,date,narration,[],'ending','ending');
  const endEvents=[
    ending('pch_end_constitutional_service','架空结局：宪政军人的归途',[1961,8,1,'1961年夏'],['调查确认政变准备造成严重制度危机。你接受纪律处分并退出政治活动，军队重新宣示服从文官政府。此后的人生不再进入真实历史中的总统路线。']),
    ending('pch_end_constitutional_retirement','架空结局：辞职后的公共生活',[1961,8,15,'1961年夏'],['你选择退出现役并接受公开审查。政坛仍有争议，但军队没有继续介入政府更替。朴正熙的人生由此走入一条独立的文官社会路线。']),
    ending('pch_end_restrained_transfer','架空结局：限期交还文官政府',[1963,1,1,'架空路线 · 1963年'],['新当局履行恢复文官治理的承诺，权力通过政治程序移交。军方保持职业中立，朴正熙没有沿真实历史路线成为总统。']),
    ending('pch_end_restrained_council','架空结局：承诺延期与信任折损',[1963,7,1,'架空路线 · 1963年'],['过渡委员会延长任期，民众和议会对军方承诺失去信心。政府仍避免公开大规模冲突，但政权合法性持续受损。']),
    ending('pch_end_coercive_oversight','架空结局：强势执政下的制度约束',[1963,1,1,'架空路线 · 1963年'],['面对持续争议，你接受独立监督并为权力设定期限。强制夺权造成的伤害无法消除，但新的制度约束阻止情报与安全机关不受控制地扩张。']),
    ending('pch_end_coercive_emergency','架空结局：紧急权力的长期代价',[1963,7,1,'架空路线 · 1963年'],['紧急权力被不断延长，反对声音与公民权利受到压制。短期秩序以社会信任和法治为代价，朴正熙的执政合法性陷入长期危机。']),
    ending('pch_end_fragile_compromise','架空结局：脆弱的政治妥协',[1962,6,1,'架空路线 · 1962年'],['军方与文官政治力量在反复谈判后达成有限妥协。新秩序没有稳定的民意基础，任何一方都必须持续让步以避免冲突重燃。']),
    ending('pch_end_fragile_breakdown','架空结局：失衡的过渡政府',[1962,6,15,'架空路线 · 1962年'],['政治妥协未能维持，政府陷入反复更迭与信任危机。政变者失去稳定控制，文官制度也未能立即恢复常态。']),
    ending('pch_end_unchecked_state','架空结局：不受约束的安全国家',[1963,7,1,'架空路线 · 1963年'],['情报机关在没有有效监督的情况下扩张。国家动员能力增强，但政治监控、权利侵害与官僚腐败不断侵蚀社会信任。']),
    ending('pch_end_limited_rule','架空结局：受监督的军政过渡',[1963,3,1,'架空路线 · 1963年'],['情报机关被置于法律和议会监督下，张都映派系退出政治。军方仍掌握过渡权力，但政府明确设置权限边界与交还权力的期限。']),
    ending('pch_end_early_transfer','架空结局：提前恢复文官治理',[1963,1,1,'架空路线 · 1963年'],['你兑现政治承诺，支持尽早举行文官政府交接。政变造成的制度损害仍需修复，但军方权力没有成为常态。']),
    ending('pch_end_prolonged_council','架空结局：过渡委员会延期执政',[1963,9,1,'架空路线 · 1963年'],['委员会以安全和经济转型为由延长任期，逐渐失去社会信任。恢复文官治理的承诺变得遥远，政权开始面对更强烈的反对。'])
  ];
  const routeEvents=[
    makeEvent('pch_alt_const_01_inquiry','架空路线：停止政变后的调查与责任',[1961,5,19,'1961年5月19日 · 架空路线'],['停止政变后，文官政府要求公开说明军方越权的原因和责任。张都映、尹潽善与军中同僚对调查范围有不同意见。','你必须选择接受公开调查并承担处分，或争取有限审查以避免军队再次分裂。此选择不会接回朴正熙的真实总统路线。'],[
      makeChoice('public_civilian_inquiry','接受文官主导的公开调查，承认政变计划破坏宪政秩序。','公开承担责任','pch_end_constitutional_retirement',{personal:{judgment:5,leadership:-3},national:{ruleOfLaw:8,stability:-2,support:4},relationships:{'yun-bo-seon':{trust:10,affinity:8},'baek-seon-yeop':{trust:4,affinity:4}},flagsSet:['public_inquiry_accepted']},{description:'公开承担责任改善法治信任，但个人政治影响力下降。',effects:{national:{support:2},personal:{socialInfluence:-2}}}),
      makeChoice('limited_military_review','接受军纪审查并退出政治协商，优先避免扩大军中对立。','有限审查与退出现役','pch_end_constitutional_service',{personal:{negotiation:4,leadership:-2},national:{stability:3,ruleOfLaw:3},relationships:{'baek-seon-yeop':{trust:8,affinity:6},'kim-jong-pil':{trust:-5,affinity:-4}},flagsSet:['military_review_accepted']},{description:'军内秩序有所恢复，但公众仍质疑调查是否充分。',effects:{national:{support:-2,ruleOfLaw:-1}}})
    ]),
    makeEvent('pch_alt_restrained_01_transition','架空路线：克制成功后的过渡承诺',[1961,7,1,'1961年夏 · 架空路线'],['政变取得优势，但你曾承诺限制军队政治化。议会、民众和军中支持者都在观察承诺是否兑现。','你可以公开设定交还权力的时间表，或以国家重建为由延长过渡。两种选择都将形成独立的架空结局。'],[
      makeChoice('publish_transition_timetable','公布可监督的权力移交时间表，接受议会与社会监督。','兑现文官治理承诺','pch_end_restrained_transfer',{personal:{negotiation:5,politicalSkill:2},national:{ruleOfLaw:6,diplomacy:4,support:5,stability:-1},relationships:{'us-envoy':{trust:6,affinity:5},'baek-seon-yeop':{trust:2,affinity:2}},flagsSet:['transition_timetable_published']},{description:'兑现承诺提升外部与民众信任，也会引发部分军中强硬派不满。',effects:{relationships:{'kim-jong-pil':{trust:-3,affinity:-2}},national:{stability:-1}}}),
      makeChoice('extend_reconstruction_council','以重建尚未完成为由延长委员会任期，承诺稍后再讨论移交。','延期过渡','pch_end_restrained_council',{personal:{leadership:4,negotiation:-2},national:{stability:3,ruleOfLaw:-4,support:-3},relationships:{'kim-jong-pil':{trust:4,affinity:3},'yun-bo-seon':{trust:-4,affinity:-4}},flagsSet:['transition_delayed']},{description:'延期暂时巩固内部权力，却削弱制度承诺的可信度。',effects:{national:{support:-3,ruleOfLaw:-2}}})
    ]),
    makeEvent('pch_alt_coercive_01_emergency','架空路线：强制成功后的权力边界',[1961,7,15,'1961年夏 · 架空路线'],['强硬路线暂时压住反对，但冲突和权利损害扩大。政府面临恢复社会信任还是延长紧急权力的抉择。','这条路线不回归真实历史；其结局取决于你是否愿意限制自己建立的非常权力。'],[
      makeChoice('subject_security_to_court','设立独立审查和法律救济，限制安全机关的权限。','以法律约束强制权力','pch_end_coercive_oversight',{personal:{judgment:5,negotiation:2},national:{ruleOfLaw:8,support:3,diplomacy:2},relationships:{'baek-seon-yeop':{trust:3,affinity:3},'us-envoy':{trust:5,affinity:4}},flagsSet:['security_oversight_created']},{description:'监督制度逐渐建立，但此前伤亡与越权造成的信任损害仍会延续。',effects:{national:{support:1,ruleOfLaw:1}}}),
      makeChoice('maintain_emergency_authority','保留宽泛紧急权力，将秩序置于权利保障之前。','延长紧急权力','pch_end_coercive_emergency',{personal:{leadership:3,politicalSkill:2},national:{stability:4,ruleOfLaw:-8,support:-5,diplomacy:-3},relationships:{'yun-bo-seon':{trust:-5,affinity:-5},'us-envoy':{trust:-4,affinity:-4}},flagsSet:['emergency_authority_extended']},{description:'短期控制增强，权利侵害与外部孤立会持续积累。',effects:{national:{ruleOfLaw:-3,diplomacy:-2,support:-2}}})
    ]),
    makeEvent('pch_alt_fragile_01_standoff','架空路线：脆弱成功与政治僵局',[1961,6,1,'1961年夏 · 架空路线'],['政变者暂时控制政府，但此前积累的失信、军内分歧和对外疑虑使新秩序并不稳固。','你可以扩大政治协商，也可以以更强控制压住反对。无论选择哪条路，故事都留在本架空分支。'],[
      makeChoice('negotiate_broad_civilian_compact','与文官政治力量谈判，接受有约束力的共同治理安排。','扩大政治妥协','pch_end_fragile_compromise',{personal:{negotiation:5,interpersonal:3},national:{stability:3,ruleOfLaw:3,support:4},relationships:{'yun-bo-seon':{trust:5,affinity:4},'chang-do-young':{trust:3,affinity:3}},flagsSet:['civilian_compact_negotiated']},{description:'协商缓和冲突，但新政府需要持续兑现权力分享。',effects:{national:{stability:1,support:1}}}),
      makeChoice('centralize_before_negotiating','在谈判前先集中行政权力，以秩序为由压缩反对意见。','先集中权力','pch_end_fragile_breakdown',{personal:{leadership:3,negotiation:-3},national:{stability:2,ruleOfLaw:-5,support:-4},relationships:{'chang-do-young':{trust:-5,affinity:-5},'us-envoy':{trust:-3,affinity:-3}},flagsSet:['fragile_authority_centralized']},{description:'反对力量被压制一时，但互信进一步下降，过渡结构更容易崩解。',effects:{national:{support:-3,stability:-2}}})
    ]),
    makeEvent('pch_alt_postcoup_unchecked','架空路线：情报权力与法治边界',[1961,8,1,'1961年夏 · 架空路线'],['你选择集中情报权力后，最高会议内部出现争论：效率是否可以成为不受监督的理由？','你可以为情报机关设置外部审查，或允许其继续扩大职能。该分支不会接回真实历史事件树。'],[
      makeChoice('create_independent_intelligence_review','设置独立监督、申诉渠道和明确权限边界。','补设制度监督','pch_end_limited_rule',{personal:{judgment:4,politicalSkill:2},national:{ruleOfLaw:6,support:2,diplomacy:2},relationships:{'baek-seon-yeop':{trust:3,affinity:3}},flagsSet:['intelligence_review_added']},{description:'迟来的监督缓和权利侵害，但此前权力扩张的影响仍留在制度中。',effects:{national:{ruleOfLaw:2,support:1}}}),
      makeChoice('keep_intelligence_above_ministries','维持情报机关的广泛权限，要求各部门服从安全优先原则。','维持不受约束的权限','pch_end_unchecked_state',{personal:{leadership:3,politicalSkill:3},national:{stability:4,ruleOfLaw:-7,support:-4},relationships:{'yun-bo-seon':{trust:-5,affinity:-5},'us-envoy':{trust:-4,affinity:-4}},flagsSet:['intelligence_power_unchecked']},{description:'行政控制暂时增强，监督缺失使越权和公众不信任继续增加。',effects:{national:{ruleOfLaw:-4,support:-3}}})
    ]),
    makeEvent('pch_alt_postcoup_oversight','架空路线：恢复文官治理的时间表',[1961,8,1,'1961年夏 · 架空路线'],['你选择限制情报机关权限，接下来必须决定如何处理国家重建最高会议的过渡权力。','同僚要求延长军方主导，文官力量则要求尽快恢复宪政秩序。你需要给出可执行的政治承诺，但不涉及现实行动方案。'],[
      makeChoice('commit_early_civilian_return','设定早期恢复文官治理的明确期限，并接受公共监督。','明确限期移交','pch_end_early_transfer',{personal:{negotiation:4,judgment:3},national:{ruleOfLaw:6,diplomacy:3,support:4,stability:-1},relationships:{'yun-bo-seon':{trust:5,affinity:4},'us-envoy':{trust:4,affinity:4}},flagsSet:['civilian_return_timetable']},{description:'权力移交承诺增加信任，但军内支持者对退出政治感到不满。',effects:{relationships:{'kim-jong-pil':{trust:-3,affinity:-2}}}}),
      makeChoice('extend_council_under_oversight','保留过渡委员会，但接受更严格的法律与议会监督。','监督下延长过渡','pch_end_prolonged_council',{personal:{politicalSkill:3,negotiation:2},national:{stability:2,ruleOfLaw:2,support:-2},relationships:{'baek-seon-yeop':{trust:3,affinity:3},'yun-bo-seon':{trust:-2,affinity:-2}},flagsSet:['council_extended_under_review']},{description:'监督降低越权风险，但延期仍损害文官政治的信任。',effects:{national:{support:-2,stability:-1}}})
    ])
  ];
  for(const episode of routeEvents)script.events.push(episode);
  script.events.push(...endEvents);
  script.majorEventSchemaVersion=1;
  script.majorEvents=[{
    majorEventId:'may16_1961',title:'1961年5·16政变',eventMode:'major',trigger:{eventId:'pch_ch4_01_eve_of_may16',allFlags:['coup_plot_initiated']},
    phaseEventIds:phaseEvents,resolutionEventId:'pch_ch4_04_first_army_and_kma_parade',score:{minimum:0,maximum:100,factors:[
      {scope:'personal',key:'leadership',weight:.15},{scope:'personal',key:'politicalSkill',weight:.18},{scope:'personal',key:'negotiation',weight:.15},{scope:'personal',key:'socialInfluence',weight:.08},
      {scope:'national',key:'stability',weight:.10},{scope:'national',key:'support',weight:.08},{scope:'national',key:'diplomacy',weight:.10},{scope:'national',key:'rights',weight:.06},
      {scope:'relationship',npcId:'kim-jong-pil',key:'trust',weight:.03},{scope:'relationship',npcId:'chang-do-young',key:'trust',weight:.025},{scope:'relationship',npcId:'yun-bo-seon',key:'trust',weight:.015},{scope:'relationship',npcId:'us-envoy',key:'trust',weight:.03}
    ],flagModifiers:[{flag:'coup_core_prepared',delta:4},{flag:'chang_pre_softened',delta:4},{flag:'manchuria_cadre_network',delta:3},{flag:'first_army_pacified_by_ties',delta:4},{flag:'coup_disorganized_start',delta:-7},{flag:'coup_reckless_overreach',delta:-10}]},
    outcomes:[
      {resultId:'constitutional_withdrawal',type:'alternate',label:'停止政变并进入宪政调查路线',when:{allFlags:['may16_aborted']},followUpEvent:'pch_alt_const_01_aftermath_inquiry',setFlags:['may16_result_withdrawal']},
      {resultId:'failed',type:'failure',label:'政变失败',when:{allFlags:['coup_disorganized_start','coup_reckless_overreach']},followUpEvent:'pch_end_coup_failed',setFlags:['may16_result_failed'],clearFlags:['coup_succeeded_decisively','coup_succeeded_restrained','coup_succeeded_bloody']},
      {resultId:'failed_low_support',type:'failure',label:'支持与关系不足，政变失败',when:{maxScore:32},followUpEvent:'pch_end_coup_failed',setFlags:['may16_result_failed'],clearFlags:['coup_succeeded_decisively','coup_succeeded_restrained','coup_succeeded_bloody']},
      {resultId:'restrained_success',type:'success_restrained',label:'克制路线取得有限成功',when:{choiceIds:['forbid_cadet_politics_rely_on_diplomacy'],minScore:33},followUpEvent:'pch_alt_restrained_01_transition',setFlags:['may16_result_restrained','coup_succeeded_restrained']},
      {resultId:'coercive_success',type:'success_coercive',label:'强制路线暂时得手，代价沉重',when:{choiceIds:['brute_force_crush_all_resistance'],minScore:56,allFlags:['first_army_pacified_by_ties']},followUpEvent:'pch_alt_coercive_01_emergency',setFlags:['may16_result_coercive','coup_succeeded_bloody']},
      {resultId:'decisive_success',type:'success_decisive',label:'政治联盟稳固，政变取得决定性成功',when:{choiceIds:['approve_chun_parade_and_cabinet_resign'],minScore:40},followUpEvent:'pch_ch4_05_scnr_and_kcia',setFlags:['may16_result_decisive','coup_succeeded_decisively']},
      {resultId:'fragile_success',type:'success_fragile',label:'政变暂时成功，但新政权基础脆弱',when:{minScore:33},followUpEvent:'pch_alt_fragile_01_standoff',setFlags:['may16_result_fragile']},
      {resultId:'failed_default',type:'failure',label:'政治支持崩解，政变失败',when:{default:true},followUpEvent:'pch_end_coup_failed',setFlags:['may16_result_failed'],clearFlags:['coup_succeeded_decisively','coup_succeeded_restrained','coup_succeeded_bloody']}
    ]
  }];
})();
