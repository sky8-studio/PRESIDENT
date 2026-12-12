window.PresidentSave = (() => {
  const KEY='president.game.v3',SLOTS='president.slots.v3',AUTOSAVE_AT='president.autosave.at.v3',LEGACY_KEY='president.game.v2',LEGACY_SLOTS='president.slots.v2';
  function readKey(key){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
  function readSlots(){return {...readKey(LEGACY_SLOTS),...readKey(SLOTS)}}
  function autosave(state){try{localStorage.setItem(KEY,JSON.stringify(state));localStorage.setItem(AUTOSAVE_AT,new Date().toISOString());return true}catch{return false}}
  function restore(){for(const key of [KEY,LEGACY_KEY]){try{const raw=localStorage.getItem(key);if(!raw)continue;const parsed=JSON.parse(raw);const state=PresidentState.load(parsed);if(key===LEGACY_KEY||parsed.version!==state.version||parsed.scriptVersion!==state.scriptVersion||JSON.stringify(parsed.achievements||[])!==JSON.stringify(state.achievements||[])||JSON.stringify(parsed.storyEnding?.unlockedAchievements||[])!==JSON.stringify(state.storyEnding?.unlockedAchievements||[]))autosave(state);return state}catch{}}return null}
  function saveSlot(slot,state){if(!['1','2','3'].includes(String(slot)))throw new Error('无效的存档位。');const slots=readSlots();slots[slot]={state:JSON.parse(JSON.stringify(state)),savedAt:new Date().toISOString()};localStorage.setItem(SLOTS,JSON.stringify(slots));}
  function loadSlot(slot){const entry=readSlots()[slot];return entry?PresidentState.load(entry.state):null}
  function deleteSlot(slot){for(const key of [SLOTS,LEGACY_SLOTS]){const slots=readKey(key);delete slots[slot];localStorage.setItem(key,JSON.stringify(slots))}}
  function exportState(state){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`president-save-${state.date}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  async function importFile(file){const text=await file.text(),state=PresidentState.load(JSON.parse(text));autosave(state);return state}
  return {readSlots,autosave,restore,saveSlot,loadSlot,deleteSlot,exportState,importFile,AUTOSAVE_AT};
})();
