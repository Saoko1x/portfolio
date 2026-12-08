import { GithubLogo, LinkedinLogo, XLogo } from "@phosphor-icons/react/ssr";
import { SITE } from "@/data/site";

export function ContactButton({ small = false }: { small?: boolean }) {
  return (
    <a
      href={`mailto:${SITE.email}`}
      className={`inline-flex shrink-0 items-center rounded-full bg-accent font-medium whitespace-nowrap text-on-accent transition-transform duration-200 hover:-translate-y-px active:scale-[0.98] ${
        small ? "px-4 py-2 text-sm" : "px-6 py-3 text-base"
      }`}
    >
      Get in touch
    </a>
  );
}

const LINKS = [
  { label: "GitHub", href: SITE.social.github, Icon: GithubLogo },
  { label: "LinkedIn", href: SITE.social.linkedin, Icon: LinkedinLogo },
  { label: "X", href: SITE.social.x, Icon: XLogo },
];

export function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {LINKS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={label}
            className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg hover:text-fg"
          >
            <Icon size={20} weight="regular" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6">
      <div className="rounded-xl border border-line px-6 py-14 sm:px-12">
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">
          Have a technical challenge or an idea? Let&apos;s build it.
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <ContactButton />
          <SocialLinks />
        </div>
      </div>
      <p className="mt-8 text-sm text-muted">
        © {new Date().getFullYear()} {SITE.fullName}. {SITE.location}.
      </p>
    </footer>
  );
}
