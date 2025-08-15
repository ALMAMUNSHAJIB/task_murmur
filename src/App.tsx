import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Profile from './components/Profile';
import Timeline from './components/Timeline';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Timeline />} />
        <Route path="/me" element={<Profile />} />
        {/* <Route path="/users/:id" element={<UserProfile />} />
        <Route path="/murmurs/:id" element={<MurmurDetail />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
