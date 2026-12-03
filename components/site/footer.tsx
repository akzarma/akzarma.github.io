import Link from "next/link";

import { Mark } from "@/components/site/mark";
import { nav } from "@/components/site/nav";
import { socialIcon } from "@/components/site/icons";
import { ThemeSwitch } from "@/components/site/theme-switch";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page grid gap-12 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
            <Mark />
            <span className="font-display text-[15px] font-medium">{profile.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-[15px] text-ink-3">
            {profile.role}. Writing code since {profile.codingSince}.
          </p>
          <ThemeSwitch className="mt-6" />
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow">Site</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline-link text-ink-2 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="eyebrow">Elsewhere</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.label as keyof typeof socialIcon];
              return (
                <li key={s.href}>
                  <a href={s.href} className="inline-flex items-center gap-2.5 text-ink-2 hover:text-ink" rel="me noopener" target="_blank">
                    <Icon size={15} />
                    <span className="underline-link">{s.label}</span>
                    <span className="text-ink-3">{s.handle}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a href={`mailto:${profile.email}`} className="underline-link text-ink-2 hover:text-ink">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="page flex flex-col gap-3 border-t border-line py-6 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>
          Built with Next.js, Motion and libraries.dev.{" "}
          <Link href="/colophon/" className="underline-link text-ink-2 hover:text-ink">
            Colophon and licences
          </Link>
        </p>
      </div>
    </footer>
  );
}
