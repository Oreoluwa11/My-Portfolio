import Image from "next/image";
import { Bus, Clapperboard, MessageCircle, LayoutDashboard, ExternalLink, Building2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Work built at a job. No source-code links (the code belongs to the employer).
 * Once you have permission, you can add per project:
 *   image: "/your-screenshot.png"      → shows a screenshot instead of the icon banner
 *   link:  { label: "Google Play", url: "https://..." }  → public live/store link
 */
type WorkItem = {
  title: string;
  type: "Web" | "Mobile" | "Web & Mobile";
  company: string;
  role: string;
  description: string;
  highlights: string[];
  technologies: string[];
  icon: LucideIcon;
  image?: string;
  link?: { label: string; url: string };
};

const work: WorkItem[] = [
  {
    title: "ABC Transport Booking Platform",
    type: "Web",
    company: "Fusion Intelligence",
    role: "Sole frontend developer",
    description:
      "The customer booking platform for ABC Transport, covering the full trip journey from search to ticket.",
    highlights: [
      "Booking, cancellation and rescheduling",
      "Seat selection, schedules and tickets",
      "Payments and customer dashboards",
    ],
    technologies: ["React", "TypeScript", "Redux", "jQuery", "Tailwind CSS"],
    icon: Bus,
  },
  {
    title: "Nile Cinema Mobile App",
    type: "Mobile",
    company: "Fusion Intelligence",
    role: "Built from scratch",
    description:
      "The Nile Cinema mobile app: moviegoers can discover films, watch trailers, book and pay for tickets, and order concessions, all from their phone.",
    highlights: [
      "Book movie tickets and pay in the app",
      "Buy concessions alongside tickets",
      "Watch movie trailers",
      "Browse now-showing and upcoming films",
    ],
    technologies: ["Flutter", "Dart", "REST APIs", "Payments"],
    icon: Clapperboard,
  },
  {
    title: "Foodease: WhatsApp Ordering",
    type: "Web",
    company: "Fusion Intelligence",
    role: "SDK integration",
    description:
      "Integrated Meta/WhatsApp SDKs into Foodease, a restaurant ordering platform, so customers can browse the menu and order food through WhatsApp.",
    highlights: [
      "Meta/WhatsApp SDK integration",
      "Menu browsing and ordering via WhatsApp",
      "State management with Redux",
    ],
    technologies: ["React", "Redux", "Meta/WhatsApp SDK"],
    icon: MessageCircle,
  },
  {
    title: "Dashboards & Logistics Apps",
    type: "Web",
    company: "Fusion Intelligence",
    role: "Frontend developer",
    description:
      "Responsive dashboards and logistics applications delivered with backend and product teams.",
    highlights: [
      "Responsive data dashboards",
      "REST API integration",
      "Feature delivery, QA and debugging",
    ],
    technologies: ["React", "TypeScript", "REST APIs", "Tailwind CSS"],
    icon: LayoutDashboard,
  },
];

const ProfessionalWork = () => (
  <div className="grid md:grid-cols-2 gap-6">
    {work.map((item, index) => {
      const Icon = item.icon;
      return (
        <article
          key={item.title}
          className={`project-card gradient-card card-hover rounded-2xl flex flex-col slide-up delay-${Math.min(400, (index + 1) * 100)}`}
        >
          {item.image ? (
            <div className="relative overflow-hidden aspect-[16/9] bg-primary-soft">
              <Image
                src={item.image}
                alt={item.title}
                width={640}
                height={360}
                className="project-image w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="relative h-28 bg-linear-to-br from-primary-hover to-violet-400 flex items-center px-6">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white">
                <Icon size={28} />
              </span>
              <span className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                {item.type}
              </span>
            </div>
          )}

          <div className="p-6 flex flex-col flex-1">
            <h4 className="text-xl font-semibold text-foreground mb-1">{item.title}</h4>
            <p className="flex items-center gap-1.5 text-sm text-primary font-medium mb-3">
              <Building2 size={14} />
              Built at {item.company} · {item.role}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>

            <ul className="space-y-1.5 mb-5 text-sm text-foreground/80">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mt-auto">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-primary-soft text-primary-hover rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            {item.link && (
              <Button asChild size="sm" className="btn-glow rounded-full mt-5 self-start">
                <a href={item.link.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                  {item.link.label}
                </a>
              </Button>
            )}
          </div>
        </article>
      );
    })}
  </div>
);

export default ProfessionalWork;
