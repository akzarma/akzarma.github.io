import { Beam } from "@/components/fx/border-beam";
import { MetalButton } from "@/components/fx/metal-button";
import { Calendar, Mail, socialIcon } from "@/components/site/icons";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="page pb-24 pt-4 md:pb-32">
      <Beam variant="colorful" size="md" strength={0.9} duration={8} radius={28}>
        <div className="has-orbs relative isolate overflow-hidden rounded-[28px] bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="orbs" aria-hidden>
            <span className="orb" style={{ width: 420, height: 420, left: "-6%", top: "-30%", background: "var(--orb-2)", ["--orb-duration" as string]: "30s" }} />
            <span className="orb" style={{ width: 380, height: 380, right: "-4%", bottom: "-40%", background: "var(--orb-3)", ["--orb-dx" as string]: "-50px" }} />
            <span className="orb" style={{ width: 300, height: 300, left: "40%", top: "55%", background: "var(--orb-1)", ["--orb-duration" as string]: "24s" }} />
          </div>
          <p className="eyebrow" data-reveal="fade">Contact</p>
          <h2 id="contact-title" className="display-lg mx-auto mt-6 max-w-[14ch]" data-reveal="rise">
            Tell me what you’re building.
          </h2>
          <p className="lede mx-auto mt-6 max-w-[32rem]" data-reveal="fade">
            Products, prototypes, AI features, or a codebase that needs a steady hand. Book a 30-minute call, or email me.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3" data-reveal="fade">
            <MetalButton>
              <a href={profile.booking} target="_blank" rel="noopener" className="btn h-14 px-7 text-[16px] text-inherit">
                <Calendar size={18} />
                Book a 30-minute call
              </a>
            </MetalButton>
            <a href={`mailto:${profile.email}`} className="btn btn-secondary h-14 px-7 text-[16px]">
              <Mail size={18} />
              {profile.email}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2" data-reveal="fade">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.label as keyof typeof socialIcon];
              return (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="me noopener" className="btn btn-secondary btn-sm">
                    <Icon size={14} />
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Beam>
    </section>
  );
}
