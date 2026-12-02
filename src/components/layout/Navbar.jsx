import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { closeMobileMenu, toggleMobileMenu } from "../../features/ui/uiSlice";
import ThemeToggle from "../ui/ThemeToggle";
import LanguageSwitcher from "../ui/LanguageSwitcher";

const smallLogoSrc = `${import.meta.env.BASE_URL}smallLogo.png`;

export default function Navbar({ data, navs }) {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.isMobileMenuOpen);
  const isArabic = useSelector((state) => state.lang.currentLang === "ar");

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [dispatch]);

  const navigationLinks = navs.map((nav) => (
    <NavLink
      key={nav.path}
      to={nav.path}
      end={nav.path === "/"}
      className={({ isActive }) =>
        `text-sm transition-colors ${
          isActive ? "text-primary" : "text-text-muted hover:text-text-main"
        }`
      }
      onClick={() => dispatch(closeMobileMenu())}
    >
      {nav.name}
    </NavLink>
  ));

  return (
    <header
      id="top"
      className={`fixed left-0 top-0 z-30 flex gap-3 w-full flex-col bg-bg-layout/20 pt-3 backdrop-blur transition-[height] duration-300 ease-in-out ${
        open ? "h-dvh lg:h-14" : "h-16"
      }`}
    >
      <div className="container h-10 flex items-stretch justify-between gap-5">
        <Link
          to="/"
          className=" flex shrink-0 items-center gap-3"
          onClick={() => dispatch(closeMobileMenu())}
        >
          <img src={smallLogoSrc} className="h-12" alt="" />
          <span className="hidden sm:flex flex-col gap-1">
            <strong className="font-text text-xs tracking-wide">
              {data.brandName}
            </strong>
            <small className="text-[9px] text-text-muted">
              {data.brandDescriptor}
            </small>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label={data.mainNavigation}
        >
          {navigationLinks}
        </nav>

        <div className="flex items-stretch gap-2">
          <LanguageSwitcher data={data} />
          <ThemeToggle data={data} />
          <Link
            className="h-full hidden items-center gap-2 bg-primary px-4 text-xs text-primary-inverse transition-colors hover:bg-primary-hover sm:flex whitespace-nowrap"
            to="/contact"
            onClick={() => dispatch(closeMobileMenu())}
          >
            {data.quote}
            {isArabic ? <ArrowUpLeft size={16} /> : <ArrowUpRight size={16} />}
          </Link>
          <button
            className={`
              inline-flex h-full aspect-square items-center justify-center bg-primary text-primary-inverse transition-colors hover:bg-primary-hover lg:hidden cursor-pointer
            `}
            type="button"
            aria-label={open ? data.closeMenu : data.openMenu}
            aria-expanded={open}
            onClick={() => dispatch(toggleMobileMenu())}
          >
            <span className={`transition-all ${open? "rotate-45" : ""}`}>
              {open ? <X className="-rotate-45" size={21} /> : <Menu size={21} />}
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out lg:hidden ${
          open ? "max-h-64" : "max-h-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="bg-bg-main shadow-sm py-7">
          <nav className="container grid gap-3 py-7" aria-label={data.mainNavigation}>
            {navigationLinks}
          </nav>
        </div>
      </div>

      {open && (
        <button
          type="button"
          className="min-h-0 flex-1 cursor-default lg:hidden"
          aria-label={data.closeMenu}
          onClick={() => dispatch(closeMobileMenu())}
        />
      )}
    </header>
  );
}
