export default function VoiceModal() {
  return (
<div className={"voice-modal"} id={"voice-modal"}>

<div className={"voice-card"}>

<button className={"voice-close"} onClick={(event) => { closeVoiceAssistant() }}>
{"✕"}
</button>



<div className={"voice-progress-wrap"}>

<div className={"voice-progress-bar"}>
<div className={"voice-progress-fill"} id={"va-progress"} style={{"width":"0%"}} />
</div>

<div className={"voice-step-count"} id={"va-step-count"}>
{"Step 1 / 6"}
</div>

</div>



<div className={"va-lang-badge"} id={"va-lang-badge"}>
{"🌐 English — auto-detected"}
</div>



<div className={"voice-orb"} id={"va-orb"} />



<div className={"voice-step-label"} id={"va-step-label"}>
{"READY"}
</div>



<div className={"voice-question"} id={"va-question"}>
{"Welcome! I will help you file a complaint."}
</div>



<div className={"waveform"} id={"va-wave"}>

<div className={"wave-bar"} />
<div className={"wave-bar"} />
<div className={"wave-bar"} />

<div className={"wave-bar"} />
<div className={"wave-bar"} />
<div className={"wave-bar"} />

<div className={"wave-bar"} />

</div>



<div className={"voice-status"} id={"va-status"}>
{"Tap the microphone to begin"}
</div>



<div className={"voice-transcript"} id={"va-transcript"}>

<div className={"voice-transcript-label"}>
{"🎤 YOU SAID"}
</div>

<div className={"transcript-text"} id={"va-transcript-final"} />

<div className={"transcript-interim"} id={"va-transcript-interim"} />

</div>



<div className={"va-type-input-wrap"} id={"va-type-wrap"}>

<input className={"va-type-input"} id={"va-type-input"} placeholder={"Type your answer here…"} onKeyDown={(event) => { if(event.key==='Enter')submitTyped() }} />

<button className={"va-type-submit"} onClick={(event) => { submitTyped() }}>
{"Submit →"}
</button>

</div>



<div id={"va-cat-grid"} style={{"display":"none"}} className={"voice-cat-grid"}>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('garbage') }}>
<span className={"chip-icon"}>
{"🗑️"}
</span>
{"Garbage"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('water') }}>
<span className={"chip-icon"}>
{"💧"}
</span>
{"Water Leak"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('sewage') }}>
<span className={"chip-icon"}>
{"🚽"}
</span>
{"Sewage"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('pollution') }}>
<span className={"chip-icon"}>
{"🏭"}
</span>
{"Pollution"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('roads') }}>
<span className={"chip-icon"}>
{"🛣️"}
</span>
{"Road Damage"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('electricity') }}>
<span className={"chip-icon"}>
{"⚡"}
</span>
{"Power Issue"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('streetlight') }}>
<span className={"chip-icon"}>
{"💡"}
</span>
{"Street Light"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('drainage') }}>
<span className={"chip-icon"}>
{"🌊"}
</span>
{"Flooding"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('trees') }}>
<span className={"chip-icon"}>
{"🌳"}
</span>
{"Fallen Tree"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('animals') }}>
<span className={"chip-icon"}>
{"🐾"}
</span>
{"Stray Animal"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('health') }}>
<span className={"chip-icon"}>
{"🏥"}
</span>
{"Health Hazard"}
</div>

<div className={"voice-cat-chip"} onClick={(event) => { selectVoiceCat('other') }}>
<span className={"chip-icon"}>
{"❓"}
</span>
{"Other"}
</div>

</div>



<div id={"va-summary"} style={{"display":"none"}} className={"voice-summary-card"}>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"👤 Name"}
</span>

<span className={"summary-val"} id={"sum-name"}>
{"—"}
</span>

<button className={"summary-edit-btn"} onClick={(event) => { editField('name') }}>
{"Edit"}
</button>

</div>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"🏘️ Ward"}
</span>

<span className={"summary-val"} id={"sum-ward"}>
{"—"}
</span>

<button className={"summary-edit-btn"} onClick={(event) => { editField('ward') }}>
{"Edit"}
</button>

</div>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"⚠️ Issue"}
</span>

<span className={"summary-val"} id={"sum-cat"}>
{"—"}
</span>

<button className={"summary-edit-btn"} onClick={(event) => { editField('cat') }}>
{"Edit"}
</button>

</div>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"📝 Details"}
</span>

<span className={"summary-val"} id={"sum-desc"}>
{"—"}
</span>

<button className={"summary-edit-btn"} onClick={(event) => { editField('desc') }}>
{"Edit"}
</button>

</div>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"📍 Address"}
</span>

<span className={"summary-val"} id={"sum-addr"}>
{"—"}
</span>

<button className={"summary-edit-btn"} onClick={(event) => { editField('addr') }}>
{"Edit"}
</button>

</div>

<div className={"summary-row"}>

<span className={"summary-key"}>
{"📎 Photos"}
</span>

<span className={"summary-val"} id={"sum-photos"}>
{"None added"}
</span>

</div>

</div>



<div className={"va-field-edit"} id={"va-field-edit"} style={{"display":"none"}}>

<div className={"va-field-edit-label"} id={"va-field-edit-label"}>
{"EDIT FIELD"}
</div>

<div id={"va-field-edit-input-wrap"} />

<div className={"va-field-edit-btns"}>

<button className={"va-fedit-save"} onClick={(event) => { saveFieldEdit() }}>
{"✓ Save"}
</button>

<button className={"va-fedit-cancel"} onClick={(event) => { cancelFieldEdit() }}>
{"Cancel"}
</button>

</div>

</div>



<div id={"va-map-wrap"} style={{"display":"none","marginBottom":"0.8rem"}}>

<iframe id={"va-map-iframe"} className={"voice-map"} frameborder={"0"} allowfullscreen={""} loading={"lazy"} />

</div>



<div className={"va-convo-log"} id={"va-convo-log"} style={{"display":"none"}}>

<div className={"va-convo-title"}>
{"💬 CONVERSATION LOG"}
</div>

<div id={"va-convo-messages"} />

</div>



<div className={"va-retry-hint"} id={"va-retry-hint"} style={{"display":"none"}}>
{" Didn't hear you? Try again or use the keyboard icon to type. "}
</div>



<div className={"voice-actions"} id={"va-actions"}>

<button className={"vbtn vbtn-mic"} id={"va-mic-btn"} onClick={(event) => { toggleVoiceListening() }}>
{"🎙️ Speak"}
</button>

<button className={"vbtn vbtn-skip"} id={"va-skip-btn"} onClick={(event) => { skipVoiceStep() }}>
{"Skip →"}
</button>

<button className={"vbtn vbtn-type"} onClick={(event) => { toggleTypeMode() }} title={"Type instead"}>
{"⌨️"}
</button>

</div>

</div>

</div>
  );
}
