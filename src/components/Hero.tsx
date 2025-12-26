'use client';

const Hero = () => {
    return (
        <section id="home" className="fade-in" style={{
            paddingTop: '8rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem'
        }}>
            {/* Profile Image */}
            <div className="float glow-animation" style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid var(--accent)',
                position: 'relative',
                background: 'var(--secondary)'
            }}>
                <img 
                    src="/profile.jpg" 
                    alt="Profile" 
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top'
                    }}
                />
            </div>

            <p style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.2em'
            }}>
                I am Benedict Angelina
            </p>
            <h1 style={{
                fontSize: 'clamp(2rem, 8vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.05em'
            }}>
                Crafting <span style={{ color: 'var(--accent)' }}>Digital Experiences</span><br />
                with Precision & Purpose.
            </h1>
            <p style={{
                fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                color: 'var(--text-muted)',
                maxWidth: '600px',
                margin: '0 auto',
                padding: '0 1rem'
            }}>
                I am a Software Engineer specializing in <strong>fullstack development (frontend and backend)</strong> and <strong>AI Integration</strong>, building robust, 
                scalable applications that solve real-world problems.
            </p>
            <div style={{
                marginTop: '1rem',
                display: 'flex',
                gap: '1rem'
            }}>
                <a href="#projects" style={{
                    background: 'var(--accent)',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease',
                    display: 'inline-block'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    View My Work
                </a>
                <a href="#about" style={{
                    border: '1px solid var(--border)',
                    color: 'var(--text-main)',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.2s ease',
                    display: 'inline-block'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    Read About Me
                </a>
            </div>
        </section>
    );
};

export default Hero;
