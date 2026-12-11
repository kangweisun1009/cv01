import { useEffect, useState, type MouseEvent } from "react";
import { Flower2 } from "lucide-react";

const menuLinks = ["Home", "Story", "Collection", "Inquire"];

type AurevonIntroProps = {
  onEnterPortfolio: () => void;
};

export default function AurevonIntro({ onEnterPortfolio }: AurevonIntroProps) {
  const [navbarMounted, setNavbarMounted] = useState(false);
  const [heroMounted, setHeroMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const navbarTimer = window.setTimeout(() => setNavbarMounted(true), 100);
    const heroTimer = window.setTimeout(() => setHeroMounted(true), 300);
    return () => {
      window.clearTimeout(navbarTimer);
      window.clearTimeout(heroTimer);
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const enterPortfolio = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    setEntered(true);
    onEnterPortfolio();
  };

  const navbarEntrance = navbarMounted
    ? "translate-y-0 opacity-100"
    : "-translate-y-4 opacity-0";
  const heroEntrance = heroMounted
    ? "translate-y-0 opacity-100"
    : "translate-y-8 opacity-0";

  return (
    <div
      id="intro"
      aria-hidden={entered}
      className={`aurevon-intro fixed inset-0 z-20 overflow-hidden bg-black font-sans leading-normal text-white ${
        entered ? "is-hidden" : ""
      }`}
    >
      <nav
        className={`fixed left-0 top-0 z-50 w-full transition-colors duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 md:px-10">
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className={`z-50 font-sans text-xl font-semibold tracking-tight text-white transition-all duration-700 ease-entrance md:text-2xl ${navbarEntrance}`}
          >
            kiwi
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            className={`hidden items-center gap-2 rounded-full border border-white/20 bg-transparent px-5 py-2 font-sans text-sm text-white/90 transition-colors hover:bg-white/10 md:flex ${navbarEntrance}`}
            onClick={() => setMenuOpen((open) => !open)}
            style={{ transitionDelay: navbarMounted ? "200ms" : "0ms" }}
          >
            {menuOpen ? "Close" : "Navigate"}
          </button>

          <div
            className={`hidden text-white/90 transition-all duration-700 ease-entrance md:flex ${navbarEntrance}`}
            style={{ transitionDelay: navbarMounted ? "400ms" : "0ms" }}
          >
            <Flower2 aria-hidden="true" className="h-7 w-7" />
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className={`flex h-8 w-8 flex-col items-center justify-center gap-1.5 border-0 bg-transparent font-sans transition-all duration-700 ease-entrance md:hidden ${navbarEntrance}`}
            onClick={() => setMenuOpen((open) => !open)}
            style={{ transitionDelay: navbarMounted ? "200ms" : "0ms" }}
          >
            <span
              aria-hidden="true"
              className={`h-[2px] w-6 bg-white transition-transform duration-500 ease-overlay ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              aria-hidden="true"
              className={`h-[2px] w-6 bg-white transition-transform duration-500 ease-overlay ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-black transition-all duration-700 ease-overlay ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {menuLinks.map((label, index) => (
            <a
              key={label}
              href="#"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => {
                event.preventDefault();
                setMenuOpen(false);
              }}
              className={`font-instrument text-4xl text-white transition-all duration-[600ms] ease-overlay hover:opacity-60 md:text-6xl ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen ? `${150 + index * 80}ms` : "0ms",
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <main>
        <section className="relative flex h-screen w-full items-end justify-center overflow-hidden">
          <div
            className={`absolute inset-0 transition-all duration-[1400ms] ease-entrance ${
              heroMounted ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          >
            <video
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260819_212700_3bb9329b-5c50-4257-a09b-ca85cf3654a3.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-6 pb-16 text-center md:pb-24">
            <h1
              className={`font-instrument mb-5 text-[2.5rem] font-normal leading-[0.95] text-white transition-all duration-[900ms] ease-entrance sm:text-5xl md:mb-6 md:text-6xl lg:text-7xl ${heroEntrance}`}
              style={{ transitionDelay: heroMounted ? "400ms" : "0ms" }}
            >
              welcome to kiwi's garden
            </h1>
            <p
              className={`mx-auto mb-8 max-w-md text-base text-white/70 transition-all duration-[900ms] ease-entrance md:mb-10 md:text-lg ${heroEntrance}`}
              style={{ transitionDelay: heroMounted ? "600ms" : "0ms" }}
            >
              learn all about kiwi
            </p>
            <a
              href="#"
              onClick={enterPortfolio}
              className={`inline-block rounded-full bg-white px-8 py-3.5 font-sans text-sm font-medium text-black transition-all duration-[900ms] ease-entrance hover:bg-white/90 md:text-base ${heroEntrance}`}
              style={{ transitionDelay: heroMounted ? "800ms" : "0ms" }}
            >
              enter
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
