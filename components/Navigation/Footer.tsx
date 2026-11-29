import { Github, Linkedin, Instagram, Heart } from "lucide-react";
import { XIcon } from "@/components/ui/x-icon";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, label: "GitHub", url: "https://github.com/Oreoluwa11" },
    { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/anoba-rahmat-042833286/" },
    { icon: XIcon, label: "X (Twitter)", url: "https://x.com/thattechhijabi_" },
    { icon: Instagram, label: "Instagram", url: "https://www.instagram.com/thattechhijabi_?igsh=eHJsZm9leGM2aGpr&utm_source=qr" },
  ];

  return (
    <footer className="bg-primary-deep py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="flex items-center gap-2 text-white/75 font-medium">
            © 2024 Anoba Rahmat
            <Heart className="text-violet-300" size={16} fill="currentColor" />
          </p>

          <div className="flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 text-white/80 hover:bg-white hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
