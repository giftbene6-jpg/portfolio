'use client';

import React from 'react';

interface ProjectCardProps {
    title: string;
    description: string;
    link: string;
    github?: string;
    tags: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, link, github, tags }) => {
    return (
        <div className="glass-panel" style={{
            padding: '1.5rem',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'transform 0.3s ease, border-color 0.3s ease',
        }}>
            <div style={{
                display: 'flex',
                gap: '0.4rem',
                flexWrap: 'wrap'
            }}>
                {tags.map(tag => (
                    <span key={tag} style={{
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '0.2rem 0.6rem',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: 'var(--accent)',
                        borderRadius: '100px',
                        fontWeight: 600
                    }}>{tag}</span>
                ))}
            </div>
            <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontWeight: 700 }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{description}</p>
            
            <div style={{
                marginTop: 'auto',
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap'
            }}>
                <a href={link} target="_blank" rel="noopener noreferrer" style={{
                    flex: '1',
                    minWidth: '120px',
                    padding: '0.6rem 1rem',
                    background: 'var(--accent)',
                    color: 'white',
                    fontWeight: 600,
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    transition: 'all 0.3s ease',
                    border: '2px solid var(--accent)'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.3)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }}>
                    <span>🚀</span> Live Demo
                </a>
                
                {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" style={{
                        flex: '1',
                        minWidth: '120px',
                        padding: '0.6rem 1rem',
                        background: 'transparent',
                        color: 'var(--accent)',
                        fontWeight: 600,
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.4rem',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        transition: 'all 0.3s ease',
                        border: '2px solid var(--accent)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--accent)';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--accent)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <span>⚡</span> Source
                    </a>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;
