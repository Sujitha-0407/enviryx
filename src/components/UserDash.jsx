export default function UserDash() {
  return (
<div id={"user-dash"} className={"page"}>

<div className={"top-bar"}>

<div className={"top-logo"}>
{"ENVIRYX"}
</div>

<div className={"user-info"}>

<div className={"avatar"} id={"u-avatar"}>
{"CZ"}
</div>

<span id={"u-name"}>
{"Citizen"}
</span>

<button className={"notif-btn"} onClick={(event) => { showToast('🔔 No new notifications') }}>
{"🔔 "}
<span className={"notif-dot"} />
</button>

<button className={"logout-btn"} onClick={(event) => { doLogout() }}>
{"Logout"}
</button>

</div>

</div>

<div className={"dash-body"}>

<div className={"nav-breadcrumb"}>
{"Dashboard → "}
<span>
{"My Complaints"}
</span>
</div>

<div className={"notice-bar"} id={"notice-bar"} style={{"display":"none"}} />



<div className={"lang-selector-bar"}>

<div className={"lang-selector-label"}>
{"🌐 Voice Language:"}
</div>

<div className={"lang-btns"}>

<button className={"lang-btn active"} onClick={(event) => { setLang('en',event.currentTarget) }}>
{"English"}
</button>

<button className={"lang-btn"} onClick={(event) => { setLang('ta',event.currentTarget) }}>
{"தமிழ்"}
</button>

<button className={"lang-btn"} onClick={(event) => { setLang('hi',event.currentTarget) }}>
{"हिन्दी"}
</button>

<button className={"lang-btn"} onClick={(event) => { setLang('ml',event.currentTarget) }}>
{"മലയാളം"}
</button>

<button className={"lang-btn"} onClick={(event) => { setLang('te',event.currentTarget) }}>
{"తెలుగు"}
</button>

</div>

<div style={{"marginLeft":"auto"}}>

<button className={"inline-voice-btn"} onClick={(event) => { openVoiceAssistant() }}>
{"🎙️ Voice Report"}
</button>

</div>

</div>



<div className={"stats-row"}>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"var(--g1)"}} id={"stat-total"}>
{"3"}
</div>
<div className={"stat-lbl"}>
{"Total Reports"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"#ff6b6b"}} id={"stat-urgent"}>
{"1"}
</div>
<div className={"stat-lbl"}>
{"Urgent"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"#ffc107"}} id={"stat-pending"}>
{"1"}
</div>
<div className={"stat-lbl"}>
{"In Progress"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"var(--g2)"}} id={"stat-resolved"}>
{"1"}
</div>
<div className={"stat-lbl"}>
{"Resolved"}
</div>
</div>

</div>



<div className={"report-form"}>

<div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","flexWrap":"wrap","gap":"10px","marginBottom":"1.5rem"}}>

<div className={"section-title"} style={{"marginBottom":"0"}}>
{"🚨 Report a New Issue"}
</div>

<button className={"inline-voice-btn"} onClick={(event) => { openVoiceAssistant() }}>
{"🎙️ Use Voice Assistant"}
</button>

</div>

<div className={"form-grid"}>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"Issue Category"}
</label>

<select className={"inp"} id={"r-category"}>

<option value={"garbage"}>
{"🗑️ Garbage Dump"}
</option>

<option value={"water"}>
{"💧 Water Leakage"}
</option>

<option value={"sewage"}>
{"🚽 Sewage Overflow"}
</option>

<option value={"pollution"}>
{"🏭 Air / Noise Pollution"}
</option>

<option value={"roads"}>
{"🛣️ Road Damage / Pothole"}
</option>

<option value={"electricity"}>
{"⚡ Power Outage / Faulty Wiring"}
</option>

<option value={"streetlight"}>
{"💡 Broken Street Light"}
</option>

<option value={"drainage"}>
{"🌊 Drainage Blockage / Flooding"}
</option>

<option value={"trees"}>
{"🌳 Fallen Tree / Encroachment"}
</option>

<option value={"animals"}>
{"🐾 Stray Animal / Pest Issue"}
</option>

<option value={"graffiti"}>
{"🖌️ Illegal Graffiti / Vandalism"}
</option>

<option value={"construction"}>
{"🏗️ Illegal Construction"}
</option>

<option value={"parks"}>
{"🛝 Park / Public Space Damage"}
</option>

<option value={"health"}>
{"🏥 Public Health Hazard"}
</option>

<option value={"noise"}>
{"🔊 Noise Nuisance"}
</option>

<option value={"other"}>
{"❓ Other Issue"}
</option>

</select>

</div>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"Priority Level"}
</label>

<select className={"inp"} id={"r-priority"}>

<option value={"urgent"}>
{"🔴 Urgent – Immediate Danger"}
</option>

<option value={"medium"}>
{"🟡 Needs Attention"}
</option>

<option value={"low"}>
{"🟢 Low – Minor Issue"}
</option>

</select>

</div>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"Your Name"}
</label>

<input className={"inp"} id={"r-name"} placeholder={"Full name"} />

</div>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"Ward No."}
</label>

<input className={"inp"} id={"r-ward"} placeholder={"e.g. Ward 12"} />

</div>

<div className={"full"}>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"Description"}
</label>

<textarea className={"inp"} id={"r-desc"} rows={"3"} placeholder={"Describe the issue in detail…"} />

</div>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"📸 Attach Photos / Videos"}
</label>

<div className={"upload-box"} id={"upload-zone"} onClick={(event) => { openUploadPopup() }}>

<div className={"upload-icon"}>
{"📷"}
</div>

<div>
{"Tap to add photos"}
</div>

<div style={{"fontSize":"0.72rem","color":"rgba(255,255,255,0.3)"}}>
{"Camera · Gallery · Files"}
</div>

</div>

<div className={"img-previews"} id={"img-previews"} />

<div style={{"fontSize":"0.72rem","color":"var(--muted)","marginTop":"4px"}} id={"upload-status"} />

</div>

<div>

<label style={{"display":"block","fontSize":"0.78rem","color":"var(--muted)","marginBottom":"6px"}}>
{"📍 Location"}
</label>

<input className={"inp"} id={"r-location"} placeholder={"Address or landmark"} />

<button className={"geo-btn"} id={"geo-btn"} onClick={(event) => { geoTag() }}>

<span id={"geo-btn-icon"}>
{"📡"}
</span>

<span id={"geo-btn-text"}>
{"Use My GPS Location"}
</span>

</button>

<div id={"gps-banner"} style={{"display":"flex"}}>
<span>
{"⚠️"}
</span>
<span id={"gps-banner-msg"}>
{"Checking GPS…"}
</span>
</div>

<div className={"geo-result"} id={"geo-result"} />

<a className={"geo-map-link"} id={"geo-map-link"} style={{"display":"none"}} target={"_blank"}>
{"🗺️ View on Google Maps"}
</a>

<div id={"geo-map-embed"} style={{"display":"none","marginTop":"8px"}}>

<iframe id={"map-iframe"} className={"voice-map"} frameborder={"0"} allowfullscreen={""} loading={"lazy"} />

</div>

</div>

</div>

<label className={"fx-declare"}>
<input type={"checkbox"} id={"r-declare"} />
<span>
{"I confirm these photos are real, taken by me at this location, and not AI-generated or edited. Every photo is screened for AI/GAN artifacts and fake edits before it is sent."}
</span>
</label>

<button className={"submit-report-btn"} onClick={(event) => { submitReport() }}>
{"Submit Report →"}
</button>

</div>



<div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","flexWrap":"wrap","gap":"10px","marginBottom":"1rem"}}>

<div className={"section-title"} style={{"marginBottom":"0"}}>
{"📋 My Complaints"}
</div>

<select className={"inp"} style={{"width":"auto","padding":"8px 14px","fontSize":"0.82rem"}} id={"cit-filter"} onChange={(event) => { renderUserComplaints() }}>

<option value={"all"}>
{"All"}
</option>

<option value={"pending"}>
{"Pending"}
</option>

<option value={"in-progress"}>
{"In Progress"}
</option>

<option value={"resolved"}>
{"Resolved"}
</option>

</select>

</div>

<div className={"complaints-list"} id={"user-complaints"} />

</div>

</div>
  );
}
