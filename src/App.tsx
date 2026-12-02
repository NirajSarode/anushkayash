import React, { useState, useEffect } from "react";
import { MistCanvas } from "./components/MistCanvas";
import { FloatingDecor } from "./components/FloatingDecor";
import { FloatingAudioButton } from "./components/FloatingAudioButton";
import { FloatingCrestLogo } from "./components/FloatingCrestLogo";
import { Hero } from "./components/Hero";
import { RoyalInvitation } from "./components/RoyalInvitation";
import { Events } from "./components/Events";
import { VenueTravel } from "./components/VenueTravel";
import { BlessingsWall } from "./components/BlessingsWall";
import { SaveTheDateBanner } from "./components/SaveTheDateBanner";
import { Footer } from "./components/Footer";
import { StoryTeaser } from "./components/StoryTeaser";
import { FamilyMarquee } from "./components/FamilyMarquee";
import { LiveBulletin } from "./components/LiveBulletin";
import {
  getStoredFontTheme,
  getStoredColorTheme,
  applyThemeToDom,
} from "./utils/themeStore";
import { audioSynth } from "./utils/audioSynth";

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasUnveiledCurtain, setHasUnveiledCurtain] = useState(() => {
    try {
      return (
        new URLSearchParams(window.location.search).get("unveil") === "true"
      );
    } catch {
      return false;
    }
  });

  const scrollToSectionWithRetry = (
    sectionId: string,
    retries = 8,
    smooth = true,
  ) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "start",
      });
    } else if (retries > 0) {
      setTimeout(
        () => scrollToSectionWithRetry(sectionId, retries - 1, smooth),
        60,
      );
    }
  };

  // Track scroll progress for reading indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Apply saved theme on boot, start background music by default & handle hash anchors
  useEffect(() => {
    applyThemeToDom(getStoredFontTheme(), getStoredColorTheme());
    audioSynth.enableByDefault();
    if (typeof window !== "undefined" && window.location.hash) {
      const target = window.location.hash.replace("#", "");
      if (target && target !== "story" && target !== "our-story") {
        setTimeout(() => {
          scrollToSectionWithRetry(target, 8, false);
        }, 100);
      }
    }
  }, []);

  const handleNavigateToSection = (targetSection?: string) => {
    if (targetSection) {
      setHasUnveiledCurtain(true);
      scrollToSectionWithRetry(targetSection);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen paper-texture-canvas text-[var(--color-body)] selection:bg-[#D4AF37]/30 selection:text-[#560309] font-sans-custom isolate">
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Analog film grain overlay */}
      <div className="film-grain" />

      {/* Soft ambient background */}
      <MistCanvas />
      {hasUnveiledCurtain && <FloatingDecor />}
      {hasUnveiledCurtain && <FloatingCrestLogo />}

      {/* Persistent Global Audio Mute/Unmute Control (hidden on landing curtain) */}
      {hasUnveiledCurtain && <FloatingAudioButton />}

      <main className="relative z-10">
        <Hero
          onEnter={() => handleNavigateToSection("invitation")}
          hasUnveiled={hasUnveiledCurtain}
          onUnveil={() => setHasUnveiledCurtain(true)}
        />
        <FamilyMarquee />
        <RoyalInvitation />
        <StoryTeaser />
        <LiveBulletin />
        <Events />
        <VenueTravel />
        <BlessingsWall />
        <SaveTheDateBanner
          currentTheme="opt2-twilight-terrace"
          showSelector={false}
          onNavigateToVenue={() => handleNavigateToSection("venue")}
        />
      </main>

      <Footer />
    </div>
  );
};

export default App;
