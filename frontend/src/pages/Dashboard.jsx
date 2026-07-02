import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, Leaf, Film, Train, Zap, Trash, Sun, 
  Droplet, Network, Users, BookOpen, Coffee, Monitor, Briefcase, 
  FileText, Calendar, Home, Plane, Car, Building, Recycle
} from 'lucide-react';

const projects = [
  { name: "Bharat Ayurveda (Next Big Elixir)", path: "/ayurveda", icon: Leaf, color: "var(--color-mint)", desc: "Holistic healing and natural formulations." },
  { name: "Algo Sandbox Studio", path: "/algo", icon: Network, color: "var(--color-indigo)", desc: "Visual algorithmic flow builder." },
  { name: "Next Big Cinema", path: "/cinema", icon: Film, color: "var(--color-saffron)", desc: "Revolutionizing the entertainment industry." },
  { name: "Next Big Rail", icon: Train, color: "var(--color-sky)", desc: "Advanced railway networks and logistics." },
  { name: "Next Big EV", icon: Zap, color: "var(--color-mint)", desc: "Electric vehicle ecosystem and infrastructure." },
  { name: "Next Big Waste", icon: Trash, color: "var(--color-indigo)", desc: "Sustainable waste management solutions." },
  { name: "Next Big Road-solar", icon: Sun, color: "var(--color-saffron)", desc: "Solar-integrated smart roadways." },
  { name: "Next Big Water", icon: Droplet, color: "var(--color-sky)", desc: "Water conservation and purification." },
  { name: "Next Big Decentralised System", icon: Network, color: "var(--color-mint)", desc: "App, Civilisation, Human, CCTV." },
  { name: "Next Big Meets", icon: Users, color: "var(--color-indigo)", desc: "Next-gen conferencing and gatherings." },
  { name: "Next Big Exam", icon: BookOpen, color: "var(--color-saffron)", desc: "Secure and scalable examination platforms." },
  { name: "Next Big Lifestyle", icon: Coffee, color: "var(--color-sky)", desc: "Enhancing daily living experiences." },
  { name: "Next Big Schooling", icon: BookOpen, color: "var(--color-mint)", desc: "Modernizing education and classrooms." },
  { name: "Next Big IT Solutions", icon: Monitor, color: "var(--color-indigo)", desc: "Cutting-edge software and infrastructure." },
  { name: "Next Big Employment", icon: Briefcase, color: "var(--color-saffron)", desc: "Connecting talent with opportunity." },
  { name: "Next Big SOP Systems", icon: FileText, color: "var(--color-sky)", desc: "Standard operating procedure automation." },
  { name: "Next Big Event", icon: Calendar, color: "var(--color-mint)", desc: "Managing large-scale events seamlessly." },
  { name: "Next Big Club House", icon: Users, color: "var(--color-indigo)", desc: "Exclusive community and networking spaces." },
  { name: "Next Big MySpace Dairy-workspace", icon: Home, color: "var(--color-saffron)", desc: "Personalized workspace environments." },
  { name: "Next Big IP (Law, Police, Housing)", icon: FileText, color: "var(--color-sky)", desc: "Intellectual property and civic tech." },
  { name: "Next Big Aeropolis", icon: Plane, color: "var(--color-mint)", desc: "Aviation-centric urban development." },
  { name: "Next Big Car", icon: Car, color: "var(--color-indigo)", desc: "Next generation automotive technology." },
  { name: "Next Big City", icon: Building, color: "var(--color-saffron)", desc: "Smart city infrastructure and planning." },
  { name: "Next Big Recycled City", icon: Recycle, color: "var(--color-sky)", desc: "Circular economy urban living." },
  { name: "Next Big Tech", icon: Monitor, color: "var(--color-mint)", desc: "Frontier technology and hardware." },
  { name: "Next Big Energy", icon: Zap, color: "var(--color-indigo)", desc: "Renewable energy grids and storage." }
];

export default function Dashboard() {
  const [heroProject, setHeroProject] = useState(projects[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * projects.length);
      setHeroProject(projects[randomIdx]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <section style={{ 
        textAlign: 'center', 
        marginTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative'
      }}>
        <div className="glass-panel" style={{ padding: '4rem 2rem', maxWidth: '800px', width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.5)', borderRadius: '2rem', marginBottom: '2rem', border: '1px solid rgba(255,255,255,0.8)' }}>
            <Sparkles size={16} color="var(--color-text)" />
            <span style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 600 }}>TEACH AI AGENTS TO MAKE BEAUTIFUL DECISIONS</span>
          </div>
          
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: '1.1', fontWeight: 800, color: 'var(--color-text)' }}>
            Bharat <span className="text-gradient">Next Big Thing</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem', fontWeight: 400 }}>
            The next big step in integrating ancient wisdom with quantum-linguistic computational architecture.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to={heroProject.path ? "/project-blog" : "#"} state={{ project: { ...heroProject, icon: undefined } }} style={{ textDecoration: 'none' }}>
              <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
                Explore {heroProject.name.split(' (')[0]} <ArrowRight size={20} />
              </button>
            </Link>
            <Link to="/project-blog" state={{ project: { ...projects.find(p => p.name === "Algo Sandbox Studio"), icon: undefined } }} style={{ textDecoration: 'none' }}>
              <button className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Algo Sandbox
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Overview */}
      <section>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', fontWeight: 700 }}>
          Our Core <span style={{ color: 'var(--color-indigo)' }}>Ecosystem</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {projects.map((proj, idx) => {
            const Icon = proj.icon;
            
            const cardContent = (
              <div className="glass-panel card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: proj.color, padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem', width: 'fit-content', boxShadow: '0 4px 14px rgba(74, 64, 54, 0.1)' }}>
                  <Icon size={28} color="var(--color-text)" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: 700, color: 'var(--color-text)' }}>{proj.name}</h3>
                <p style={{ color: 'var(--color-text-muted)', flex: 1, lineHeight: '1.5', fontSize: '0.95rem' }}>
                  {proj.desc}
                </p>
                {proj.path ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem', color: 'var(--color-text)', fontWeight: 600 }}>
                    Launch Project <ArrowRight size={16} />
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>
                    In Development
                  </div>
                )}
              </div>
            );

            return (
              <Link key={idx} to="/project-blog" state={{ project: { ...proj, icon: undefined } }} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
