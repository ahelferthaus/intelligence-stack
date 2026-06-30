import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TheCake from './pages/TheCake';
import AITransformation from './pages/AITransformation';
import ThematicFramework from './pages/ThematicFramework';
import Methodology from './pages/Methodology';
import Companies from './pages/Companies';
import EnergyFoundation from './pages/EnergyFoundation';
import ThematicCase from './pages/ThematicCase';
import Timeline from './pages/Timeline';
import Disclosures from './pages/Disclosures';

const baseUrl = import.meta.env.BASE_URL;
const basename = baseUrl === '/' || baseUrl === './' ? undefined : baseUrl.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-cake" element={<TheCake />} />
          <Route path="/ai-transformation" element={<AITransformation />} />
          <Route path="/thematic-framework" element={<ThematicFramework />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/energy-foundation" element={<EnergyFoundation />} />
          <Route path="/thematic-case" element={<ThematicCase />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/disclosures" element={<Disclosures />} />

          {/* Redirects from the former PWRX routes */}
          <Route path="/the-stack" element={<Navigate to="/the-cake" replace />} />
          <Route path="/energy" element={<Navigate to="/the-cake#energy" replace />} />
          <Route path="/data-centers" element={<Navigate to="/the-cake#data" replace />} />
          <Route path="/investment" element={<Navigate to="/ai-transformation" replace />} />
          <Route path="/themes" element={<Navigate to="/thematic-framework" replace />} />
          <Route path="/about-pwrx" element={<Navigate to="/energy-foundation" replace />} />
          <Route path="/why-pwrx" element={<Navigate to="/energy-foundation" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
