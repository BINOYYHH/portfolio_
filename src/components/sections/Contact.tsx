"use client";

import { Mail, MapPin, Phone } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/binoyyhh_";
const LINKEDIN_URL = "https://www.linkedin.com/in/binoy-kp-26a238334?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app";
const GITHUB_URL = "#";
const TELEGRAM_URL = "https://t.me/+919745024712";

const SOCIALS = [
  {
    name: "Instagram",
    url: INSTAGRAM_URL,
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    ),
    label: "@binoyyhh_",
  },
  {
    name: "LinkedIn",
    url: LINKEDIN_URL,
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect width="4" height="12" x="2" y="9"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    label: "BINOY KP",
  },
  {
    name: "GitHub",
    url: GITHUB_URL,
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
        <path d="M9 18c-4.51 2-5-2-7-2"/>
      </svg>
    ),
    label: "GITHUB_URL",
  },
  {
    name: "Telegram",
    url: TELEGRAM_URL,
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m22 2-7 20-4-9-9-4Z"/>
        <path d="M22 2 11 13"/>
      </svg>
    ),
    label: "+91 97450 24712",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36 w-full relative z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Left: Heading and Actions */}
        <div className="lg:col-span-6 space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-mono text-white/40 uppercase">
              05 // Collaborate
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase text-white leading-none">
              Let's Build<br />Something Great
            </h2>
            <div className="w-12 h-[1px] bg-white/40 my-4" />
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-white/50 group-hover:text-white group-hover:bg-white group-hover:border-white transition-all duration-300">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">
                  Email
                </span>
                <a
                  href="mailto:binoyvelayudh@gmail.com"
                  className="block text-sm font-light text-white hover:text-white/70 transition-colors"
                >
                  binoyvelayudh@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-white/50 group-hover:text-white group-hover:bg-white group-hover:border-white transition-all duration-300">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">
                  Phone
                </span>
                <a
                  href="tel:9745024712"
                  className="block text-sm font-light text-white hover:text-white/70 transition-colors"
                >
                  +91 97450 24712
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-white/50 group-hover:text-white group-hover:bg-white group-hover:border-white transition-all duration-300">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">
                  Location
                </span>
                <span className="block text-sm font-light text-white">
                  Palakkad, Kerala, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Social Panels & Footer */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-widest text-white/50 font-mono mb-8">
              Connect on Social Networks
            </h3>
            
            <div className="space-y-4">
              {SOCIALS.map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-between items-center p-5 border border-white/10 hover:border-white/45 hover:bg-white/3 transition-all duration-500 group"
                  >
                    <div className="flex items-center gap-4">
                      <Icon className="w-5 h-5 text-white/45 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                      <span className="text-xs font-light uppercase tracking-[0.15em] text-white">
                        {soc.name}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-white/30 group-hover:text-white/70 transition-colors uppercase">
                      {soc.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Simple Copyright Signoff */}
          <div className="pt-16 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono text-white/30 uppercase gap-4 mt-12">
            <span>© 2026 Binoy K P. All Rights Reserved.</span>
            <span>Government Engineering College Sreekrishnapuram</span>
          </div>
        </div>
      </div>
    </section>
  );
}
