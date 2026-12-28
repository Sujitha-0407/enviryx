export default function LoginAuthority() {
  return (
<div id={"login-authority"} className={"page"}>

<div className={"auth-page-wrap"} style={{"background":"radial-gradient(ellipse at 70% 40%,rgba(226,161,61,0.08),transparent 55%),var(--bg)"}}>

<div className={"auth-card authority-card"}>

<div className={"auth-logo-text"} style={{"background":"linear-gradient(90deg,var(--g3),var(--g4))","WebkitBackgroundClip":"text","backgroundClip":"text"}}>
{"ENVIRYX"}
</div>

<div className={"auth-badge auth"}>
{"🏛️ Authority Portal"}
</div>

<div className={"auth-sub"}>
{"Sign in to manage complaints and coordinate resolutions"}
</div>

<div className={"tab-row"}>

<button className={"tab-btn auth-active"} id={"auth-tab-login"} onClick={(event) => { switchAuthTab('login') }}>
{"Login"}
</button>

<button className={"tab-btn"} id={"auth-tab-signup"} onClick={(event) => { switchAuthTab('signup') }}>
{"Sign Up"}
</button>

</div>

<div id={"auth-form-login"}>

<div className={"field-group"}>
<label>
{"Official Email"}
</label>
<input type={"email"} placeholder={"official@gov.in"} id={"auth-login-email"} />
</div>

<div className={"field-group"}>
<label>
{"Password"}
</label>
<input type={"password"} placeholder={"••••••••"} id={"auth-login-pass"} />
</div>

<div className={"field-group"}>

<label>
{"Department"}
</label>

<select id={"dept-select"}>

<option value={"water"}>
{"💧 Water & Sewage"}
</option>

<option value={"waste"}>
{"🗑️ Waste Management"}
</option>

<option value={"roads"}>
{"🛣️ Roads & Infrastructure"}
</option>

<option value={"pollution"}>
{"🏭 Pollution Control"}
</option>

<option value={"electricity"}>
{"⚡ Electricity & Power"}
</option>

<option value={"parks"}>
{"🌳 Parks & Green Spaces"}
</option>

<option value={"health"}>
{"🏥 Public Health"}
</option>

<option value={"safety"}>
{"🚔 Public Safety"}
</option>

<option value={"drainage"}>
{"🌊 Drainage & Flooding"}
</option>

<option value={"animals"}>
{"🐾 Animal Control"}
</option>

</select>

</div>

<button className={"btn-submit auth-btn"} onClick={(event) => { doLogin() }}>
{"Sign In →"}
</button>

<p className={"switch-txt"}>
{"New authority account? "}
<a onClick={(event) => { switchAuthTab('signup') }} style={{"color":"var(--g3)"}}>
{"Register here"}
</a>
</p>

<p className={"switch-txt"} style={{"marginTop":"0.4rem","fontSize":"0.72rem","color":"rgba(255,255,255,0.22)"}}>
{"Demo: click Sign In directly"}
</p>

</div>

<div id={"auth-form-signup"} style={{"display":"none"}}>

<div className={"field-group"}>
<label>
{"Officer Full Name"}
</label>
<input type={"text"} placeholder={"Name as per ID"} id={"auth-su-name"} />
</div>

<div className={"field-group"}>
<label>
{"Employee ID / Badge No."}
</label>
<input type={"text"} placeholder={"e.g. TN-MUN-04521"} id={"auth-su-empid"} />
</div>

<div className={"field-group"}>
<label>
{"Official Email"}
</label>
<input type={"email"} placeholder={"officer@gov.in"} id={"auth-su-email"} />
</div>

<div className={"field-group"}>

<label>
{"Department"}
</label>

<select id={"su-dept"}>

<option value={"water"}>
{"💧 Water & Sewage"}
</option>

<option value={"waste"}>
{"🗑️ Waste Management"}
</option>

<option value={"roads"}>
{"🛣️ Roads & Infrastructure"}
</option>

<option value={"pollution"}>
{"🏭 Pollution Control"}
</option>

<option value={"electricity"}>
{"⚡ Electricity & Power"}
</option>

<option value={"parks"}>
{"🌳 Parks & Green Spaces"}
</option>

<option value={"health"}>
{"🏥 Public Health"}
</option>

<option value={"safety"}>
{"🚔 Public Safety"}
</option>

<option value={"drainage"}>
{"🌊 Drainage & Flooding"}
</option>

<option value={"animals"}>
{"🐾 Animal Control"}
</option>

</select>

</div>

<div className={"field-group"}>
<label>
{"Set Password"}
</label>
<input type={"password"} placeholder={"Create a secure password"} id={"auth-su-pass"} />
</div>

<button className={"btn-submit auth-btn"} onClick={(event) => { doSignup('authority') }}>
{"Register Account →"}
</button>

<p className={"switch-txt"}>
{"Already registered? "}
<a onClick={(event) => { switchAuthTab('login') }} style={{"color":"var(--g3)"}}>
{"Sign in"}
</a>
</p>

</div>

<button className={"back-link"} onClick={(event) => { goTo('landing') }}>
{"← Back to Home"}
</button>

</div>

</div>

</div>
  );
}
