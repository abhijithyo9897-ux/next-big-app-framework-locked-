import React from 'react';
import { BookOpen, Leaf, Zap, Heart, Shield, Droplet, Globe, Sun } from 'lucide-react';

export default function Blog() {
  const blogSections = [
    {
      id: 1,
      title: "The Bio-Cosmic Healing Sanctuary",
      icon: <Sun size={28} color="var(--color-primary)" />,
      content: "We are building a definitive 'Codex of Natural Adaptation'—a comprehensive manual that supplements conventional hospital treatments with precise indigenous Ayurvedic and tribal protocols. By merging acute surgical intervention with an immersive natural rehabilitation environment, patients transition from artificial survival to natural vitality. Our dual-zone architecture involves an Interventional Core for acute trauma, and a Nature Adaptation Biome for holistic recovery. We replace synthetic painkillers, antibiotics, and antacids with micro-pixel precise botanical equivalents like Shallaki (for inflammation) and Amalaki (for gastric issues).",
      serviceOffer: "Experience our dual-zone ecosystem integrating state-of-the-art clinical care with pristine, forested Nature Adaptation Biomes. Step into the future of holistic recovery.",
      serviceLink: "#",
      serviceLinkText: "Book your Bio-Cosmic Healing Consultation"
    },
    {
      id: 2,
      title: "Advanced Botanical Pharmacology",
      icon: <Shield size={28} color="var(--color-primary)" />,
      content: "The pursuit of optimal plant-based medicine requires exact science. Raw botanical contraceptives and heavy toxins present significant biological challenges due to the 'Tolerance Paradox' and cellular stress. To safely integrate plants into medicine, we rely on Advanced Extraction Schemas like Supercritical CO2 Extraction and targeted solvent fractionation rather than simple boiling. We have established a tiered laboratory infrastructure to create a Universal Botanical Lifecycle Template. Furthermore, we have built a powerful Master Database of Indian plants categorizing herbs by Dosha alignment and functional bio-stacks.",
      serviceOffer: "Partner with our cutting-edge phytochemical testing labs, or explore our proprietary Botanical Lifecycle Database for formulation and wellness insights.",
      serviceLink: "#",
      serviceLinkText: "Access the Advanced Herbal Lab Network"
    },
    {
      id: 3,
      title: "Culinary Alchemy & Foundational Foods",
      icon: <Globe size={28} color="var(--color-primary)" />,
      content: "Transforming a basic dish into a masterpiece requires chemistry. We leverage flavor catalysts like acids to brighten dishes, umami boosters for depth, and targeted neutralizers to reset harsh metallic tastes. Building a healthy life starts with a structured Global Foundational Food System. We categorize core repeatable staples into pillars: Fermented Foundations for gut health, Grain & Carb Foundations for energy, and Protein Foundations for body repair. By structuring meals around these categories, we create perfectly balanced nutrition routines.",
      serviceOffer: "Subscribe to our 30-day global foundational food meal plans, meticulously optimized for Dosha balance, muscle gain, or cognitive performance.",
      serviceLink: "#",
      serviceLinkText: "Get Your Personalized Dietary Blueprint"
    },
    {
      id: 4,
      title: "Culinary Innovation: The 'Budli'",
      icon: <Zap size={28} color="var(--color-primary)" />,
      content: "Introducing the Budli (Bun + Idli)—the ultimate Bharat Burger. This masterpiece of fusion street food uses a steam-cut idli as a soft, pillowy bun, sandwiching a deep-fried medu vada that acts as a crispy patty. The vada's natural hole anchors a rich potato masala layer, while thick tomato and nariyal (coconut) chutneys add the perfect flavor contrast. It represents the perfect textural contrast and flavor balance, elevating traditional South Indian breakfast into a handheld premium fusion concept.",
      serviceOffer: "Bring the viral 'Budli' concept to your cafe or restaurant. We offer franchise consulting, recipe standardization, and commercial kitchen training.",
      serviceLink: "#",
      serviceLinkText: "Partner with Our Culinary Kitchen"
    },
    {
      id: 5,
      title: "Next-Gen Therapeutics & Solutions",
      icon: <Droplet size={28} color="var(--color-primary)" />,
      content: "We are redefining digestive relief through a scientifically structured approach to flatulence and constipation. Instead of just masking odors, our odorless internal formulations utilize Activated Coconut Charcoal and Shankh Bhasma to trap hydrogen sulfide, while standardized Haritaki extract gently clears bowel stagnation without cramping. For oral care in individuals with highly sensitive gums, we've formulated a soothing, 100% natural mouthwash using Himalayan pink salt, baking soda, and targeted herbal infusions like sage and clove.",
      serviceOffer: "Discover our tamper-evident, app-dispatched therapeutic goods, ranging from our odorless digestive bio-capsules to 100% natural oral care solutions and cosmetics.",
      serviceLink: "#",
      serviceLinkText: "Shop Proprietary Natural Solutions"
    },
    {
      id: 6,
      title: "The 'Forbidden Fitness' - Kalaripayattu",
      icon: <Heart size={28} color="var(--color-primary)" />,
      content: "We are reclaiming the ancient martial art of Kalaripayattu—once banned during the British colonial era—as the ultimate modern wellness and mobility program. Structured around three pillars (Meythari for fluid body conditioning, Kolthari for reflex mastery, and Kalari Chikitsa for healing and Marma awareness), this program serves as an antidote to the modern sedentary lifestyle. We market this as an exclusive 'Underground Kalari' experience, blending history, intense mobility, and deep mental focus.",
      serviceOffer: "Join our exclusive functional fitness retreats. Reclaim a banned heritage to unlock ultimate physical agility, mental resilience, and holistic longevity.",
      serviceLink: "#",
      serviceLinkText: "Enroll in 'Underground Kalari'"
    },
    {
      id: 7,
      title: "Eco-Rebellion & Forestry Initiatives",
      icon: <Leaf size={28} color="var(--color-primary)" />,
      content: "True wellness extends to the earth. We champion grassroots 'eco-rebellion' through community-led environmental regeneration. This includes guerrilla gardening, seed bombing neglected urban spaces, Miyawaki afforestation for rapid micro-forests, community vermicomposting, and micro-tasks like solitary bee tube drilling. We are also mapping massive green infrastructures, such as identifying the fastest-growing and highest oxygen-producing trees for specific regions (like Peepal and Neem for Uttar Pradesh) and exploring Memorial Conservation Forests.",
      serviceOffer: "Participate in our sponsored Miyawaki afforestation drives, learn vermicomposting techniques, or consult with our experts for sustainable urban agriculture.",
      serviceLink: "#",
      serviceLinkText: "Join Eco-Rebellion Initiatives"
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', paddingBottom: '3rem' }}>
      <header className="glass-panel card" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem',
        padding: '3rem',
        border: '1px solid var(--color-primary)'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          margin: 0, 
          display: 'flex', 
          alignItems: 'center', 
          gap: '1rem',
          color: 'var(--color-primary)'
        }}>
          <BookOpen size={48} color="var(--color-primary)" />
          Bharat Ayurveda
        </h1>
        <h2 style={{ fontSize: '1.8rem', margin: 0, color: 'var(--color-secondary)', fontWeight: 500 }}>
          The Next Big Elixir Project
        </h2>
        <p style={{ maxWidth: '900px', lineHeight: 1.7, color: 'var(--color-text)', marginTop: '1rem', fontSize: '1.1rem' }}>
          Welcome to a visionary initiative redefining human wellness, ecological integration, and holistic health. Through deep integration of ancient Ayurvedic wisdom, modern biotechnology, sustainable agriculture, and culinary innovation, we are laying the foundation for a closed-loop bio-integrated medical and lifestyle ecosystem.
        </p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {blogSections.map((section) => (
          <article 
            key={section.id} 
            className="glass-panel card" 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.5rem',
              padding: '2.5rem',
              borderTop: '4px solid var(--color-primary)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
                {section.icon}
              </div>
              <h3 style={{ margin: 0, fontSize: '1.4rem', color: 'var(--color-secondary)', lineHeight: 1.3 }}>
                {section.title}
              </h3>
            </div>
            
            <p style={{ margin: 0, color: 'var(--color-text-muted)', lineHeight: '1.8', flexGrow: 1, fontSize: '1.05rem' }}>
              {section.content}
            </p>
            
            <div style={{ 
              marginTop: '1.5rem',
              padding: '1.5rem',
              background: 'rgba(0, 0, 0, 0.15)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h4 style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-primary)' }}>
                Featured Service
              </h4>
              <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--color-text)' }}>
                {section.serviceOffer}
              </p>
              <a 
                href={section.serviceLink} 
                className="btn btn-secondary" 
                style={{ 
                  alignSelf: 'flex-start', 
                  textDecoration: 'none',
                  marginTop: '0.5rem',
                  padding: '0.6rem 1.2rem',
                  fontSize: '0.95rem',
                  fontWeight: 600
                }}
              >
                {section.serviceLinkText}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
