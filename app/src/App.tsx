import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TheStack from './pages/TheStack';
import Companies from './pages/Companies';
import Energy from './pages/Energy';
import DataCenters from './pages/DataCenters';
import Investment from './pages/Investment';
import Timeline from './pages/Timeline';
import Themes from './pages/Themes';
import AboutPWRX from './pages/AboutPWRX';

const baseUrl = import.meta.env.BASE_URL;
const basename = baseUrl === '/' || baseUrl === './'
  ? undefined
  : baseUrl.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-stack" element={<TheStack />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/energy" element={<Energy />} />
          <Route path="/data-centers" element={<DataCenters />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/themes" element={<Themes />} />
          <Route path="/about-pwrx" element={<AboutPWRX />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
