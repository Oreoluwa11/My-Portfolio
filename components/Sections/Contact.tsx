"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Instagram, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { XIcon } from "@/components/ui/x-icon";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const CONTACT_EMAIL = "rahmatanoba1@gmail.com";
// Saves the message to Supabase via our own API route (app/api/contact/route.ts).
const FORM_ENDPOINT = "/api/contact";

const fieldClass =
  "h-12 bg-white border-input rounded-xl px-4 focus-visible:border-primary focus-visible:ring-primary/20";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, _honey: honeypot }),
      });
      const data = await res.json().catch(() => ({}));

      // Validation problems (bad email, too long): show the server's message.
      if (res.status === 400 && data.error) {
        toast.error(data.error);
        return;
      }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Request failed");
      }

      toast.success("Message sent!", {
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Couldn't send your message", {
        description: `Please try again, or email me directly at ${CONTACT_EMAIL}.`,
        action: {
          label: "Email me",
          onClick: () => {
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              `Portfolio message from ${name}`,
            )}&body=${encodeURIComponent(message)}`;
          },
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", url: "https://github.com/Oreoluwa11" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/anoba-rahmat-042833286/",
    },
    { icon: XIcon, label: "X (Twitter)", url: "https://x.com/thattechhijabi_" },
    {
      icon: Instagram,
      label: "Instagram",
      url: "https://www.instagram.com/thattechhijabi_?igsh=eHJsZm9leGM2aGpr&utm_source=qr",
    },
  ];

  const contactItems = [
    { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: Phone, label: "Phone", value: "+234 813 029 7049", href: "tel:+2348130297049" },
    { icon: MapPin, label: "Location", value: "Lagos, Nigeria" },
  ];

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 slide-up">
          <span className="eyebrow">Contact</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your next project? Let&apos;s discuss how I can help
            bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8">
          {/* Contact Info */}
          <div className="slide-up min-w-0 rounded-2xl bg-primary p-6 sm:p-10 text-white shadow-purple">
            <h3 className="text-2xl font-bold mb-2">Let&apos;s Connect</h3>
            <p className="text-white/75 mb-8">
              I&apos;m always happy to chat about new projects and ideas.
            </p>

            <div className="space-y-6 mb-10">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const body = (
                  <>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-white/70">{item.label}</span>
                      <span className="block text-sm min-[360px]:text-base font-medium [overflow-wrap:anywhere]">{item.value}</span>
                    </span>
                  </>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="flex min-w-0 items-center gap-4 hover:opacity-85 transition-opacity">
                    {body}
                  </a>
                ) : (
                  <div key={item.label} className="flex items-center gap-4">
                    {body}
                  </div>
                );
              })}
            </div>

            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/70 mb-4">
              Follow Me
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/15 text-white hover:bg-white hover:text-primary transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="slide-up delay-200 min-w-0 gradient-card rounded-2xl p-6 sm:p-10 space-y-5"
          >
            <h3 className="text-2xl font-bold text-foreground mb-2">Send a Message</h3>

            {/* Honeypot: hidden from people, catches spam bots */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className={fieldClass}
              />
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className={fieldClass}
              />
            </div>

            <Textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={7}
              className={`${fieldClass} h-auto min-h-40 py-3 resize-none`}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="btn-glow w-full h-12 rounded-full text-base font-semibold"
            >
              {isSubmitting ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} />
              )}
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
