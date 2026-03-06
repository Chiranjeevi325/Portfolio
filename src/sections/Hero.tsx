import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [displayText, setDisplayText] = useState('');
  const roles = ['Full Stack Developer', 'Python Developer', 'Backend Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex, roles]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Greeting */}
        <div className="animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Hello, I'm
          </span>
        </div>

        {/* Name */}
        <h1 className="animate-fade-in-up delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
          <span className="gradient-text">Pothina Chiranjeevi</span>
        </h1>

        {/* Animated Role */}
        <div className="animate-fade-in-up delay-200 h-12 sm:h-16 mb-8">
          <span className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light">
            {displayText}
            <span className="inline-block w-0.5 h-6 sm:h-8 bg-primary ml-1 animate-pulse" />
          </span>
        </div>

        {/* Description */}
        <p className="animate-fade-in-up delay-300 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Passionate developer with hands-on experience in building scalable web applications,
          secure backend systems, and innovative solutions. Specialized in{' '}
          <span className="text-primary font-medium">Node.js</span>,{' '}
          <span className="text-primary font-medium">Python</span>, and{' '}
          <span className="text-primary font-medium">MySQL</span> with expertise in content
          protection and API development.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            onClick={() => onNavigate('contact')}
            className="btn-shine w-full sm:w-auto px-8"
          >
            Get In Touch
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => onNavigate('projects')}
            className="w-full sm:w-auto px-8"
          >
            View My Work
          </Button>
        </div>

        {/* Social Links */}
        <div className="animate-fade-in-up delay-500 flex items-center justify-center gap-6 mb-16">
          <a
            href="https://github.com/Chiranjeevi325"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon p-3 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/pothina-chiranjeevi-8a0729304"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon p-3 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:chiranjeevipothina325@gmail.com"
            className="social-icon p-3 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-600">
          <button
            onClick={() => onNavigate('about')}
            className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">Fresher</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Experience</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">5+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">3</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Core Technologies</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">100%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Commitment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
