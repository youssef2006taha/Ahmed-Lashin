import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { staticData } from './data/staticData';
// layout
import SiteLayout from './components/layout/SiteLayout';
// pages
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Projects from './pages/Projects/Projects';
import Contact from './pages/Contact/Contact';

import Toast from './components/ui/Toast';

function App() {
  const { theme } = useSelector((state) => state.ui);
  const { currentLang, dir } = useSelector((state) => state.lang);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = dir;
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme, currentLang, dir]);

  const sd = staticData[currentLang];

  return (
    <>
      <Routes>
        <Route element={<SiteLayout data={sd.layout} />}>
          <Route index element={<Home data={sd} />} />
          <Route path="about" element={<About data={sd} />} />
          <Route path="services" element={<Services data={sd} />} />
          <Route path="projects" element={<Projects data={sd} />} />
          <Route path="contact" element={<Contact data={sd} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

      <Toast/>
    </>
  );
}

export default App;