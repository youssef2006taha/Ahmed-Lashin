import { MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SocialIcon from '../common/SocialIcon';
import logo from "../../assets/Elegant Gold AL Luxury Logo.png";

export default function Footer({ data, navs }) {
  const footerLinkClass =
    'text-xs text-black/70 transition-colors hover:text-primary-inverse/50';
  const socialLinkClass =
    'grid size-10 place-items-center border border-black/20 text-black/70 transition-colors hover:border-primary-inverse/20 hover:text-primary-inverse/50';

  return (
    <footer className="bg-linear-45 from-primary/75 via-primary-hover to-primary/75 py-12 text-black">
      <Container>
        <div className="grid gap-10 pb-10 md:grid-cols-3">
          <div>
            <Link to="/">
              <img className='h-40' src={logo} alt="" />
            </Link>
          </div>

          <nav className="grid content-start gap-3" aria-label={data.links}>
            <span className="mb-1 text-xs font-semibold">
              {data.links}
            </span>
            {navs
              .filter((nav) => nav.path !== '/')
              .map((nav) => (
                <Link className={footerLinkClass} key={nav.path} to={nav.path}>
                  {nav.name}
                </Link>
              ))
            }
          </nav>

          <div>
            <span className="text-xs font-semibold">{data.socialTitle}</span>
            <div className="mt-3 flex gap-2">
              {data.socials.map((social) => {
                return (
                  <a
                    className={socialLinkClass}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={social.name}
                    key={social.icon}
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                );
              })}
              <a className={socialLinkClass} href="#top" aria-label={data.backToTop}>
                <MoveUpRight size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex gap-5 border-t border-text-inverse/15 pt-5 text-[10px] text-black/50 justify-between flex-wrap">
          <span className='whitespace-nowrap'>© {new Date().getFullYear()} {data.brandName}</span>
          <span className='whitespace-nowrap'>{data.rights}</span>
        </div>
      </Container>
    </footer>
  );
}
