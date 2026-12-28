export default function AdminDash() {
  return (
<div id={"admin-dash"} className={"page"}>

<div className={"auth-top"}>

<div>
<div className={"auth-top-logo"} style={{"background":"linear-gradient(100deg,#8fa8ff,#5f78d6)","WebkitBackgroundClip":"text","backgroundClip":"text"}}>
{"ENVIRYX Admin"}
</div>

<div style={{"fontSize":".72rem","color":"rgba(255,255,255,.35)","marginTop":"2px"}}>
{"Citywide oversight"}
</div>
</div>

<button className={"logout-btn"} onClick={(event) => { doLogout() }}>
{"Logout"}
</button>

</div>

<div className={"auth-body"}>

<div className={"ad-tabs"} id={"ad-tabs"} />

<div id={"ad-content"} />

</div>

</div>
  );
}
