export default function AuthDash() {
  return (
<div id={"auth-dash"} className={"page"}>

<div className={"auth-top"}>

<div>

<div className={"auth-top-logo"}>
{"ENVIRYX Authority"}
</div>

<div style={{"fontSize":"0.72rem","color":"rgba(255,255,255,0.35)","marginTop":"2px"}}>
{"Real-time Complaint Intelligence"}
</div>

</div>

<div style={{"display":"flex","alignItems":"center","gap":"12px","flexWrap":"wrap"}}>

<div className={"dept-badge"} id={"auth-dept-badge"}>
{"Waste Management"}
</div>

<button className={"notif-btn"} onClick={(event) => { showToast('🔔 You have new urgent complaints!') }}>
{"🔔 "}
<span className={"notif-dot"} />
</button>

<button className={"logout-btn"} onClick={(event) => { doLogout() }}>
{"Logout"}
</button>

</div>

</div>

<div className={"auth-body"}>

<div className={"nav-breadcrumb"}>
{"Authority Dashboard → "}
<span id={"auth-dept-name"}>
{"Waste Management"}
</span>
</div>

<div className={"stats-row"} style={{"marginBottom":"1.5rem"}}>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"#ff6b6b"}} id={"auth-urgent-cnt"}>
{"0"}
</div>
<div className={"stat-lbl"}>
{"🔴 Urgent"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"#ffc107"}} id={"auth-pending-cnt"}>
{"0"}
</div>
<div className={"stat-lbl"}>
{"🟡 Must Solve"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"var(--g1)"}} id={"auth-resolved-cnt"}>
{"0"}
</div>
<div className={"stat-lbl"}>
{"🟢 Resolved"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"var(--g2)"}} id={"auth-total-cnt"}>
{"0"}
</div>
<div className={"stat-lbl"}>
{"📋 Total"}
</div>
</div>

<div className={"stat-card"}>
<div className={"stat-num"} style={{"color":"var(--g4)"}} id={"auth-avg"}>
{"2.4h"}
</div>
<div className={"stat-lbl"}>
{"⏱ Avg Response"}
</div>
</div>

</div>

<div className={"search-bar-wrap"}>

<input className={"search-inp"} id={"auth-search"} placeholder={"🔎 Search complaints by keyword, location, ID…"} onInput={(event) => { renderAuthComplaints() }} />

</div>

<div className={"priority-tabs"}>

<button className={"pri-tab all active-tab"} onClick={(event) => { filterAuth('all',event.currentTarget) }}>
{"All Complaints"}
</button>

<button className={"pri-tab urgent"} onClick={(event) => { filterAuth('urgent',event.currentTarget) }}>
{"🔴 Urgent"}
</button>

<button className={"pri-tab pending"} onClick={(event) => { filterAuth('pending',event.currentTarget) }}>
{"🟡 Must Solve"}
</button>

<button className={"pri-tab resolved"} onClick={(event) => { filterAuth('resolved',event.currentTarget) }}>
{"🟢 Resolved"}
</button>

<button className={"pri-tab pending"} onClick={(event) => { filterAuth('flagged',event.currentTarget) }}>
{"⚠️ Flagged Evidence"}
</button>

<button className={"pri-tab all"} style={{"marginLeft":"auto"}} onClick={(event) => { exportCsv() }}>
{"⬇ Export CSV"}
</button>

</div>

<div id={"auth-complaints-container"} />

</div>

</div>
  );
}
