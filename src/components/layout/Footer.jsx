import { MoveUpRight, Mail, MapPin } from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../common/Container";
import SocialIcon from "../common/SocialIcon";
import logo from "../../../public/bigLogo.png";

const smallLogoSrc = `${import.meta.env.BASE_URL}smallLogo.png`;

export default function Footer({ data, navs }) {
  const footerLinkClass =
    "w-fit text-xs text-text-muted transition-colors hover:text-primary";

  const socialLinkClass =
    "grid size-10 shrink-0 place-items-center border border-text-main/15 text-text-muted transition-all hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <footer className="bg-bg-layout text-text-main">
      <Container>
        <div className="grid gap-10 border-b border-text-main/10 py-12 md:grid-cols-3">

          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <Link to="/" aria-label="Ahmed Lashin Home">
              <img
                src={logo}
                alt="Ahmed Lashin - Finishing and Decorations"
                className="hidden md:block h-36 w-36 object-contain"
              />

              <div className="md:hidden flex shrink-0 items-center gap-3">
                <img src={smallLogoSrc} className="h-20" alt="" />
                <span className="flex flex-col gap-1">
                  <strong className="font-text text-xl tracking-wide">
                    {data.brandName}
                  </strong>
                  <small className="text-text-muted">
                    {data.brandDescriptor}
                  </small>
                </span>
              </div>

            </Link>
          </div>

          {/* Navigation */}
          <nav
            className="grid content-start gap-4"
            aria-label={data.links}
          >
            <span className="mb-1 text-sm font-semibold text-text-main">
              {data.links}
            </span>

            {navs
              .filter((nav) => nav.path !== "/")
              .map((nav) => (
                <Link
                  className={footerLinkClass}
                  key={nav.path}
                  to={nav.path}
                >
                  {nav.name}
                </Link>
              ))}
          </nav>

          {/* Social Media */}
          <div className="grid content-start gap-4">
            <span className="text-sm font-semibold text-text-main">
              {data.socialTitle}
            </span>

            <div className="flex flex-wrap gap-2">

              {data.socials.map((social) => {
                const isExternal = [
                  "facebook",
                  "tiktok",
                  "location",
                ].includes(social.icon);

                return (
                  <a
                    key={social.icon}
                    className={socialLinkClass}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={social.name}
                    title={social.name}
                  >
                    {social.icon === "email" ? (
                      <Mail size={18} aria-hidden="true" />
                    ) : social.icon === "location" ? (
                      <MapPin size={18} aria-hidden="true" />
                    ) : (
                      <SocialIcon name={social.icon} />
                    )}
                  </a>
                );
              })}

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-wrap justify-between gap-4 py-5 text-[10px] text-text-muted">
          <span className="whitespace-nowrap">
            © {new Date().getFullYear()} {data.brandName}
          </span>

          <span className="whitespace-nowrap">
            {data.rights}
          </span>
        </div>
      </Container>
    </footer>
  );
}