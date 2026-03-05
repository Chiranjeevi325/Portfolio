import { useEffect, useRef, useState } from 'react';
import { Code2, Database, Shield, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description: 'Building end-to-end web applications with modern technologies',
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Designing efficient database schemas and optimizing queries',
  },
  {
    icon: Shield,
    title: 'Security First',
    description: 'Implementing robust security measures and content protection',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing applications for speed and scalability',
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Let Me <span className="gradient-text">Introduce</span> Myself
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate <span className="text-primary font-medium">Full Stack Developer</span> and{' '}
              <span className="text-primary font-medium">Python Developer</span> with hands-on experience
              in building scalable web applications and secure backend systems.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Currently working at <span className="text-foreground font-medium">Mastishka Information Technologies Pvt Ltd</span>,
              I have contributed to the development of <span className="text-primary">Profirm360</span> platform
              and implemented advanced security features for <span className="text-primary">NoTutor</span> video
              streaming platform, including Signed URLs, Domain Locking, and Dynamic Watermarking.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My expertise spans across the entire development stack, from designing robust backend
              architectures with <span className="text-primary">Node.js</span> and{' '}
              <span className="text-primary">Express.js</span> to implementing secure authentication
              systems with <span className="text-primary">JWT</span> and optimizing{' '}
              <span className="text-primary">MySQL</span> databases.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {['Problem Solver', 'Team Player', 'Quick Learner', 'Detail Oriented'].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 rounded-full bg-muted text-sm font-medium text-muted-foreground"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="skill-category p-6 rounded-xl card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
