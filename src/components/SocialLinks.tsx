import { social } from "@/data/content";
import { FacebookIcon, InstagramIcon } from "./icons";

const links = [
  { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: social.facebook, label: "Facebook", Icon: FacebookIcon },
];

export function SocialLinks({ className = "", iconClassName = "h-5 w-5" }: { className?: string; iconClassName?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Andrea Solís en ${label}`}
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-colors hover:border-current/40 hover:bg-current/5"
        >
          <Icon className={iconClassName} />
        </a>
      ))}
    </div>
  );
}
