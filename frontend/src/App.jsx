import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Preloader from './components/Preloader.jsx';
import BackToTop from './components/BackToTop.jsx';
import ClientScripts from './components/ClientScripts.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Team from './pages/Team.jsx';
import Contact from './pages/Contact.jsx';
import Thanks from './pages/Thanks.jsx';
import NotFound from './pages/NotFound.jsx';

/**
 * Root application component.
 * Layout structure:
 *   <Preloader />
 *   <Header />
 *   <main>
 *     <Routes>…</Routes>
 *   </main>
 *   <Footer />
 *   <BackToTop />
 *
 * Vendor JS (Bootstrap, AOS, Swiper, GLightbox) is loaded via <script defer>
 * in index.html. ClientScripts.jsx wires up AOS / Swiper / GLightbox after
 * every route change.
 */
export default function App() {
  const location = useLocation();

  // Update document.title on route change — basic per-route SEO.
  useEffect(() => {
    const route = location.pathname;
    let title = 'MJ Programmers — Powerful Digital Solutions';
    if (route.startsWith('/about')) title = 'About Us | MJ Programmers';
    else if (route.startsWith('/services/')) title = `${route.split('/').pop().replace(/-/g, ' ')} | MJ Programmers`;
    else if (route.startsWith('/services')) title = 'Our Services | MJ Programmers';
    else if (route.startsWith('/team')) title = 'Our Team | MJ Programmers';
    else if (route.startsWith('/contact')) title = 'Contact Us | MJ Programmers';
    else if (route.startsWith('/thanks')) title = 'Thank You | MJ Programmers';
    document.title = title;
  }, [location.pathname]);

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Header />
      <main id="main" className="route-enter" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thanks" element={<Thanks />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <ClientScripts />
    </>
  );
}
