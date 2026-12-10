import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import Home from './pages/Home.jsx';
import Buyers from './pages/Buyers.jsx';
import Sellers from './pages/Sellers.jsx';
import Trust from './pages/Trust.jsx';
import Government from './pages/Government.jsx';
import Tender from './pages/Tender.jsx';

// HashRouter keeps routing client-side (URLs look like /#/buyers), so the
// site works on GitHub Pages without any server-side rewrite rules.
export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="buyers" element={<Buyers />} />
          <Route path="sellers" element={<Sellers />} />
          <Route path="trust" element={<Trust />} />
          <Route path="government" element={<Government />} />
          <Route path="tender" element={<Tender />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
