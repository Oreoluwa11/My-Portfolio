"use client";

import { ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="hero-bg relative overflow-hidden min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-28 pb-20"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Text */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <p className="slide-up inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <MapPin size={14} />
            Lagos, Nigeria
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4 slide-up delay-100">
            Hi, I&apos;m <span className="text-gradient">Anoba Rahmat</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-medium text-foreground/80 mb-6 slide-up delay-200">
            Frontend Engineer · React, Next.js &amp; Flutter
          </h2>

          <p className="text-lg leading-relaxed text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 slide-up delay-300">
            I build responsive, interactive and user-focused web and mobile applications,
            turning Figma designs into pixel-perfect interfaces and connecting them
            to real APIs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start slide-up delay-400">
            <Button
              size="lg"
              onClick={() => scrollToSection("#contact")}
              className="group btn-glow rounded-full px-7 h-12 text-base"
            >
              Hire Me
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-7 h-12 text-base bg-white border-primary/30 text-primary hover:bg-primary-soft hover:text-primary"
            >
              <a
                href="/Anoba_Rahmat_Frontend_Engineer.pdf"
                download="Anoba_Rahmat_Frontend_Engineer.pdf"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
        </div>

        {/* Photo */}
        <div className="order-1 lg:order-2 flex justify-center slide-up">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-linear-to-br from-violet-400 to-fuchsia-300 opacity-40 blur-2xl" />
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden ring-8 ring-white shadow-purple">
              <Image
                src="/profile.jpg"
                alt="Anoba Rahmat"
                width={640}
                height={960}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 208px"
                className="w-full h-full object-cover object-[center_20%]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
