window.PresidentEvents = (() => {
  const get = id => PresidentData.events.find(event => event.eventId === id);
  const clamp = (value, min = 0, max = 100) => Math.max(min, Math.min(max, value));
  const hasFlags = (flags, required = []) => required.every(flag => flags.includes(flag));

  function requirementValue(state, scope, key, npcId) {
    if (scope === 'personal') return Number(state.traits[key] ?? 35);
    if (scope === 'national') {
      const id = PresidentState.statIds[key] || key;
      return Number(state.attributes[id]?.value ?? 0);
    }
    if (scope === 'relationship') return Number(state.relationships[npcId]?.[key] ?? 0);
    return 0;
  }

  function allowed(state, requirements = {}) {
    if (!hasFlags(state.flags, requirements.allFlags || [])) return false;
    if (requirements.anyFlags?.length && !requirements.anyFlags.some(flag => state.flags.includes(flag))) return false;
    if ((requirements.notFlags || []).some(flag => state.flags.includes(flag))) return false;
    for (const [key, maximum] of Object.entries(requirements.maxPersonal || {})) {
      if (requirementValue(state, 'personal', key) > maximum) return false;
    }
    for (const [key, minimum] of Object.entries(requirements.minPersonal || {})) {
      if (requirementValue(state, 'personal', key) < minimum) return false;
    }
    for (const [key, maximum] of Object.entries(requirements.maxNational || {})) {
      if (requirementValue(state, 'national', key) > maximum) return false;
    }
    for (const [key, minimum] of Object.entries(requirements.minNational || {})) {
      if (requirementValue(state, 'national', key) < minimum) return false;
    }
    for (const [npcId, metrics] of Object.entries(requirements.minRelationships || {})) {
      for (const [key, minimum] of Object.entries(metrics)) {
        if (requirementValue(state, 'relationship', key, npcId) < minimum) return false;
      }
    }
    return true;
  }

  function applyEffects(state, effects = {}, event, reason, source = 'choice') {
    for (const [key, delta] of Object.entries(effects.personal || {})) {
      if (!Number.isFinite(state.traits[key])) state.traits[key] = 35;
      state.traits[key] = clamp(state.traits[key] + delta);
    }
    for (const [npcId, delta] of Object.entries(effects.relationships || {})) {
      const relation = state.relationships[npcId];
      if (!relation) continue;
      for (const metric of ['trust', 'affinity']) {
        if (!Number.isFinite(delta[metric])) continue;
        const previous = relation[metric];
        relation[metric] = clamp(previous + delta[metric]);
        relation.history.push({ date: state.date, label: reason, metric, delta: relation[metric] - previous, value: relation[metric] });
      }
    }
    for (const flag of effects.flagsSet || []) {
      if (!state.flags.includes(flag)) state.flags.push(flag);
    }
    for (const flag of effects.flagsCleared || []) state.flags = state.flags.filter(existing => existing !== flag);

    const chapter = PresidentData.chapterById[event?.chapterId];
    const contextual = source === 'event' && chapter?.nationalStatsMode === 'contextual';
    for (const [sourceKey, value] of Object.entries(effects.national || {})) {
      const id = PresidentState.statIds[sourceKey] || sourceKey;
      const attribute = state.attributes[id];
      if (!attribute || !Number.isFinite(value)) continue;
      const previous = attribute.value;
      attribute.value = clamp(contextual ? value : previous + value);
      attribute.history.push({
        date: state.date,
        delta: attribute.value - previous,
        value: attribute.value,
        reason,
        contextual
      });
    }
  }

  function applyEventContext(state, event) {
    if (!event || state.appliedEvents.includes(event.eventId)) return;
    const major = event.majorEventId && PresidentData.majorEventById[event.majorEventId];
    if (!allowed(state, event.prerequisites || {}) || (event.eventMode === 'major' && event.majorPhase === 1 && major?.trigger && !allowed(state, major.trigger))) {
      state.finished = true;
      state.endingRoute = { missingEventId: event.eventId, reason: 'prerequisite' };
      return;
    }
    applyEffects(state, event.effects, event, event.title, 'event');
    state.appliedEvents.push(event.eventId);
    if (event.historicalStatus === 'ending') {
      const endingMeta = event.endingMeta || {};
      const achievementIds = [...new Set([...(endingMeta.achievementIds || []), ...(endingMeta.achievementId ? [endingMeta.achievementId] : [])])];
      const unlocked = achievementIds.map(id => PresidentData.achievementById[id]).filter(Boolean);
      state.achievements ||= [];
      for (const item of unlocked) if (!state.achievements.some(saved => saved.achievementId === item.achievementId)) state.achievements.push({ achievementId: item.achievementId, title: item.title, subtitle: item.subtitle, rarity: item.rarity, unlockedAt: state.date });
      state.finished = true;
      state.storyEnding = {
        title: endingMeta.endingTitle || event.title,
        summary: endingMeta.summary || event.narration?.at(-1) || '本路线已结束。',
        isHistorical: endingMeta.isHistorical ?? false,
        achievement: endingMeta.achievement || unlocked[0]?.title || null,
        achievementIds,
        unlockedAchievements: unlocked.map(item => ({ achievementId: item.achievementId, title: item.title, rarity: item.rarity })),
        variants: (endingMeta.epilogueVariants || []).filter(variant => allowed(state, variant.when || {})).map(variant => ({ tag: variant.tag, text: variant.text }))
      };
    }
  }

  function applyChoice(state, event, choice) {
    if (state.choiceId) throw new Error('当前事件已经作出选择。');
    if (!allowed(state, choice.prerequisites || {})) throw new Error('当前选择的条件尚未满足。');
    state.choiceId = choice.choiceId;
    applyEffects(state, choice.effects, event, choice.historicalTag || choice.label);

    const dueAt = state.decisions.length + 1;
    for (const delayed of choice.delayedEffects || []) {
      state.pendingEffects.push({
        dueAt: dueAt + Math.max(1, Number(delayed.delayEvents) || 1),
        description: delayed.description,
        effects: delayed.effects
      });
    }
    state.decisions.unshift({
      date: state.date,
      eventId: event.eventId,
      eventTitle: event.title,
      choiceId: choice.choiceId,
      choice: choice.label,
      historicalTag: choice.historicalTag || '',
      effects: choice.effects || {}
    });
    state.logs.unshift({
      date: state.date,
      title: event.title,
      text: choice.historicalTag || choice.label,
      kind: event.historicalStatus === 'historical' ? '历史叙事' : '分歧选择'
    });
    for (const pending of [...state.pendingEffects]) {
      if (pending.dueAt > state.decisions.length) continue;
      applyEffects(state, pending.effects, event, pending.description);
      state.pendingEffects.splice(state.pendingEffects.indexOf(pending), 1);
      state.logs.unshift({ date: state.date, title: '延迟影响', text: pending.description, kind: '延迟影响' });
    }
    state.updatedAt = new Date().toISOString();
  }

  function majorScore(state, major) {
    const factors = major.score?.factors || [];
    const totalWeight = factors.reduce((sum, factor) => sum + (Number(factor.weight) || 0), 0);
    const weighted = factors.reduce((sum, factor) => {
      const value = requirementValue(state, factor.scope, factor.key, factor.npcId);
      return sum + value * (Number(factor.weight) || 0);
    }, 0);
    let score = totalWeight ? weighted / totalWeight : 0;
    for (const modifier of major.score?.flagModifiers || []) {
      if (state.flags.includes(modifier.flag)) score += Number(modifier.delta) || 0;
    }
    return Math.round(clamp(score, Number(major.score?.minimum) || 0, Number(major.score?.maximum) || 100));
  }

  function outcomeMatches(state, choice, score, when = {}) {
    if (when.default) return true;
    if (when.minScore != null && score < when.minScore) return false;
    if (when.maxScore != null && score > when.maxScore) return false;
    if (when.choiceIds?.length && !when.choiceIds.includes(choice.choiceId)) return false;
    return allowed(state, when);
  }

  function resolveMajorEvent(state, event, choice) {
    const major = event.majorEventId && PresidentData.majorEventById[event.majorEventId];
    if (!major || (event.eventId !== major.resolutionEventId && !choice.majorOutcome)) return null;
    const score = majorScore(state, major);
    const outcome = (major.outcomes || []).find(item => outcomeMatches(state, choice, score, item.when || {}));
    if (!outcome) return null;
    const selectedFlags = new Set(outcome.setFlags || []);
    for (const item of major.outcomes || []) {
      for (const flag of item.setFlags || []) {
        if (!selectedFlags.has(flag)) state.flags = state.flags.filter(existing => existing !== flag);
      }
    }
    for (const flag of outcome.clearFlags || []) state.flags = state.flags.filter(existing => existing !== flag);
    for (const flag of outcome.setFlags || []) if (!state.flags.includes(flag)) state.flags.push(flag);
    const result = {
      majorEventId: major.majorEventId,
      title: major.title,
      resultId: outcome.resultId,
      type: outcome.type,
      label: outcome.label,
      score,
      followUpEvent: outcome.followUpEvent,
      date: state.date
    };
    state.majorEventResults.unshift(result);
    state.logs.unshift({ date: state.date, title: `${major.title} · 判定结果`, text: `${outcome.label}（综合判定 ${score}/100）`, kind: '重大历史事件结果' });
    return outcome.followUpEvent;
  }

  function advance(state) {
    const event = get(state.eventId);
    const choice = event?.choices.find(item => item.choiceId === state.choiceId);
    if (!choice) throw new Error('请先选择一个选项。');

    let nextId = resolveMajorEvent(state, event, choice) || choice.nextEvent || event.nextEvent;
    if (!state.majorEventResults.some(result => result.majorEventId === event.majorEventId && result.date === state.date)) {
      for (const branch of choice.conditionalNext || choice.when || []) {
        if (allowed(state, branch.when || branch.prerequisites || {})) {
          nextId = branch.nextEvent;
          break;
        }
      }
    }

    const next = get(nextId);
    if (!next) {
      state.finished = true;
      state.endingRoute = { missingEventId: nextId || null, fromEvent: event.eventId, choiceId: choice.choiceId };
      state.updatedAt = new Date().toISOString();
      return;
    }
    state.eventId = next.eventId;
    state.date = PresidentState.dateOf(next);
    state.dateLabel = next.date.display;
    state.stage = PresidentData.chapterById[next.chapterId]?.title || next.chapterId;
    state.choiceId = null;
    applyEventContext(state, next);
    state.updatedAt = new Date().toISOString();
  }

  function start(state) {
    applyEventContext(state, get(state.eventId));
  }

  return { get, applyChoice, advance, start, allowed, majorScore };
})();
