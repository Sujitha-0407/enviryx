export default function Landing() {
  return (
<div id={"landing"} className={"page active"}>

<div className={"blob blob1"} />
<div className={"blob blob2"} />

<div className={"blob blob3"} />
<div className={"blob blob4"} />

<div className={"land-content"}>

<svg className={"mark-big"} width={"46"} height={"46"} viewBox={"0 0 46 46"} fill={"none"} aria-hidden={"true"}>

<path d={"M23 3C14.72 3 8 9.72 8 18c0 11.25 15 25 15 25s15-13.75 15-25c0-8.28-6.72-15-15-15Z"} stroke={"var(--g1)"} strokeWidth={"2.4"} fill={"rgba(0,201,138,0.08)"} />

<path d={"M16.5 18.5l4.2 4.2 9-9.2"} stroke={"var(--g2)"} strokeWidth={"2.6"} strokeLinecap={"round"} strokeLinejoin={"round"} />

</svg>

<div className={"logo-big"}>
{"ENVIRYX"}
</div>

<p className={"tagline"}>
{"AI-Powered Civic Infrastructure Intelligence"}
<br />
{"Report, Track & Resolve Urban Issues"}
</p>

<div className={"portal-cards"}>

<div className={"portal-card cit"} onClick={(event) => { currentUser='citizen';goTo('login-citizen') }}>

<div className={"portal-card-icon"}>
{"👤"}
</div>

<div className={"portal-card-title"}>
{"Citizen Portal"}
</div>

<div className={"portal-card-desc"}>
{"Report civic issues with AI voice assistance in 5 languages. Geo-tagged & photo-backed complaints."}
</div>

</div>

<div className={"portal-card auth"} onClick={(event) => { currentUser='authority';goTo('login-authority') }}>

<div className={"portal-card-icon"}>
{"🏛️"}
</div>

<div className={"portal-card-title"}>
{"Authority Portal"}
</div>

<div className={"portal-card-desc"}>
{"Real-time complaint intelligence dashboard. Track, prioritize & resolve civic issues by department."}
</div>

</div>

<div className={"portal-card adm"} onClick={(event) => { currentUser='admin';goTo('login-admin') }}>

<div className={"portal-card-icon"}>
{"🧭"}
</div>

<div className={"portal-card-title"}>
{"Admin Portal"}
</div>

<div className={"portal-card-desc"}>
{"Oversee every complaint, citizen and authority. Performance, SLA & audit trail."}
</div>

</div>

</div>

<div className={"features-row"}>

<div className={"feat-chip"}>
<span>
{"🛡️"}
</span>
{" GAN / AI-Fake Forensics"}
</div>

<div className={"feat-chip"}>
<span>
{"🎙️"}
</span>
{" Voice in 5 Languages"}
</div>

<div className={"feat-chip"}>
<span>
{"🌐"}
</span>
{" Auto Language Detection"}
</div>

<div className={"feat-chip"}>
<span>
{"📍"}
</span>
{" Geo-Tagged Reports"}
</div>

<div className={"feat-chip"}>
<span>
{"🤖"}
</span>
{" AI Classification"}
</div>

<div className={"feat-chip"}>
<span>
{"📊"}
</span>
{" Real-time Dashboard"}
</div>

</div>

</div>

</div>
  );
}
