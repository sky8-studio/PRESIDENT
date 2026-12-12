# Major event data format

The game keeps the existing event and choice fields. A major event is an optional layer around ordinary events, so existing scripts remain readable without conversion.

## Event fields

Add these fields to each event in the major-event sequence:

```json
{
  "eventId": "example_phase_1",
  "date": { "year": 1961, "month": 5, "day": 16, "display": "1961年5月16日" },
  "title": "政治危机",
  "historicalStatus": "historical",
  "narration": ["事件叙述……"],
  "prerequisites": { "allFlags": ["prior_decision_flag"] },
  "effects": {},
  "choices": [],
  "nextEvent": "example_phase_2",
  "eventMode": "major",
  "majorEventId": "example_event",
  "majorPhase": 1
}
```

`eventMode: "major"` opens the dedicated major-event interface. `majorEventId` joins phases to the definition below; `majorPhase` is the phase number. Existing `historicalStatus`, `narration`, `prerequisites`, `effects`, `choices`, and `nextEvent` keep their meanings. Use `historicalStatus: "divergence_point"` or an ending status for fictional branches and endings. First-person thoughts and dialogue should be identified as fictionalized narration. The game does not display `historicalContext` panels or source references; do not add `sources` or `sourceIds` to future scripts.

## Major event definition

Place definitions beside the existing story data in a top-level `majorEvents` array. Keep the source screenplay's `schemaVersion`; identify this extension with `majorEventSchemaVersion`.

```json
{
  "majorEventSchemaVersion": 1,
  "majorEvents": [{
    "majorEventId": "example_event",
    "title": "重大历史事件",
    "eventMode": "major",
    "trigger": { "eventId": "example_phase_1", "allFlags": ["prior_decision_flag"] },
    "phaseEventIds": ["example_phase_1", "example_phase_2"],
    "resolutionEventId": "example_phase_2",
    "score": {
      "minimum": 0,
      "maximum": 100,
      "factors": [
        { "scope": "personal", "key": "negotiation", "weight": 0.4 },
        { "scope": "national", "key": "stability", "weight": 0.35 },
        { "scope": "relationship", "npcId": "npc_id", "key": "trust", "weight": 0.25 }
      ],
      "flagModifiers": [{ "flag": "prepared_flag", "delta": 4 }]
    },
    "outcomes": [{
      "resultId": "negotiated_transition",
      "type": "success_restrained",
      "label": "协商过渡",
      "when": { "choiceIds": ["accept_transition"], "minScore": 40 },
      "followUpEvent": "alternate_transition",
      "setFlags": ["result_negotiated"],
      "clearFlags": ["result_failed"]
    }]
  }]
}
```

Scores are a weighted average of current 0–100 values, plus matching flag modifiers, then clamped to the declared range. Personal factors read `state.traits`; national factors read the matching national-stat key; relationship factors use the named NPC metric (`trust` or `affinity`). The final phase's selected choice and accumulated flags can further constrain the outcome. Put specific outcomes before broad fallbacks, and end with a `{ "default": true }` outcome.

Supported outcome conditions are `minScore`, `maxScore`, `choiceIds`, `allFlags`, `anyFlags`, `notFlags`, and `default`. Outcome records include the chosen result, score, flags, and follow-up event in the save and history log.

## Choice compatibility and effects

Choices keep the established fields: `choiceId`, `label`, `historicalTag`, `prerequisites`, `effects`, `delayedEffects`, `nextEvent`, and `conditionalNext`. The engine supports these condition keys:

- `allFlags`, `anyFlags`, `notFlags`
- `minPersonal`, `minNational`, and `minRelationships`
- `conditionalNext` accepts the newer `when` object and the older `prerequisites` object.

An option can have multiple immediate effects and delayed effects:

```json
{
  "choiceId": "accept_transition",
  "label": "接受政治协商",
  "historicalTag": "架空路线",
  "prerequisites": { "minPersonal": { "negotiation": 16 } },
  "effects": {
    "personal": { "negotiation": 2 },
    "national": { "stability": 2, "ruleOfLaw": 3 },
    "relationships": { "npc_id": { "trust": 4, "affinity": 2 } },
    "flagsSet": ["transition_negotiated"]
  },
  "delayedEffects": [{
    "delayEvents": 2,
    "description": "协商承诺将在后续影响社会信任。",
    "effects": { "national": { "support": 2 } }
  }],
  "nextEvent": "alternate_transition",
  "conditionalNext": []
}
```

Choice-level national values are deltas. Event-level national values in a chapter marked `nationalStatsMode: "contextual"` are absolute contextual indicators; event-level values in an `active` chapter are deltas. Both are game simulation values, not historical statistics. `flagsCleared` is also supported inside effects.

Keep choice labels concise: the interface intentionally does not render a second line of hints beneath options. Describe consequences in the event narrative and record tags in the history archive. Historical and fictional branches are distinguished by `historicalStatus` labels; background panels and source references are disabled. Military or coup-related content should focus on political decisions and social consequences, without operational instructions.
