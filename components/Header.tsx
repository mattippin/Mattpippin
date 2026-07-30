'use client';

import Link from 'next/link';
import { useState } from 'react';
import { primaryNav, SITE } from '@/lib/constants';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="announcement" role="note">
        <span>Free carbon-conscious shipping over $49</span>
        <span aria-hidden="true">•</span>
        <span>Vet-reviewed wellness education</span>
        <span aria-hidden="true">•</span>
        <Link href="/veteran-owned">Veteran owned</Link>
      </div>
      <nav className="nav-shell" aria-label="Primary navigation">
        <Link className="brand" href="/" aria-label={`${SITE.name} home`}>
          <span className="brand-mark" aria-hidden="true">MB</span>
          <span>
            <strong>{SITE.name}</strong>
            <small>Organic pet wellness</small>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">☰</span>
          Menu
        </button>

        <div id="primary-menu" className={`nav-links ${open ? 'is-open' : ''}`}>
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link className="nav-search" href="/shop#smart-search">Search</Link>
          <Link className="icon-button" href="/account-dashboard" aria-label="Account dashboard">♡</Link>
          <Link className="cart-pill" href="/checkout" aria-label="Checkout with 3 items">
            <span>Cart</span>
            <strong>3</strong>
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
