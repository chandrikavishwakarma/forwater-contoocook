import { lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { routeLoaders } from './routeLoaders';

const Services = lazy(routeLoaders['/services']);
const History = lazy(routeLoaders['/history']);
const Resources = lazy(routeLoaders['/resources']);
const OpenPosition = lazy(routeLoaders['/open-position']);
const Contact = lazy(routeLoaders['/contact']);

export default function App() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const warmRoutes = () => {
      Object.values(routeLoaders).forEach((load) => load());
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warmRoutes, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(warmRoutes, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="history" element={<History />} />
          <Route path="resources" element={<Resources />} />
          <Route path="open-position" element={<OpenPosition />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
