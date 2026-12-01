import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ data }) {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className="min-h-screen bg-bg-main text-text-main">
      <Navbar data={data.navbar} navs={data.navs} />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer data={data.footer} navs={data.navs} />
    </div>
  );
}
