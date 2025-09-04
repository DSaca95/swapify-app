import { Routes, Route } from "react-router-dom";
import Feed from "../Components/Feed";
import CreateOffer from "../Components/CreateOffer";
import DisplayOffer from "../Components/DisplayOffer";
import Search from "../Components/Search";
import RegisterForm from "../Components/RegisterForm";
import CreateNeedOffer from "../Components/CreateNeedOffer";
import Notifications from "../Components/Notifications";
import SignIn from "../Components/SignIn";
import Profile from "../Components/Profile";
import PrivateRoutes from "./PrivateRoutes";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PrivateRoutes/>}>
                <Route path='/profile' element={<Profile/>}/>
                <Route path='/post' element={<CreateOffer />} />
            </Route>
            <Route path='/login' element={<SignIn/>}/>
            <Route path='/' element={<Feed />} />
            <Route path='/search' element={<Search />} />
            <Route path='/display-post' element={<DisplayOffer />} />
            <Route path='/register' element={<RegisterForm />} />
            <Route path='/need-offer' element={<CreateNeedOffer/>} />
            <Route path='/notifications' element={<Notifications/>}/>
        </Routes>
    )
}