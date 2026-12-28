export default function VaFileFiles() {
  return (
<input type={"file"} id={"va-file-files"} accept={"image/*,video/*"} multiple={""} onChange={(event) => { vaHandleFiles(event.currentTarget) }} />
  );
}
