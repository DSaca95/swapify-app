    import React from 'react';
    import NavTools from './Components/NavTools';
    import Feed from './Components/Feed';
    import CreateOffer from './Components/CreateOffer';
    import DisplayOffer from './Components/DisplayOffer';
    import './App.css';
    import LogoAndProfile from './Components/LogoAndProfile';

    import CreateNeedOffer from './Components/CreateNeedOffer';
    import RegisterForm from './Components/RegisterForm.jsx';
    import { LoaderProvider } from './LoaderContext.jsx';
    import Loader from "./Components/Loader.jsx";
    import Search from './Components/Search.jsx';
    import { BrowserRouter, Routes, Route } from 'react-router-dom' ;

    function App() {

      return (
        <LoaderProvider>
        <BrowserRouter>
          <LogoAndProfile />
          <NavTools />
          <Routes>
            <Route path='/' element={<Feed />} />
            <Route path='/post' element={<CreateOffer />} />
            <Route path='/search' element={<Search />} />
            <Route path='/display-post' element={<DisplayOffer />} />
            <Route path='/register' element={<RegisterForm />} />
            <Route path='/need-offer' element={<CreateNeedOffer/>} />
            <Route path='/profile' element={<p>Profile comming soon...</p>} />

          </Routes>
        </BrowserRouter>
        <Loader />
        </LoaderProvider>
      /*  <LoaderProvider>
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
          {currentView === "notifications" && <div>Notifications Comming Soon...</div>}
          {currentView === "register" && <RegisterForm />}
          {currentView === "create-need" && <CreateNeedOffer offer={selectedOffer} />}
          {currentView === "profile" && <div>User's Profile Comming Soon...</div>}
          <Loader />
        </LoaderProvider> */
      );
    }

    export default App;
