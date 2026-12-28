export default function VoiceFab() {
  return (
<button className={"voice-fab"} id={"voice-fab"} style={{"display":"none"}} onClick={(event) => { openVoiceAssistant() }} title={"Voice Assistant"}>
{"🎙️"}
</button>
  );
}
