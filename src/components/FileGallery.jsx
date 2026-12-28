export default function FileGallery() {
  return (
<input type={"file"} id={"file-gallery"} accept={"image/*,video/*"} multiple={""} onChange={(event) => { handleFiles(event.currentTarget) }} />
  );
}
