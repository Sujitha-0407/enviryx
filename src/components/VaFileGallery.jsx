export default function VaFileGallery() {
  return (
<input type={"file"} id={"va-file-gallery"} accept={"image/*,video/*"} multiple={""} onChange={(event) => { vaHandleFiles(event.currentTarget) }} />
  );
}
