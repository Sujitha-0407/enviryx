export default function LoginAdmin() {
  return (
<div id={"login-admin"} className={"page"}>

<div className={"auth-page-wrap"}>

<div className={"auth-card"} style={{"borderColor":"rgba(143,168,255,.2)"}}>

<div className={"auth-logo-text"} style={{"background":"linear-gradient(90deg,#8fa8ff,#5f78d6)","WebkitBackgroundClip":"text","backgroundClip":"text"}}>
{"ENVIRYX"}
</div>

<div className={"auth-badge adm"}>
{"🧭 Admin Portal"}
</div>

<div className={"auth-sub"}>
{"Sign in to oversee all complaints, citizens and authorities"}
</div>

<div className={"field-group"}>
<label>
{"Admin Email"}
</label>
<input type={"email"} id={"adm-email"} placeholder={"admin@enviryx.gov"} onKeyDown={(event) => { if(event.key==='Enter')adminLogin() }} />
</div>

<div className={"field-group"}>
<label>
{"Password"}
</label>
<input type={"password"} id={"adm-pass"} placeholder={"••••••••"} onKeyDown={(event) => { if(event.key==='Enter')adminLogin() }} />
</div>

<button className={"btn-submit adm-btn"} onClick={(event) => { adminLogin() }}>
{"Sign In →"}
</button>

<p className={"switch-txt"} style={{"marginTop":".8rem","fontSize":".72rem","color":"rgba(255,255,255,.3)"}}>
{"Demo login: admin@enviryx.gov / admin123"}
</p>

<button className={"back-link"} onClick={(event) => { goTo('landing') }}>
{"← Back to Home"}
</button>

</div>

</div>

</div>
  );
}
