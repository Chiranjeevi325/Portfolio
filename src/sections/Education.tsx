import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
    location: 'Visakhapatnam, India',
    duration: '2022 - 2026',
    score: 'CGPA: 7.09',
    description: 'Pursuing Bachelor of Technology with focus on software development, algorithms, and system design.',
    achievements: [
      'Active participation in coding competitions',
      'Hands-on project experience in full-stack development',
      'Strong foundation in Data Structures and Algorithms',
    ],
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College',
    location: 'India',
    duration: '2020 - 2022',
    score: '88.1%',
    description: 'Completed higher secondary education with Mathematics, Physics, and Chemistry.',
    achievements: ['Strong academic performance in Mathematics and Science subjects'],
    icon: BookOpen,
    color: 'from-purple-500 to-pink-500',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: "Dr KKR's Gowtham School",
    location: 'India',
    duration: '2019 - 2020',
    score: '68%',
    description: 'Completed secondary school education with focus on foundational subjects.',
    achievements: ['Built strong foundation for higher studies'],
    icon: Award,
    color: 'from-green-500 to-emerald-500',
  },
];

export function Education() {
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
      id="education"
      ref={sectionRef}
      className="section-padding bg-background"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My educational journey that has shaped my technical knowledge and professional skills.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Education Cards */}
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={edu.degree}
              className={`education-card bg-card rounded-xl p-6 border border-border card-hover transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0`}
                >
                  <edu.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                      <p className="text-primary font-medium">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit">
                      <Award className="w-4 h-4" />
                      {edu.score}
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{edu.description}</p>

                  {/* Achievements */}
                  {edu.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-muted text-xs text-muted-foreground"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
