import { useState } from 'react';
import Link from 'next/link';
import { navLinks } from '../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Reshami Public School home">
        <img src="/logo.jpeg" alt="Reshami Public School logo" />
        <span>
          <strong>Reshami Public School</strong>
          <small>Atariya, Ghazipur</small>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navLinks.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>

      <a className="header-call" href="tel:+919415894772">
        Call Now
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a href="tel:+919415894772" onClick={() => setOpen(false)}>
            +91 94158 94772
          </a>
        </nav>
      )}
    </header>
  );
}
