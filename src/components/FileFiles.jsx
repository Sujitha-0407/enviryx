export default function FileFiles() {
  return (
<input type={"file"} id={"file-files"} accept={"image/*,video/*,application/pdf"} multiple={""} onChange={(event) => { handleFiles(event.currentTarget) }} />
  );
}
