window.PresidentState = (() => {
  const legacyScriptVersions = new Set(['1.0.0+1.0.0+1.0.0+major-1','1.0.0+1.0.0+1.0.0+1.0.0+major-1','1.0.0+1.0.0+1.0.0+1.0.0+1.0.0+major-1','1.0.0+1.0.0+1.0.0+1.0.0+1.0.0+1.0.0+major-1']);
  const statIds = { economy: 'economy', finance: 'treasury', stability: 'stability', support: 'support', diplomacy: 'diplomacy', fairness: 'equity', ruleOfLaw: 'rights', rights: 'rights' };
  const statLabels = Object.fromEntries(PresidentData.stats);
  const traitKeys = ['leadership', 'interpersonal', 'politicalSkill', 'negotiation', 'socialInfluence', 'ambition', 'discipline', 'empathy', 'courage', 'judgment'];
  const dateOf = event => {
    const date = event.date;
    return `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
  };

  function fresh() {
    const first = PresidentData.events[0];
    const attributes = Object.fromEntries(PresidentData.stats.map(([id, label]) => [id, {
      label,
      value: 35,
      history: [{ date: dateOf(first), delta: 0, value: 35, reason: '游戏模拟初始值', contextual: true }]
    }]));
    const relationships = Object.fromEntries(PresidentData.npcs.map(npc => [npc.npcId, {
      name: npc.name, role: npc.role, trust: npc.trust, affinity: npc.affinity, history: []
    }]));
    return {
      version: 3,
      person: 'park-chung-hee',
      scriptVersion: PresidentData.scriptVersion,
      date: dateOf(first),
      dateLabel: first.date.display,
      stage: PresidentData.chapterById[first.chapterId].title,
      eventId: first.eventId,
      choiceId: null,
      started: true,
      finished: false,
      attributes,
      traits: Object.fromEntries(traitKeys.map(key => [key, 35])),
      relationships,
      flags: [],
      pendingEffects: [],
      appliedEvents: [],
      decisions: [],
      logs: [],
      majorEventResults: [],
      achievements: [],
      storyEnding: null,
      endingRoute: null,
      updatedAt: new Date().toISOString()
    };
  }

  function load(raw) {
    if (raw?.version === 2 && raw.person === 'park-chung-hee' && PresidentData.events.some(event => event.eventId === raw.eventId)) {
      const baseline = fresh();
      raw = {
        ...baseline,
        ...raw,
        version: 3,
        scriptVersion: PresidentData.scriptVersion,
        attributes: { ...baseline.attributes, ...(raw.attributes || {}) },
        traits: { ...baseline.traits, ...(raw.traits || {}) },
        relationships: { ...baseline.relationships, ...(raw.relationships || {}) },
        majorEventResults: raw.majorEventResults || [],
        storyEnding: raw.storyEnding || null
      };
    }
    if (raw?.version === 3 && raw.person === 'park-chung-hee' && legacyScriptVersions.has(raw.scriptVersion) && PresidentData.events.some(event => event.eventId === raw.eventId)) {
      const baseline = fresh();
      const resumeId = raw.endingRoute?.missingEventId;
      const resumeEvent = resumeId && PresidentData.events.find(event => event.eventId === resumeId);
      raw = {
        ...baseline, ...raw, version: 3, scriptVersion: PresidentData.scriptVersion,
        attributes: { ...baseline.attributes, ...(raw.attributes || {}) },
        traits: { ...baseline.traits, ...(raw.traits || {}) },
        relationships: { ...baseline.relationships, ...(raw.relationships || {}) },
        majorEventResults: raw.majorEventResults || [], storyEnding: raw.storyEnding || null,
        pendingEffects: raw.pendingEffects || [], appliedEvents: raw.appliedEvents || [], logs: raw.logs || []
      };
      if (resumeEvent) {
        raw.eventId = resumeEvent.eventId; raw.date = dateOf(resumeEvent); raw.dateLabel = resumeEvent.date.display;
        raw.stage = PresidentData.chapterById[resumeEvent.chapterId]?.title || resumeEvent.chapterId;
        raw.choiceId = null; raw.finished = false; raw.endingRoute = null; raw.storyEnding = null;
        window.PresidentEvents?.start(raw);
      }
    }
    if (!raw || raw.version !== 3 || raw.person !== 'park-chung-hee' || raw.scriptVersion !== PresidentData.scriptVersion ||
      !PresidentData.events.some(event => event.eventId === raw.eventId) || !raw.attributes || !raw.traits ||
      !Array.isArray(raw.flags) || !Array.isArray(raw.decisions)) {
      throw new Error('存档脚本版本不匹配或格式无效。');
    }
    raw.majorEventResults ||= [];
    raw.achievements ||= [];
    raw.pendingEffects ||= [];
    raw.appliedEvents ||= [];
    raw.logs ||= [];
    const endingEvent = PresidentData.events.find(event => event.eventId === raw.eventId);
    const endingMeta = endingEvent?.endingMeta;
    const earnedIds = [...new Set([...(endingMeta?.achievementIds || []), ...(endingMeta?.achievementId ? [endingMeta.achievementId] : [])])];
    const earned = earnedIds.map(id => PresidentData.achievementById[id]).filter(Boolean);
    for (const item of earned) if (!raw.achievements.some(saved => saved.achievementId === item.achievementId)) raw.achievements.push({ achievementId: item.achievementId, title: item.title, subtitle: item.subtitle, rarity: item.rarity, unlockedAt: raw.date });
    if (raw.storyEnding && earned.length) { raw.storyEnding.achievementIds = earned.map(item => item.achievementId); raw.storyEnding.unlockedAchievements = earned.map(item => ({ achievementId: item.achievementId, title: item.title, rarity: item.rarity })); raw.storyEnding.achievement ||= endingMeta?.achievement || earned[0].title; }
    return raw;
  }

  return { fresh, load, statIds, statLabels, traitKeys, dateOf };
})();
