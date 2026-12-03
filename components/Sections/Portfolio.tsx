import { ArrowUpRight, Check, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import ProfessionalWork from "@/components/Sections/ProfessionalWork";

type Project = {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

const projects: Project[] = [
  {
    title: "Kudi",
    tagline: "Personal Finance",
    description:
      "A budget planning app that turns your income into a plan, built around reusable components and a smooth experience across devices.",
    features: [
      "Split income across Needs, Wants and Savings",
      "Log spending as it happens",
      "Spot overspending before it lands",
    ],
    image: "/Kudi.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: "https://kudi-biz.vercel.app/",
    githubUrl: "https://github.com/Oreoluwa11/kudi",
  },
  {
    title: "LASU Alumni App",
    tagline: "Community Platform",
    description:
      "A web-based alumni management application for Lagos State University that connects graduates, manages alumni records and lets members chat in real time.",
    features: [
      "Real-time chat between alumni",
      "Alumni records and profiles in one place",
      "Connects graduates and streamlines communication",
      "Responsive on mobile, tablet and desktop",
    ],
    image: "/lasu-alumni.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "https://lasu-alumni.vercel.app/",
    githubUrl: "https://github.com/Oreoluwa11/Lasu-Alumni",
  },
  {
    title: "XPlore",
    tagline: "Restaurant Discovery",
    description:
      "A platform for finding top-rated restaurants across Lagos, built on the Next.js App Router with API routes for restaurants, reviews and comments.",
    features: [
      "Dynamic search with query-based filtering",
      "Mainland / Island location filters",
      "Reviews, comments and average ratings",
      "Search state synced to the URL",
    ],
    image: "/xplore.jpeg",
    technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "API Routes"],
    liveUrl: "https://xplore-app-eta.vercel.app/",
    githubUrl: "https://github.com/Oreoluwa11/Xplore-app",
  },
  {
    title: "Portfolio Website",
    tagline: "Personal Site",
    description:
      "The site you're on right now: a purple and white design system, smooth animations and a real backend behind the contact form.",
    features: [
      "Custom design system with Tailwind CSS v4",
      "Contact form saved to Supabase",
      "Instant email alerts via Resend",
    ],
    image: "/portfolio.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Resend"],
    liveUrl: "https://anoba-rahmat.vercel.app/",
    githubUrl: "https://github.com/Oreoluwa11/My-Portfolio",
  },
  {
    title: "Foodi",
    tagline: "Restaurant Website",
    description:
      "An immersive dining website offering detailed restaurant insights, interactive menus and a seamless experience.",
    features: [
      "Interactive menus",
      "Detailed restaurant insights",
      "Fully responsive layout",
    ],
    image: "/foodi.jpeg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://foodi-restaurant-beta.vercel.app/",
    githubUrl: "https://github.com/Oreoluwa11/Foodi-restaurant",
  },
];

const hostOf = (url: string) => new URL(url).hostname;

const BrowserFrame = ({ project, flip }: { project: Project; flip: boolean }) => (
  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${project.title} live demo`}
    className="group/frame relative block"
  >
    {/* Purple glow behind the window */}
    <div
      className={`absolute inset-0 sm:-inset-5 rounded-[2rem] bg-linear-to-br from-violet-400/50 via-fuchsia-300/30 to-transparent blur-2xl transition-opacity duration-500 opacity-60 group-hover/frame:opacity-100 ${
        flip ? "lg:-rotate-3" : "lg:rotate-3"
      }`}
    />

    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_30px_60px_-20px_rgb(76_29_149/0.35)] transition-transform duration-500 ${
        flip ? "lg:rotate-1" : "lg:-rotate-1"
      } group-hover/frame:rotate-0 group-hover/frame:-translate-y-1`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-violet-300" />
          <span className="h-3 w-3 rounded-full bg-violet-400" />
          <span className="h-3 w-3 rounded-full bg-primary" />
        </div>
        <div className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-muted-foreground border border-border">
          {hostOf(project.liveUrl)}
        </div>
        <ArrowUpRight
          size={16}
          className="text-muted-foreground transition-all group-hover/frame:text-primary group-hover/frame:translate-x-0.5 group-hover/frame:-translate-y-0.5"
        />
      </div>

      <div className="relative aspect-[11/5] overflow-hidden bg-primary-soft">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover/frame:scale-[1.03]"
        />
      </div>
    </div>
  </a>
);

const ProjectRow = ({ project, index }: { project: Project; index: number }) => {
  const flip = index % 2 === 1;
  return (
    <article className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center slide-up">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <BrowserFrame project={project} flip={flip} />
      </div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-end gap-4 mb-4">
          <span className="text-outline font-display text-6xl sm:text-7xl font-bold leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mb-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-hover">
            {project.tagline}
          </span>
        </div>

        <h4 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{project.title}</h4>
        <p className="text-muted-foreground leading-relaxed mb-5">{project.description}</p>

        <ul className="space-y-2.5 mb-6">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-foreground/85">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Check size={12} strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-7">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-primary/20 bg-white px-3 py-1 text-xs font-medium text-primary-hover"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild className="group btn-glow rounded-full px-6 h-11">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full px-6 h-11 bg-white border-primary/30 text-primary hover:bg-primary-soft hover:text-primary"
          >
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github size={16} />
              Source Code
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
};

const SubHeading = ({ label, title, text }: { label: string; title: string; text: string }) => (
  <div className="mb-12 slide-up flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6 border-b border-border pb-6">
    <span className="font-display text-sm font-bold text-white bg-primary rounded-full px-4 py-1.5 self-start shadow-purple">
      {label}
    </span>
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{title}</h3>
      <p className="text-muted-foreground">{text}</p>
    </div>
  </div>
);

const Portfolio = () => {
  return (
    <section id="portfolio" className="relative isolate py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 slide-up">
          <span className="eyebrow">Work</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            My <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Projects I&apos;ve built on my own, and products I&apos;ve shipped professionally
          </p>
        </div>

        <SubHeading
          label="Personal"
          title="Personal Projects"
          text="Designed and built by me, with live demos and source code."
        />
        <div className="space-y-24 lg:space-y-32 mb-28">
          {projects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>

        <SubHeading
          label="Professional"
          title="Professional Work"
          text="Web and mobile products I built on the job. Source code is private."
        />
        <ProfessionalWork />
      </div>
    </section>
  );
};

export default Portfolio;
