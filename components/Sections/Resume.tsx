import { Download, Briefcase, GraduationCap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

type Entry = {
  title: string;
  org: string;
  period: string;
  location?: string;
  points: string[];
};

const Timeline = ({ items }: { items: Entry[] }) => (
  <ol className="relative border-l-2 border-primary-soft ml-3 space-y-8">
    {items.map((item) => (
      <li key={item.title + item.org} className="relative pl-8">
        <span className="absolute -left-[9px] top-6 h-4 w-4 rounded-full border-4 border-white bg-primary shadow-purple" />
        <div className="gradient-card card-hover rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
            <h4 className="font-display text-lg font-semibold text-foreground">{item.title}</h4>
            <span className="shrink-0 self-start rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-hover">
              {item.period}
            </span>
          </div>
          <p className="text-primary font-medium mb-3">
            {item.org}
            {item.location && <span className="text-muted-foreground font-normal"> · {item.location}</span>}
          </p>
          <ul className="space-y-2 text-muted-foreground leading-relaxed">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </li>
    ))}
  </ol>
);

const Resume = () => {
  const experiences: Entry[] = [
    {
      title: "Frontend Engineer",
      org: "Fusion Intelligence Technologies",
      period: "Jan 2025 – Present",
      location: "Lagos, Nigeria",
      points: [
        "Independently developed the frontend for ABC Transport's customer booking platform: booking, cancellation, rescheduling, seat selection, schedules, tickets, payments and dashboards, using React, TypeScript, Redux, jQuery and Tailwind CSS.",
        "Built the Nile Cinema mobile app from scratch with Flutter: ticket booking and in-app payments, concession orders, movie trailers, and now-showing and upcoming films, integrated with backend APIs.",
        "Integrated Meta/WhatsApp SDKs into Foodease, a restaurant ordering platform, using Redux, enabling customers to browse and order food through WhatsApp.",
        "Developed responsive dashboards and logistics applications, integrated REST APIs, and collaborated with backend and product teams on feature delivery, QA and debugging.",
      ],
    },
    {
      title: "Weekend Frontend Coding Instructor",
      org: "Aishah Schools",
      period: "May 2026 – Present",
      points: [
        "Teach HTML5, CSS3 and JavaScript to children and teenagers through hands-on lessons.",
        "Guide students in building web pages, forms and interactive projects, with individual support for different skill levels.",
        "Review student work, track progress and give constructive feedback.",
      ],
    },
    {
      title: "Frontend Developer Intern",
      org: "Axia Africa",
      period: "Jun 2024 – Dec 2024",
      location: "Lagos, Nigeria",
      points: [
        "Supported frontend development and web interface implementation in a collaborative team.",
        "Gained hands-on experience with responsive interfaces, debugging and collaborative software development.",
      ],
    },
  ];

  const achievements = [
    "Developer of The Year, National Association of Computer Science Students (LASU)",
    "Entrepreneur of The Year, National Association of Science Students (LASU)",
  ];

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 slide-up">
          <span className="eyebrow">Resume</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            My professional experience and educational background
          </p>
          <Button asChild className="btn-glow rounded-full px-7 h-11">
            <a
              href="/Anoba_Rahmat_Frontend_Engineer.pdf"
              download="Anoba_Rahmat_Frontend_Engineer.pdf"
            >
              <Download size={18} />
              Download CV
            </a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <div className="slide-up delay-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="icon-tile w-11 h-11">
                <Briefcase size={22} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Professional Experience</h3>
            </div>
            <Timeline items={experiences} />
          </div>

          <div className="slide-up delay-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="icon-tile w-11 h-11">
                <GraduationCap size={22} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Education</h3>
            </div>

            <div className="gradient-card rounded-2xl p-6 mb-6">
              <h4 className="font-display text-lg font-semibold text-foreground mb-1">
                BSc. Computer Science
              </h4>
              <p className="text-primary font-medium mb-4">Lagos State University</p>
              <span className="inline-block rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary-hover">
                CGPA: 4.01 / 5.00
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="icon-tile w-11 h-11">
                <Award size={22} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Achievements</h3>
            </div>
            <ul className="space-y-4">
              {achievements.map((a) => (
                <li key={a} className="gradient-card rounded-2xl p-5 flex gap-3">
                  <Award size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
