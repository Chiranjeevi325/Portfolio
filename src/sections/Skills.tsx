import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Shield,
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'SQL', level: 80 },
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Frontend',
    icon: Globe,
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'Responsive Design', level: 80 },
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 90 },
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'Database Design', level: 80 },
      { name: 'Query Optimization', level: 75 },
    ],
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Security',
    icon: Shield,
    skills: [
      { name: 'JWT Authentication', level: 90 },
      { name: 'Signed URLs', level: 85 },
      { name: 'Content Protection', level: 90 },
    ],
    color: 'from-red-500 to-rose-500',
  },
  {
    title: 'Core Concepts',
    icon: Layers,
    skills: [
      { name: 'Data Structures', level: 85 },
      { name: 'OOP', level: 90 },
      { name: 'DBMS', level: 80 },
    ],
    color: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Tools & Platforms',
    icon: Layers,
    skills: [
      { name: 'Git', level: 85 },
      { name: 'Antigravity', level: 95 },
      { name: 'Linux', level: 75 },
    ],
    color: 'from-green-500 to-cyan-500',
  }
];

const techStack = [
  'Python',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MySQL',
  'HTML5',
  'CSS3',
  'REST API',
  'JWT',
  'Git',
  'Postman',
  'Linux',
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skill bars after section becomes visible
          setTimeout(() => {
            const allSkills = new Set<string>();
            skillCategories.forEach((cat) => {
              cat.skills.forEach((skill) => {
                allSkills.add(`${cat.title}-${skill.name}`);
              });
            });
            setAnimatedSkills(allSkills);
          }, 500);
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
      id="skills"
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
            My Skills
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
            across various technologies and domains.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`skill-category rounded-xl p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}
                >
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-lg">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${category.color} skill-bar`}
                        style={{
                          width: animatedSkills.has(`${category.title}-${skill.name}`)
                            ? `${skill.level}%`
                            : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <div
          className={`text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-xl font-semibold mb-6">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <span
                key={tech}
                className="tech-tag px-4 py-2 rounded-full text-sm font-medium cursor-default"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
