import Link from "next/link";
import {
  LinkedinLogoIcon,
  MediumLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/ssr";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      "Overview",
      "AI Features",
      "Integrations",
      "Security",
      "Roadmap",
    ],
  },
  {
    heading: "Solutions",
    links: [
      "By Team",
      "By Use Case",
      "Project Management",
      "Operations",
      "AI Automation",
    ],
  },
  {
    heading: "Resources",
    links: ["Templates", "Guides", "Insights", "Playbooks", "What's New"],
  },
  {
    heading: "Company",
    links: ["About Us", "Careers", "Our Values", "Press", "Contact"],
  },
  {
    heading: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Data Processing",
      "Security",
      "Cookie Settings",
    ],
  },
];

const SOCIAL = [
  { label: "LinkedIn", Icon: LinkedinLogoIcon },
  { label: "X (Twitter)", Icon: XLogoIcon },
  { label: "YouTube", Icon: YoutubeLogoIcon },
  { label: "Medium", Icon: MediumLogoIcon },
];

const slug = (s: string) =>
  `/${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export function FooterNav() {
  return (
    <nav
      aria-label="Footer"
      className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-6"
    >
      {COLUMNS.map(({ heading, links }) => (
        <div key={heading}>
          <h3 className="text-xs tracking-[0.14em] text-faint uppercase">
            {heading}
          </h3>
          <ul className="mt-5 space-y-3.5">
            {links.map((label) => (
              <li key={label}>
                <Link
                  href={slug(label)}
                  className="rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h3 className="text-xs tracking-[0.14em] text-faint uppercase">
          Connect
        </h3>
        <ul className="mt-5 space-y-3.5">
          {SOCIAL.map(({ label, Icon }) => (
            <li key={label}>
              <Link
                href={slug(label)}
                className="inline-flex items-center gap-2.5 rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Icon weight="fill" className="size-4" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
