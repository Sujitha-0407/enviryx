export default function FileCamera() {
  return (
<input type={"file"} id={"file-camera"} accept={"image/*,video/*"} capture={"environment"} multiple={""} onChange={(event) => { handleFiles(event.currentTarget) }} />
  );
}
