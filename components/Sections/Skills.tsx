import { Code, Palette, Wrench, Database, Sparkles } from "lucide-react";

const Skills = () => {
  const groups = [
    {
      title: "Core Frontend",
      icon: Code,
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "jQuery", "TypeScript", "React.js", "Next.js", "Flutter", "Dart"],
    },
    {
      title: "Styling & UI",
      icon: Palette,
      skills: ["Responsive Web Design", "Tailwind CSS", "Bootstrap", "Shadcn UI", "CSS Animations", "Flexbox", "CSS Grid"],
    },
    {
      title: "API & State Management",
      icon: Database,
      skills: ["REST API Integration", "Redux Toolkit", "React Query", "React Context API", "Supabase"],
    },
    {
      title: "Tools & Workflow",
      icon: Wrench,
      skills: ["Git", "GitHub", "Chrome DevTools", "CI/CD Pipelines", "NPM", "Vite", "React Testing Library"],
    },
    {
      title: "AI Tools & Other",
      icon: Sparkles,
      skills: ["GitHub Copilot", "ChatGPT", "Claude Code", "Cursor", "Codex", "Antigravity", "Accessibility", "Problem Solving", "Cross-functional Collaboration"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 slide-up">
          <span className="eyebrow">Skills</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to build for the web and mobile
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className={`gradient-card card-hover rounded-2xl p-6 sm:p-7 slide-up delay-${Math.min(400, (index + 1) * 100)} ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${
                  index === groups.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="icon-tile w-11 h-11">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-primary-soft text-primary-hover rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
