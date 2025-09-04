import React, { useState } from 'react';
import NavTools from './Components/NavTools';
import Feed from './Components/Feed';
import CreateOffer from './Components/CreateOffer';
import DisplayOffer from './Components/DisplayOffer';
import './App.css';
import LogoAndProfile from './Components/LogoAndProfile';
import { ViewProvider, useView } from "./CurrentViewContext.jsx";
import CreateNeedOffer from './Components/CreateNeedOffer';
import RegisterForm from './Components/RegisterForm.jsx';
import { LoaderProvider } from './LoaderContext.jsx';
import Loader from "./Components/Loader.jsx";
import Search from './Components/Search.jsx';
import Notifications from './Components/Notifications.jsx';

function App() {
  const { currentView } = useView();
  const [selectedOffer, setSelectedOffer] = useState(null);

  return (
    <LoaderProvider>
      <LogoAndProfile />
      <NavTools />

        {currentView === "feed" && (
          <Feed setSelectedOffer={setSelectedOffer} />
        )}
      {currentView === "create" && <CreateOffer />}
      {currentView === "search" && (
        <Search setSelectedOffer={setSelectedOffer} />)}
      {currentView === "display" && (
        <DisplayOffer offer={selectedOffer} />
      )}
      {currentView === "notifications" && <Notifications />}
      {currentView === "register" && <RegisterForm />}
      {currentView === "create-need" && <CreateNeedOffer offer={selectedOffer} />}
      {currentView === "profile" && <div>User's Profile Comming Soon...</div>}
      <Loader />
    </LoaderProvider>
  );
}

export default App;
