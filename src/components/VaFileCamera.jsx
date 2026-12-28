export default function VaFileCamera() {
  return (
<input type={"file"} id={"va-file-camera"} accept={"image/*,video/*"} capture={"environment"} multiple={""} onChange={(event) => { vaHandleFiles(event.currentTarget) }} />
  );
}
