import {
  Code,
  Smartphone,
  Figma,
  Globe,
  MessageCircle,
  Accessibility,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web App Development",
      description: "Responsive, interactive web applications built with React, Next.js and TypeScript, from booking flows and payments to dashboards.",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps with Flutter",
      description: "Cross-platform mobile apps built from scratch in Flutter and Dart, with clean screens and backend API integration.",
    },
    {
      icon: Figma,
      title: "Figma to Pixel-Perfect UI",
      description: "Translating Figma designs into faithful, reusable UI components with Tailwind CSS, Shadcn UI and CSS animations.",
    },
    {
      icon: Globe,
      title: "API & Backend Integration",
      description: "Connecting frontends to REST APIs and Supabase, with state handled cleanly through Redux Toolkit, React Query or Context.",
    },
    {
      icon: MessageCircle,
      title: "Third-Party SDK Integration",
      description: "Integrating platforms like Meta/WhatsApp so customers can browse and order directly from the apps they already use.",
    },
    {
      icon: Accessibility,
      title: "Responsive & Accessible Design",
      description: "Layouts that work on every screen size and for every user, tested and debugged with Chrome DevTools across devices.",
    },
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 slide-up">
          <span className="eyebrow">Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            What I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Web and mobile development to bring your product to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`gradient-card card-hover rounded-2xl p-8 slide-up delay-${Math.min(400, (index + 1) * 100)}`}
              >
                <div className="icon-tile w-14 h-14 mb-6">
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
