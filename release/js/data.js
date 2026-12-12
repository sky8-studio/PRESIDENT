window.PRESIDENT_VERSION = '0.9.0';
window.PresidentData = (() => {
  const people = [
    ['李承晚','Syngman Rhee','1875–1965','正式总统','首任大韩民国总统；本人物剧本尚未开放。'],
    ['尹潽善','Yun Posun','1897–1990','正式总统','第二共和国总统；本人物剧本尚未开放。'],
    ['朴正熙','Park Chung-hee','1917–1979','正式总统','剧本覆盖1917—1981年分支结局；1982年后的剧情仍在制作。'],
    ['崔圭夏','Choi Kyu-hah','1919–2006','正式总统','本人物剧本尚未开放。'],
    ['全斗焕','Chun Doo-hwan','1931–2021','正式总统','本人物剧本尚未开放。'],
    ['卢泰愚','Roh Tae-woo','1932–2021','正式总统','本人物剧本尚未开放。'],
    ['金泳三','Kim Young-sam','1927–2015','正式总统','本人物剧本尚未开放。'],
    ['金大中','Kim Dae-jung','1924–2009','正式总统','本人物剧本尚未开放。'],
    ['卢武铉','Roh Moo-hyun','1946–2009','正式总统','本人物剧本尚未开放。'],
    ['李明博','Lee Myung-bak','1941–2022','正式总统','本人物剧本尚未开放。'],
    ['朴槿惠','Park Geun-hye','1952–','正式总统','本人物剧本尚未开放。'],
    ['文在寅','Moon Jae-in','1953–','正式总统','本人物剧本尚未开放。'],
    ['尹锡悦','Yoon Suk Yeol','1960–','正式总统','本人物剧本尚未开放。'],
    ['李在明','Lee Jae-myung','1964–','正式总统','本人物剧本尚未开放。']
  ].map(([name,en,life,office,bio])=>({name,en,life,office,bio,playable:name==='朴正熙'}));
  const stats = [
    ['economy','经济发展'],['treasury','财政资源'],['stability','社会稳定'],['support','民众支持'],['diplomacy','对外关系'],['equity','社会公平'],['rights','法治与权利']
  ];
  const chapters=[...PresidentStory.chapters,...PresidentStory1961.chapters,...PresidentStoryContinuation.chapters,...PresidentStory1971_1978.chapters,...PresidentStory1979_1980.chapters,...PresidentStoryAlternateRoutes.chapters];
  const chapterById=Object.fromEntries(chapters.map(chapter=>[chapter.chapterId,chapter]));
  const npcs=[...([...PresidentStory.npcs,...PresidentStory1961.npcs,...PresidentStoryContinuation.npcs,...PresidentStory1971_1978.npcs,...PresidentStory1979_1980.npcs,...PresidentStoryAlternateRoutes.npcs].reduce((map,npc)=>{if(!map.has(npc.npcId))map.set(npc.npcId,npc);return map;},new Map())).values()];
  const events=[...PresidentStory.events,...PresidentStory1961.events,...PresidentStoryContinuation.events,...PresidentStory1971_1978.events,...PresidentStory1979_1980.events,...PresidentStoryAlternateRoutes.events];
  const achievements=[...new Map([...(PresidentStory.achievements||[]),...(PresidentStory1961.achievements||[]),...(PresidentStoryContinuation.achievements||[]),...(PresidentStory1971_1978.achievements||[]),...(PresidentStory1979_1980.achievements||[]),...(PresidentStoryAlternateRoutes.achievements||[])].map(item=>[item.achievementId,item])).values()];
  const achievementById=Object.fromEntries(achievements.map(item=>[item.achievementId,item]));
  const endingAliases={end_alt_retired_general:'pch_end_constitutional_service'};
  for(const event of events){const matches=achievements.filter(item=>item.unlockEndingId&&(item.unlockEndingId===event.endingMeta?.endingId||endingAliases[item.unlockEndingId]===event.eventId));if(matches.length){event.endingMeta=event.endingMeta||{};event.endingMeta.achievementIds=[...new Set([...(event.endingMeta.achievementIds||[]),...(event.endingMeta.achievementId?[event.endingMeta.achievementId]:[]),...matches.map(item=>item.achievementId)])];event.endingMeta.achievementId||=matches[0].achievementId;}}
  const achievementEndingById=Object.fromEntries(events.flatMap(event=>[...new Set([...(event.endingMeta?.achievementIds||[]),...(event.endingMeta?.achievementId?[event.endingMeta.achievementId]:[])])].map(id=>[id,event])));
  const majorEvents=PresidentStory1961.majorEvents||[];
  const majorEventById=Object.fromEntries(majorEvents.map(item=>[item.majorEventId,item]));
  return {people,stats,chapters,chapterById,events,npcs,majorEvents,majorEventById,achievements,achievementById,achievementEndingById,scriptVersion:`${PresidentStory.schemaVersion}+${PresidentStory1961.schemaVersion}+${PresidentStoryContinuation.schemaVersion}+${PresidentStory1971_1978.schemaVersion}+${PresidentStory1979_1980.schemaVersion}+${PresidentStoryAlternateRoutes.schemaVersion}+rev-2+major-${PresidentStory1961.majorEventSchemaVersion||1}`};
})();
