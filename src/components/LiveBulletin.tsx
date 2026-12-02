import React from "react";
import { Pin, Sun, Compass } from "lucide-react";
import { BotanicalWeaving } from "./BotanicalWeaving";

interface BulletinNotice {
  id: string;
  isPinned?: boolean;
  category: string;
  date: string;
  title: string;
  content: string;
  actionText?: string;
  actionHref?: string;
  icon: React.ReactNode;
  accent: string;
}

export const LiveBulletin: React.FC = () => {
  const notices: BulletinNotice[] = [
    {
      id: "resort-confirmed",
      isPinned: true,
      category: "Venue & Hospitality Confirmation",
      date: "Latest Notice · Confirmed",
      title: "Touchwood Bliss Resort Exclusively Reserved",
      content:
        "A mountain escape, an exclusive setting, and a celebration to remember. The entire luxury mountain glamping retreat at Bhavali Dam, Igatpuri is exclusively yours for the wedding celebrations of Anushka & Yash.",
      actionText: "View Mountain Sanctuary Blueprint",
      actionHref: "#venue",
      icon: <Pin className="w-3.5 h-3.5" />,
      accent: "#941B26",
    },
    {
      id: "weather-advisory",
      category: "Mountain Climate & Wardrobe Guide",
      date: "Winter Forecast",
      title: "Igatpuri Winter Evenings (14°C – 26°C)",
      content:
        "Days in the Sahyadri mountains are typically crisp, bright and sunny, with pleasantly warm afternoons giving way to cooler temperatures after twilight. The evenings bring a refreshing mountain chill, setting the perfect backdrop for our open-air, starlit lawn festivities.",
      actionText: "View Attire & Festivities",
      actionHref: "#events",
      icon: <Sun className="w-3.5 h-3.5" />,
      accent: "#9A6C20",
    },
    {
      id: "scenic-route",
      category: "Self-Drive & Mountain Highway Guide",
      date: "Road Travel · Kasara Ghat (NH-160)",
      title: "Scenic Kasara Ghat Road & Daylight Travel",
      content:
        "For family and friends driving down from Mumbai, Pune, or Nashik, the journey through the scenic Kasara Ghat along NH-160 offers breathtaking Sahyadri mountain vistas. We warmly recommend planning your road journey during daylight hours before sunset to enjoy the mountain route and arrive comfortably before evening festivities.",
      actionText: "View Route Directions & Blueprint",
      actionHref: "#venue",
      icon: <Compass className="w-3.5 h-3.5" />,
      accent: "#7A4B10",
    },
  ];

  const handleActionClick = (href?: string) => {
    if (!href) return;
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="bulletin"
      className="relative w-full py-16 sm:py-24 select-none overflow-hidden bg-velvet-museum border-y border-[#D4AF37]/25"
    >
      {/* Subtle Botanical Weaving */}
      <BotanicalWeaving
        placement="top-right"
        opacity={0.3}
        width="clamp(8rem, 24vw, 14rem)"
        style={{ top: "1.2rem", right: "-0.5rem" }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
        <div className="relative text-center mb-12 sm:mb-16 overflow-visible">
          {/* Layer 1: Giant Light Devanagari Watermark in Background */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#941B26]/[0.08] select-none text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[12.5rem] leading-none"
          >
            समाचार
          </div>

          {/* Layer 2: Floating Live Radar Badge */}
          <div className="relative z-10 flex items-center justify-center mb-3">
            <div className="inline-flex items-center gap-2 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-xs max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#941B26] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#941B26]" />
              </span>
              <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.32em] font-bold text-[#9A6C20]">
                LIVE BULLETIN &middot;{" "}
                <span className="font-marathi tracking-normal font-bold">
                  शादी समाचार
                </span>
              </span>
            </div>
          </div>

          {/* Layer 3: Bold Editorial English Serif in Foreground */}
          <div className="relative z-10">
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#1F191B] font-bold tracking-tight leading-tight">
              Wedding{" "}
              <span className="font-editorial text-[#941B26]">Updates</span>
            </h2>
            <div className="inline-flex items-center justify-center gap-3 mt-2 sm:mt-3">
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
              <p className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#8E0E16]">
                सूचना एवं घोषणाएँ
              </p>
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
            </div>
            <p className="font-editorial text-xs sm:text-sm italic text-[#705851] mt-2 max-w-xl mx-auto">
              Real-time logistical updates, mountain weather advisories, and
              celebration notices directly from the families.
            </p>
          </div>
        </div>

        {/* ── EDITORIAL STREAM (Card-less flowing timeline directly on paper) ── */}
        <div className="max-w-4xl mx-auto space-y-8 border-t border-[#D4AF37]/35 pt-8">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-8 border-b border-[#D4AF37]/25 last:border-b-0 items-start"
            >
              {/* Meta column */}
              <div className="md:col-span-4 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded-full bg-[#941B26]/10 text-[#941B26]">
                    {notice.icon}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#9A6C20]">
                    {notice.category}
                  </span>
                </div>
                <p className="text-xs font-editorial italic text-[#705851] pl-7">
                  {notice.date}
                </p>
                {notice.isPinned && (
                  <div className="pl-7 pt-1">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#941B26] bg-[#941B26]/10 px-2 py-0.5 rounded-full">
                      PINNED
                    </span>
                  </div>
                )}
              </div>

              {/* Content column */}
              <div className="md:col-span-8 space-y-2">
                <h3 className="font-editorial text-2xl sm:text-[1.65rem] text-[#2E1015] font-bold leading-snug">
                  {notice.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#5A4540] leading-relaxed">
                  {notice.content}
                </p>
                {notice.actionText && (
                  <div className="pt-2">
                    <button
                      onClick={() => handleActionClick(notice.actionHref)}
                      className="group/act inline-flex items-center gap-2.5 bg-transparent border-0 py-1.5 px-0 cursor-pointer focus:outline-none text-left"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/act:scale-125 transition-transform" />
                      <span className="font-editorial text-xs sm:text-[13px] uppercase tracking-[0.20em] font-bold text-[#8E0E16] group-hover/act:text-[#1F191B] transition-colors border-b border-[#D4AF37]/40 pb-0.5">
                        {notice.actionText}
                      </span>
                      <span className="text-[#D4AF37] text-xs transition-transform duration-300 group-hover/act:translate-x-1">
                        ➔
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
