import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const projects = [
    {
      title: "Ensure Services - Tech & Hardware Store",
      description: "A modern tech and office supplies e-commerce storefront featuring authentic iPhones, HP & Lenovo laptops, and Canon & HP printers, complete with video showcases, search, cart drawer, Paystack checkout with automatic receipts sent to the signed-in user's email, and an admin dashboard.",
      link: "https://ensure-blond.vercel.app",
      github: "https://github.com/giftbene6-jpg/Ensure",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Paystack"]
    },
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
      
      <section id="projects" style={{ marginTop: 'clamp(3rem, 10vw, 5rem)' }}>
        <h2 style={{
          fontSize: 'clamp(1.5rem, 5vw, 2rem)',
          fontWeight: 800,
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Featured <span style={{ color: 'var(--accent)' }}>Projects</span>
        </h2>
        
        <div className="responsive-grid">
          {projects.map((project, index) => (
            <div key={index} className="fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{ 
        marginTop: 'clamp(3rem, 10vw, 5rem)',
        padding: 'clamp(2rem, 5vw, 4rem) 1.5rem',
        background: 'var(--secondary)',
        borderRadius: '1.5rem'
      }}>
        <div style={{
           maxWidth: '800px',
           margin: '0 auto',
           textAlign: 'center'
        }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', fontWeight: 800, marginBottom: '1.5rem' }}>About Me</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
            I am a passionate web developer specializing in <strong>front-end development</strong>, with a focus on creating elegant,
            responsive, and user-centric web applications. I care about clean interfaces, smooth interactions, and
            fast, accessible experiences that feel great on every screen.
          </p>
        </div>
      </section>
    </div>
  );
}
