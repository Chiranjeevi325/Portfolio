import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Video, BookOpen, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const projects = [
  {
    title: 'NoTutor',
    subtitle: 'Secure Video Streaming Platform',
    description:
      'A secure video delivery platform with multi-layered content protection mechanisms designed to prevent piracy and unauthorized access.',
    longDescription: `NoTutor is a cutting-edge video streaming platform that prioritizes content security. 
    The platform implements three layers of protection: Signed URLs for time-limited access, 
    Domain Locking to prevent unauthorized embedding, and Dynamic Watermarking to trace content leaks. 
    This comprehensive security approach ensures content creators can distribute their videos with confidence.`,
    icon: Video,
    image: 'gradient-blue',
    technologies: ['Python', 'Node.js', 'Express.js', 'Signed URLs', 'Domain Lock', 'Watermarking'],
    features: [
      'Time-based access control with Signed URLs',
      'Domain validation to prevent unauthorized embedding',
      'Dynamic watermarking for content traceability',
      'Secure video streaming infrastructure',
      'API optimization for high-performance delivery',
    ],
    color: 'from-blue-500 to-cyan-500',
    github: 'https://github.com/Chiranjeevi325',
    demo: null,
  },
  {
    title: 'Profirm360',
    subtitle: 'Enterprise Dashboard Platform',
    description:
      'A comprehensive business platform with dashboard modules and database-driven features for enterprise workflow management.',
    longDescription: `Profirm360 is an enterprise-grade platform designed to streamline business operations. 
    I contributed to the development of dashboard modules that provide real-time insights and 
    database-driven features that enable efficient data management. The platform serves as a 
    centralized hub for business processes and analytics.`,
    icon: LayoutDashboard,
    image: 'gradient-purple',
    technologies: ['Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Dashboard UI'],
    features: [
      'Interactive dashboard modules',
      'Database-driven feature implementation',
      'RESTful API architecture',
      'Real-time data visualization',
      'Scalable backend infrastructure',
    ],
    color: 'from-purple-500 to-pink-500',
    github: 'https://github.com/Chiranjeevi325',
    demo: null,
  },
  {
    title: 'Library Management System',
    subtitle: 'Full Stack Web Application',
    description:
      'A comprehensive library management system with user authentication, role-based access control, and efficient book cataloging.',
    longDescription: `This full-stack application provides a complete solution for library operations. 
    It features JWT-based authentication for secure user sessions, role-based access control for 
    different user types (admin, librarian, member), and a complete book management system including 
    cataloging, borrowing, and return tracking.`,
    icon: BookOpen,
    image: 'gradient-green',
    technologies: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'HTML', 'CSS'],
    features: [
      'JWT-based user authentication',
      'Role-based access control',
      'Book cataloging and search',
      'Borrowing and return management',
      'User profile management',
    ],
    color: 'from-green-500 to-emerald-500',
    github: 'https://github.com/Chiranjeevi325',
    demo: null,
  },
];

export function Projects() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding bg-muted/30"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work, demonstrating my skills in full-stack development,
            security implementation, and problem-solving.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Dialog key={project.title}>
              <DialogTrigger asChild>
                <div
                  className={`group relative bg-card rounded-xl overflow-hidden border border-border card-hover cursor-pointer transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Project Image/Gradient */}
                  <div
                    className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <project.icon className="w-20 h-20 text-white/30" />
                    </div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                        Click to view details
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{project.subtitle}</p>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </DialogTrigger>

              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-4`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                  <DialogDescription className="text-lg">{project.subtitle}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  <div>
                    <h4 className="font-semibold mb-2">About</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.longDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button asChild variant="outline" className="flex-1">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        View Code
                      </a>
                    </Button>
                    {project.demo && (
                      <Button asChild className="flex-1">
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* View More */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://github.com/Chiranjeevi325"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <Github className="w-5 h-5" />
            View more projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
