export default function AdModal() {
  return (
<div className={"modal-overlay"} id={"ad-modal"}>

<div className={"modal-box"}>

<h3 id={"ad-mtitle"}>
{"Manage complaint"}
</h3>

<select id={"ad-dept"} />
<select id={"ad-off"} />
<select id={"ad-pri"} />
<select id={"ad-st"} />

<div className={"modal-btns"}>
<button className={"modal-cancel"} onClick={(event) => { document.getElementById('ad-modal').classList.remove('open') }}>
{"Cancel"}
</button>
<button className={"modal-confirm"} onClick={(event) => { saveAdEdit() }}>
{"Save changes"}
</button>
</div>

</div>

</div>
  );
}
