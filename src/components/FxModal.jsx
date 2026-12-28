export default function FxModal() {
  return (
<div className={"modal-overlay"} id={"fx-modal"} onClick={(event) => { if(event.target===event.currentTarget)event.currentTarget.classList.remove('open') }}>

<div className={"modal-box fx-box"}>

<h3>
{"🛡️ Evidence authenticity report"}
</h3>

<div id={"fx-body"} />

<p className={"fx-note"}>
{"Automated screening: metadata, GAN spectral peaks, sensor noise, edit/splice scan, photo reuse, photo age and GPS match. It flags suspicious evidence for an officer; it cannot prove a photo is real or fake."}
</p>

<div className={"modal-btns"}>
<button className={"modal-cancel"} onClick={(event) => { document.getElementById('fx-modal').classList.remove('open') }}>
{"Close"}
</button>
</div>

</div>

</div>
  );
}
