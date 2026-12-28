export default function UploadPopup() {
  return (
<div className={"upload-popup"} id={"upload-popup"}>

<div className={"popup-handle"} />

<div className={"popup-title"}>
{"Add Photos / Videos"}
</div>

<div className={"popup-opts"}>

<div className={"popup-opt"} onClick={(event) => { triggerCamera() }}>
<div className={"opt-icon"}>
{"📷"}
</div>
<div className={"opt-label"}>
{"Camera"}
</div>
</div>

<div className={"popup-opt"} onClick={(event) => { triggerGallery() }}>
<div className={"opt-icon"}>
{"🖼️"}
</div>
<div className={"opt-label"}>
{"Photos"}
</div>
</div>

<div className={"popup-opt"} onClick={(event) => { triggerFiles() }}>
<div className={"opt-icon"}>
{"📁"}
</div>
<div className={"opt-label"}>
{"Files"}
</div>
</div>

</div>

<div style={{"textAlign":"center","marginTop":"1.2rem"}}>

<button onClick={(event) => { closeUploadPopup() }} style={{"background":"transparent","border":"1px solid rgba(255,255,255,0.15)","borderRadius":"10px","padding":"9px 24px","color":"rgba(255,255,255,0.5)","fontFamily":"'IBM Plex Sans',sans-serif","fontSize":"0.85rem","cursor":"pointer"}}>
{"Cancel"}
</button>

</div>

</div>
  );
}
