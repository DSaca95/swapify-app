import './App.css';
import { LoaderProvider } from './LoaderContext.jsx';
import { BrowserRouter as Router} from 'react-router-dom';
import LogoAndProfile from './Components/LogoAndProfile';
import NavTools from './Components/NavTools';
import AppRoutes from './routes/AppRoutes.jsx';
import Loader from "./Components/Loader.jsx";
import { AuthProvider } from './AuthContext.jsx';

export default function App() {
  return (
    <LoaderProvider>
      <AuthProvider>
        <Router>
          <LogoAndProfile />
          <NavTools />
          <AppRoutes />
        </Router>
        <Loader />
      </AuthProvider>
    </LoaderProvider>
  );
}
