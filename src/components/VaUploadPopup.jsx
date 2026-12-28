export default function VaUploadPopup() {
  return (
<div className={"upload-popup"} id={"va-upload-popup"}>

<div className={"popup-handle"} />

<div className={"popup-title"}>
{"📸 Add Photos / Videos for Complaint"}
</div>

<div className={"popup-opts"}>

<div className={"popup-opt"} onClick={(event) => { vaUploadCamera() }}>
<div className={"opt-icon"}>
{"📷"}
</div>
<div className={"opt-label"}>
{"Camera"}
</div>
</div>

<div className={"popup-opt"} onClick={(event) => { vaUploadGallery() }}>
<div className={"opt-icon"}>
{"🖼️"}
</div>
<div className={"opt-label"}>
{"Gallery"}
</div>
</div>

<div className={"popup-opt"} onClick={(event) => { vaUploadFiles() }}>
<div className={"opt-icon"}>
{"📁"}
</div>
<div className={"opt-label"}>
{"Files"}
</div>
</div>

</div>

<div style={{"textAlign":"center","marginTop":"1rem","display":"flex","gap":"10px","justifyContent":"center"}}>

<button onClick={(event) => { vaSkipPhotos() }} style={{"background":"rgba(0,201,138,0.1)","border":"1px solid rgba(0,201,138,0.3)","borderRadius":"10px","padding":"9px 20px","color":"var(--g1)","fontFamily":"'IBM Plex Sans',sans-serif","fontSize":"0.85rem","cursor":"pointer"}}>
{"Skip Photos →"}
</button>

</div>

</div>
  );
}
