import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { NAV_LINKS, PAGE_META } from '../config.js';
import { CtaLink } from './ui.jsx';

function Nav({ cta }) {
  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="brand" aria-label="Commonwork home">
          Ashable
        </Link>
        <nav className="nav__links" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <CtaLink cta={cta} className="btn btn--primary" />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer__inner">
        <hr />
        <div className="footer__details">
          <span className="serif footer__brand">Ashable</span>
          <span className="footer__tag">{'Recycled construction materials  /  Singapore'}</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] || PAGE_META['/'];

  useEffect(() => {
    document.title = meta.title;
  }, [meta]);

  return (
    <>
      <Nav cta={meta.cta} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
