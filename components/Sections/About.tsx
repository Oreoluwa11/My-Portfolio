export const About = () => {
  const stats = [
    { value: "2+", label: "Years of Experience" },
    { value: "4.01", label: "CGPA out of 5.00" },
    { value: "Web + Mobile", label: "React, Next.js & Flutter" },
    { value: "2", label: "Student Awards at LASU" },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="slide-up">
            <span className="eyebrow">About</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About <span className="text-gradient">Me</span>
            </h2>

            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a Frontend Engineer who builds responsive, interactive and
                user-focused web and mobile applications, using React.js, Next.js and
                TypeScript on the web and Flutter on mobile.
              </p>

              <p>
                I&apos;ve independently built the frontend for{" "}
                <span className="font-medium text-foreground">ABC Transport&apos;s customer booking platform</span>{" "}
                (booking, rescheduling, seat selection, tickets and payments), shipped the{" "}
                <span className="font-medium text-foreground">Nile Cinema mobile app</span> from
                scratch in Flutter, and integrated Meta/WhatsApp SDKs into{" "}
                <span className="font-medium text-foreground">Foodease</span> so customers
                could order food straight from WhatsApp.
              </p>

              <p>
                I&apos;m skilled at turning Figma designs into pixel-perfect interfaces, building
                reusable UI components and integrating REST APIs. I also love teaching, and
                enjoy helping children and teenagers write their first lines of code.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 slide-up delay-200">
            {stats.map((stat) => (
              <div key={stat.label} className="gradient-card card-hover rounded-2xl p-6 sm:p-8 text-center flex flex-col justify-center">
                <div className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
