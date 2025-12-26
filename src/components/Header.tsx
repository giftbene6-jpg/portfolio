'use client';

import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        padding: "1.5rem 0",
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
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "var(--text-main)",
          }}
        >
          Benedict <span style={{ color: "var(--accent)" }}>Angelina.</span>
        </Link>
        <ul
          style={{
            display: "flex",
            gap: "2rem",
            fontSize: "0.9rem",
            fontWeight: 500,
          }}
        >
          <li>
            <Link href="#home">Home</Link>
          </li>
          <li>
            <Link href="#projects">Projects</Link>
          </li>
          <li>
            <Link href="#about">About</Link>
          </li>
          <li>
                <a 
                    href="https://wa.me/2348121787977?text=Hello%20Benedict!%20I'm%20reaching%20out%20from%20your%20portfolio.%20I'm%20interested%20in%20your%20AI%20automation%20and%20software%20engineering%20services.%20Let's%20chat!" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                        background: 'var(--accent)',
                        color: 'white',
                        padding: '0.6rem 1.25rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        transition: 'all 0.2s ease'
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
