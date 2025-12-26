import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const projects = [
    {
      title: "IFYBEST - Luxury Store",
      description: "A premium luxury e-commerce platform featuring elegant design, seamless shopping experience, and modern UI. Built with Next.js, Sanity CMS, and integrated payment solutions.",
      link: "https://ifybest-buikech.vercel.app",
      github: "https://github.com/giftbene6-jpg/Ifybest",
      tags: ["Next.js", "Sanity CMS", "Paystack", "TypeScript", "Tailwind CSS"]
    }
  ];

  return (
    <div className="container">
      <Hero />
      
      <section id="projects" style={{ marginTop: '5rem' }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: 800,
          marginBottom: '3rem',
          textAlign: 'center'
        }}>
          Featured <span style={{ color: 'var(--accent)' }}>Projects</span>
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project, index) => (
            <div key={index} className="fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{ 
        marginTop: '5rem',
        padding: '4rem 2rem',
        background: 'var(--secondary)',
        borderRadius: '1.5rem'
      }}>
        <div style={{
           maxWidth: '800px',
           margin: '0 auto',
           textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem' }}>About Me</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
            I am a passionate software engineer with a focus on creating elegant,
            performant, and user-centric web applications. I specialize in <strong>fullstack development</strong>, 
            building seamless experiences across <strong>frontend and backend</strong>, while integrating cutting-edge 
            <strong> AI solutions</strong> to enhance functionality and user experience.
          </p>
        </div>
      </section>
    </div>
  );
}
