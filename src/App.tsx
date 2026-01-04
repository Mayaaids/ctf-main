import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import RoleSelection from './components/RoleSelection';
import DetectiveLogin from './components/DetectiveLogin';
import ChiefLogin from './components/ChiefLogin';
import WaitingRoom from './components/WaitingRoom';
import DetectiveDashboard from './components/DetectiveDashboard';
import ChiefDashboard from './components/ChiefDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/detective-login" element={<DetectiveLogin />} />
        <Route path="/chief-login" element={<ChiefLogin />} />
        <Route path="/waiting-room" element={<WaitingRoom />} />
        <Route path="/detective-dashboard" element={<DetectiveDashboard />} />
        <Route path="/chief-dashboard" element={<ChiefDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
