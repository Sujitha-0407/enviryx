import { useEffect } from 'react';
import Landing from './components/Landing.jsx';
import LoginCitizen from './components/LoginCitizen.jsx';
import LoginAuthority from './components/LoginAuthority.jsx';
import UserDash from './components/UserDash.jsx';
import AuthDash from './components/AuthDash.jsx';
import LoginAdmin from './components/LoginAdmin.jsx';
import AdminDash from './components/AdminDash.jsx';
import AdModal from './components/AdModal.jsx';
import VoiceModal from './components/VoiceModal.jsx';
import PopupOverlay from './components/PopupOverlay.jsx';
import UploadPopup from './components/UploadPopup.jsx';
import VaUploadOverlay from './components/VaUploadOverlay.jsx';
import VaUploadPopup from './components/VaUploadPopup.jsx';
import AssignModal from './components/AssignModal.jsx';
import FxModal from './components/FxModal.jsx';
import FileCamera from './components/FileCamera.jsx';
import FileGallery from './components/FileGallery.jsx';
import FileFiles from './components/FileFiles.jsx';
import VaFileCamera from './components/VaFileCamera.jsx';
import VaFileGallery from './components/VaFileGallery.jsx';
import VaFileFiles from './components/VaFileFiles.jsx';
import VoiceFab from './components/VoiceFab.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  // Load the app logic once, after React has put the markup on the page.
  useEffect(() => {
    if (document.getElementById('app-logic')) return;
    const script = document.createElement('script');
    script.id = 'app-logic';
    script.src = './app.js';
    script.onload = () => document.body.appendChild(Object.assign(document.createElement('script'), { src: './api.js' }));
    document.body.appendChild(script);
  }, []);

  return (
    <>
      <Landing />
      <LoginCitizen />
      <LoginAuthority />
      <UserDash />
      <AuthDash />
      <LoginAdmin />
      <AdminDash />
      <AdModal />
      <VoiceModal />
      <PopupOverlay />
      <UploadPopup />
      <VaUploadOverlay />
      <VaUploadPopup />
      <AssignModal />
      <FxModal />
      <FileCamera />
      <FileGallery />
      <FileFiles />
      <VaFileCamera />
      <VaFileGallery />
      <VaFileFiles />
      <VoiceFab />
      <Toast />
    </>
  );
}
