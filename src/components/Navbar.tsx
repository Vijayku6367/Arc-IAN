import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { NAV_ITEMS } from '../constants';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const go = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
        <div className="flex items-center">
          <Link to="/" aria-label="PureFlow home" className="flex items-center">
            <Logo />
          </Link>
        </div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-gray-900 rounded-full px-2 py-1.5 items-center gap-1">
          {NAV_ITEMS.map((item) =>
            isActive(item.path) ? (
              <button
                key={item.key}
                type="button"
                onClick={() => go(item.path)}
                className="bg-white text-gray-900 text-sm font-medium px-4 py-1.5 rounded-full"
              >
                {item.key}
              </button>
            ) : (
              <button
                key={item.key}
                type="button"
                onClick={() => go(item.path)}
                className="text-gray-300 text-sm font-medium px-4 py-1.5 rounded-full hover:text-white transition-colors"
              >
                {item.key}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          className="hidden md:flex bg-gray-900 text-white text-sm font-medium px-5 py-2 rounded-full items-center gap-2 hover:bg-gray-700 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
          Reserve Yours
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-gray-900 p-1"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-white pt-16 pb-6 px-5 shadow-lg flex flex-col gap-1 md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => go(item.path)}
              className="text-gray-800 text-base font-medium py-3 border-b border-gray-100 text-left hover:text-gray-500 transition-colors"
            >
              {item.key}
            </button>
          ))}
          <button
            type="button"
            className="mt-4 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-full flex items-center gap-2 justify-center hover:bg-gray-700 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
            Reserve Yours
          </button>
        </div>
      )}
    </>
  );
}
