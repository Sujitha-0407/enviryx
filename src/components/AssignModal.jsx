export default function AssignModal() {
  return (
<div className={"modal-overlay"} id={"assign-modal"}>

<div className={"modal-box"}>

<h3>
{"📋 Assign / Add Note"}
</h3>

<select id={"assign-officer"}>

<option value={""}>
{"— Assign to Officer —"}
</option>

<option>
{"Officer Kumar"}
</option>
<option>
{"Officer Priya"}
</option>

<option>
{"Officer Rajan"}
</option>
<option>
{"Officer Meena"}
</option>
<option>
{"Officer Selvam"}
</option>

</select>

<textarea id={"assign-note"} placeholder={"Add an internal note or action plan…"} />

<div className={"modal-btns"}>

<button className={"modal-cancel"} onClick={(event) => { closeAssignModal() }}>
{"Cancel"}
</button>

<button className={"modal-confirm"} onClick={(event) => { confirmAssign() }}>
{"Assign →"}
</button>

</div>

</div>

</div>
  );
}
