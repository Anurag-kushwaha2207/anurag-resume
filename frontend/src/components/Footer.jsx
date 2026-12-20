import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { LINKS } from '../data/links';
import { PROFILE } from '../data/resume';
import { handleSectionLink } from '../utils/scroll';
import { ActionLink } from './ActionLink';
import { InstagramIcon, ScholarIcon, WhatsAppIcon, XTwitterIcon, YouTubeIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Publications', href: '#publications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: 'GitHub', href: LINKS.social.github, icon: Github },
    { label: 'LinkedIn', href: LINKS.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: LINKS.social.leetcode, icon: Code2 },
    { label: 'Google Scholar', href: LINKS.social.scholar, icon: ScholarIcon },
    { label: 'Twitter (X)', href: LINKS.social.twitter, icon: XTwitterIcon },
    { label: 'Instagram', href: LINKS.social.instagram, icon: InstagramIcon },
    { label: 'YouTube', href: LINKS.social.youtube, icon: YouTubeIcon },
    { label: 'WhatsApp', href: LINKS.social.whatsapp, icon: WhatsAppIcon },
    { label: 'Email', href: LINKS.social.email, icon: Mail },
  ];

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#0B0F1A] py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white font-display text-base font-bold text-[#0B0F1A]">
              <span>A</span>
              <span className="text-[#E11D2E]">S</span>
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#E11D2E] ring-2 ring-[#0B0F1A]" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-white">{PROFILE.fullName}</p>
              <p className="text-xs text-slate-400">{PROFILE.title}</p>
            </div>
          </div>

          {/* Quick Links */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleSectionLink(e, item.href)}
                  className="text-slate-300 transition hover:text-[#E11D2E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <ActionLink
                key={label}
                href={href}
                ariaLabel={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#E11D2E] hover:bg-[#E11D2E]"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {PROFILE.fullName}. Built with React, Three.js, Framer Motion &amp; Tailwind CSS.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
