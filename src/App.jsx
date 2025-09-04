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
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom' ;
import Notifications from './Components/Notifications.jsx';
import {Navigate, Outlet} from "react-router-dom";
import SignIn from './Components/SignIn.jsx';
import Profile from './Components/Profile.jsx';
import { useState, useEffect } from 'react';
import {auth} from "./firebase";
import { onAuthStateChanged } from 'firebase/auth';

const PrivateRoutes = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading...</p>;

  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default function App() {
  return (
    <LoaderProvider>
      <Router>
        <LogoAndProfile />
        <NavTools />
          <Routes>
            <Route element={<PrivateRoutes/>}>
              <Route path='/profile' element={<Profile/>}/>
            </Route>
            <Route path='/login' element={<SignIn/>}/>
            <Route path='/' element={<Feed />} />
            <Route path='/post' element={<CreateOffer />} />
            <Route path='/search' element={<Search />} />
            <Route path='/display-post' element={<DisplayOffer />} />
            <Route path='/register' element={<RegisterForm />} />
            <Route path='/need-offer' element={<CreateNeedOffer/>} />
            <Route path='/notifications' element={<Notifications/>}/>
          </Routes>
      </Router>
      <Loader />
    </LoaderProvider>
  );
}
