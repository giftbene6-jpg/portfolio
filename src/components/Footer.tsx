const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 1rem',
            borderTop: '1px solid rgba(148, 163, 184, 0.1)',
            background: 'rgba(2, 6, 23, 0.5)',
            marginTop: '5rem'
        }}>
            <div className="container" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2rem'
            }}>
                <div style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--text-main)'
                }}>
                    Portfolio<span style={{ color: 'var(--accent)' }}>.</span>
                </div>
                <ul style={{
                    display: 'flex',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem'
                }}>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="mailto:chinyerebene37@gmail.com">Contact</a></li>
                </ul>
                <div style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    textAlign: 'center'
                }}>
                    © {new Date().getFullYear()} Professional Portfolio. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
