export default function LoginCitizen() {
  return (
<div id={"login-citizen"} className={"page"}>

<div className={"auth-page-wrap"}>

<div className={"auth-card citizen-card"}>

<div className={"auth-logo-text"}>
{"ENVIRYX"}
</div>

<div className={"auth-badge cit"}>
{"👤 Citizen Portal"}
</div>

<div className={"auth-sub"}>
{"Sign in to report civic issues with AI voice assistance"}
</div>

<div className={"tab-row"}>

<button className={"tab-btn cit-active"} id={"cit-tab-login"} onClick={(event) => { switchCitTab('login') }}>
{"Login"}
</button>

<button className={"tab-btn"} id={"cit-tab-signup"} onClick={(event) => { switchCitTab('signup') }}>
{"Sign Up"}
</button>

</div>

<div id={"cit-form-login"}>

<div className={"field-group"}>
<label>
{"Email Address"}
</label>
<input type={"email"} placeholder={"you@email.com"} id={"cit-login-email"} />
</div>

<div className={"field-group"}>
<label>
{"Password"}
</label>
<input type={"password"} placeholder={"••••••••"} id={"cit-login-pass"} />
</div>

<button className={"btn-submit"} onClick={(event) => { doLogin() }}>
{"Sign In →"}
</button>

<p className={"switch-txt"}>
{"Don't have an account? "}
<a onClick={(event) => { switchCitTab('signup') }}>
{"Sign up free"}
</a>
</p>

<p className={"switch-txt"} style={{"marginTop":"0.4rem","fontSize":"0.72rem","color":"rgba(255,255,255,0.22)"}}>
{"Demo: click Sign In directly"}
</p>

</div>

<div id={"cit-form-signup"} style={{"display":"none"}}>

<div className={"field-group"}>
<label>
{"Full Name"}
</label>
<input type={"text"} placeholder={"Your full name"} id={"cit-su-name"} />
</div>

<div className={"field-group"}>
<label>
{"Phone Number"}
</label>
<input type={"tel"} placeholder={"+91 XXXXX XXXXX"} id={"cit-su-phone"} />
</div>

<div className={"field-group"}>
<label>
{"Email Address"}
</label>
<input type={"email"} placeholder={"you@email.com"} id={"cit-su-email"} />
</div>

<div className={"field-group"}>
<label>
{"City / Area"}
</label>
<input type={"text"} placeholder={"e.g. Chennai, Coimbatore…"} id={"cit-su-city"} />
</div>

<div className={"field-group"}>
<label>
{"Password"}
</label>
<input type={"password"} placeholder={"Create a strong password"} id={"cit-su-pass"} />
</div>

<button className={"btn-submit"} onClick={(event) => { doSignup('citizen') }}>
{"Create Account →"}
</button>

<p className={"switch-txt"}>
{"Already have an account? "}
<a onClick={(event) => { switchCitTab('login') }}>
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
