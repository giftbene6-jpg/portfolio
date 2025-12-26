'use client';

import Link from "next/link";
import React from "react";

const Header = () => {
  const [navVisible, setNavVisible] = React.useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        padding: "1rem 0",
        background: "rgba(2, 6, 23, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
      }}
    >
      <nav
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: "clamp(1.2rem, 4vw, 1.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "var(--text-main)",
            whiteSpace: "nowrap",
            zIndex: 1001
          }}
        >
          Benedict <span style={{ color: "var(--accent)" }}>Angelina.</span>
        </Link>

        <button 
          className="mobile-nav-toggle"
          aria-controls="primary-navigation"
          aria-expanded={navVisible}
          onClick={() => setNavVisible(!navVisible)}
        >
          {navVisible ? (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          ) : (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          )}
        </button>

        <ul
          id="primary-navigation"
          className="nav-menu"
          data-visible={navVisible}
          style={{
            display: "flex",
            gap: "2rem",
            fontSize: "0.9rem",
            fontWeight: 500,
            alignItems: "center",
          }}
        >
          <li>
            <Link href="#home" onClick={() => setNavVisible(false)}>Home</Link>
          </li>
          <li>
            <Link href="#projects" onClick={() => setNavVisible(false)}>Projects</Link>
          </li>
          <li>
            <Link href="#about" onClick={() => setNavVisible(false)}>About</Link>
          </li>
          <li>
                <a 
                    href="https://wa.me/2348121787977?text=Hello%20Benedict!%20I'm%20reaching%20out%20from%20your%20portfolio.%20I'm%20interested%20in%20your%20AI%20automation%20and%20software%20engineering%20services.%20Let's%20chat!" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => setNavVisible(false)}
                    style={{
                        background: 'var(--accent)',
                        color: 'white',
                        padding: '0.6rem 1.25rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    Contact Me
                </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
