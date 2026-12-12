window.PresidentEngine = (() => {
  let state=null, onChange=()=>{};
  function setState(next){state=next;PresidentSave.autosave(state);onChange(state)}
  function start(){const next=PresidentState.fresh();PresidentEvents.start(next);setState(next)}
  function choose(choiceId){const event=PresidentEvents.get(state.eventId),choice=event.choices.find(item=>item.choiceId===choiceId);if(!choice)throw new Error('找不到该选项。');PresidentEvents.applyChoice(state,event,choice);setState(state)}
  function advance(){PresidentEvents.advance(state);setState(state)}
  function restore(){const restored=PresidentSave.restore();if(restored){state=restored;onChange(state);return true}return false}
  function set(next){setState(PresidentState.load(next))}
  function current(){return state}
  function subscribe(fn){onChange=fn}
  return {start,choose,advance,restore,set,current,subscribe};
})();
