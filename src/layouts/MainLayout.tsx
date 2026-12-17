import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTop";
import SiteBackground from "@/components/SiteBackground";
import { VisualLiveEditor } from "@/components/admin/VisualLiveEditor";
import { LAYA_SCROLL_ID } from "@/lib/scrollRoot";
import { useMobileReadMore } from "@/hooks/useMobileReadMore";
import { useScrollRootLazyImages } from "@/hooks/useScrollRootLazyImages";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  // The live visual editor is an admin tool. Public visitors never see its
  // "Edit This Page Live" button; it mounts only when the Admin Dashboard
  // opens a page with ?edit=true (or ?cms=true).
  const { search, pathname } = useLocation();
  const editRequested = /[?&](edit|cms)=true\b/.test(search);
  // Phones only: clamp long paragraphs / lists behind "Read more".
  useMobileReadMore(LAYA_SCROLL_ID, pathname);
  // Lazy images live in a nested scroller; load them from our own observer
  // so Safari does not leave them blank until a reload.
  useScrollRootLazyImages(LAYA_SCROLL_ID, pathname);

  return (
    <div className="h-dvh flex flex-col relative overflow-hidden bg-[#faf9fd]">
      <SiteBackground />
      <Header />
      {/* Hero/content start below logo header; scroll from under that invisible line */}
      <div id={LAYA_SCROLL_ID} className="laya-scroll-root">
        <main>{children}</main>
        <Footer />
      </div>
      <ScrollToTopButton />
      {editRequested && <VisualLiveEditor />}
    </div>
  );
};

export default MainLayout;
