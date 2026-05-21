import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { DevicePage } from './pages/DevicePage';
import { RealStoriesPage } from './pages/RealStoriesPage';
import { SciencePage } from './pages/SciencePage';
import { PlansPage } from './pages/PlansPage';
import { ReachUsPage } from './pages/ReachUsPage';

export default function App() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<DevicePage />} />
        <Route path="/real-stories" element={<RealStoriesPage />} />
        <Route path="/science" element={<SciencePage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/reach-us" element={<ReachUsPage />} />
        <Route path="*" element={<DevicePage />} />
      </Routes>
    </div>
  );
}
