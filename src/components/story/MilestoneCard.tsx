import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import type { StoryMilestone } from '../../data/storyData';

interface MilestoneCardProps {
  milestone: StoryMilestone;
  index: number;
  onNavigateToEvents?: () => void;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  milestone,
  onNavigateToEvents,
}) => {
  // Live Days Counter State (Layout: 'live-counter')
  const [daysElapsed, setDaysElapsed] = useState<number>(0);
  const [currentDateFormatted, setCurrentDateFormatted] = useState<string>('');
  const [currentTimeFormatted, setCurrentTimeFormatted] = useState<string>('');

  useEffect(() => {
    if (milestone.layoutType !== 'live-counter' && milestone.layoutType !== 'flight-path') return;

    const computeTimes = () => {
      const now = new Date();
      if (milestone.startDateForCounter) {
        const start = new Date(milestone.startDateForCounter);
        const diffMs = now.getTime() - start.getTime();
        setDaysElapsed(Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24))));
      }

      setCurrentDateFormatted(
        now.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      );

      setCurrentTimeFormatted(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    computeTimes();
    const interval = setInterval(computeTimes, 60000);
    return () => clearInterval(interval);
  }, [milestone]);

  // Washi Tape styling helper
  const getTapeStyle = (color?: string, rotate = 6) => {
    const bg =
      color === 'pink'
        ? 'bg-rose-500/40 border-rose-400/40'
        : color === 'blue'
        ? 'bg-sky-500/35 border-sky-400/40'
        : color === 'yellow'
        ? 'bg-amber-400/45 border-amber-300/40'
        : 'bg-amber-500/45 border-amber-400/40';

    return {
      className: `absolute w-20 h-6 md:w-28 md:h-8 ${bg} border-b z-30 transition-transform backdrop-blur-xs shadow-xs`,
      style: {
        transform: `rotate(${rotate}deg)`,
        clipPath: 'polygon(2% 0%, 98% 4%, 95% 100%, 0% 96%)',
      },
    };
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 md:p-12 select-none">
      <div className="relative z-20 flex items-center justify-center w-full max-w-6xl mx-auto h-full">

        {/* ============================================================== */}
        {/* LAYOUT 0: FIRST MEETING (Polaroid Left + Aged Parchment Right) */}
        {/* ============================================================== */}
        {milestone.layoutType === 'first-meeting' && (
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 w-full">
            {/* Polaroid Photo on Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0, rotate: -3 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 50, delay: 0.05 }}
              className="relative p-3 pb-12 sm:p-4 sm:pb-14 md:p-5 md:pb-16 bg-white shadow-[0_20px_50px_rgba(46,16,21,0.14)] rounded-sm w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] group border border-stone-200 shrink-0"
            >
              <div
                {...getTapeStyle('pink', -6)}
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-rose-400/45 border-b border-rose-300/40 z-30 backdrop-blur-xs shadow-xs"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 border border-stone-200/60 rounded-xs shadow-inner">
                <img
                  src={milestone.image || '/images/delhi_side.webp'}
                  alt={milestone.title}
                  className="w-full h-full object-cover filter contrast-[1.05] grayscale-[0.15] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <p className="absolute bottom-3 left-0 w-full text-center text-stone-500 font-serif italic text-xs tracking-wider">
                &quot;Where the journey began · Delhi 2022&quot;
              </p>
            </motion.div>

            {/* Aged Parchment Note on Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 50, delay: 0.15 }}
              className="relative w-full max-w-[88vw] sm:max-w-[420px] md:max-w-[480px] bg-[#FAF6EE] shadow-[0_15px_40px_rgba(46,16,21,0.12)] p-6 sm:p-8 md:p-10 border border-[#E8DEC8] rounded-xs text-left"
            >
              <div
                {...getTapeStyle('amber', 4)}
                className="absolute -top-4 right-10 w-24 h-7 bg-amber-400/50 border-b border-amber-300/40 z-30 backdrop-blur-xs shadow-xs"
              />

              {/* Tear-off Calendar Block in top-right */}
              {milestone.dateBadge && (
                <div className="absolute -top-5 -right-3 md:-top-7 md:-right-5 flex flex-col items-center w-14 md:w-16 bg-[#FFFDF9] rounded-xs shadow-lg border border-stone-300 overflow-hidden transform rotate-6 z-30">
                  <div className="w-full bg-[#8E0E16] text-white text-[8px] md:text-[9px] font-bold uppercase py-1 text-center tracking-wider">
                    {milestone.dateBadge.month}
                  </div>
                  <div className="py-1 text-stone-800 font-serif font-black text-sm md:text-base">
                    {milestone.dateBadge.year}
                  </div>
                </div>
              )}

              {/* Location Badge */}
              <div className="flex items-center gap-1.5 text-[#8E0E16] font-bold text-[10px] md:text-xs uppercase tracking-widest mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{milestone.location}</span>
                {milestone.stateBadge && (
                  <span className="text-stone-400 font-normal">· {milestone.stateBadge}</span>
                )}
              </div>

              {/* Title & Quote */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-royal-custom font-bold text-[#2E1015] leading-tight mb-3">
                {milestone.title}
              </h2>

              {milestone.quote && (
                <p className="text-xs sm:text-sm text-[#8E0E16] font-serif italic mb-4 leading-relaxed font-semibold">
                  &quot;{milestone.quote}&quot;
                </p>
              )}

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans opacity-95">
                {milestone.description}
              </p>
            </motion.div>
          </div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 3: INSIDE JOKES & TRAVEL CLUSTER (4 Pinned Polaroids)   */}
        {/* ============================================================== */}
        {milestone.layoutType === 'inside-jokes' && (
          <div className="relative w-full h-[70vh] min-h-[480px] max-w-5xl mx-auto flex items-center justify-center overflow-visible">
            {/* Center Story Title Memo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', delay: 0.05 }}
              className="relative z-40 bg-white p-5 sm:p-7 md:p-8 shadow-2xl border border-stone-200 rotate-[-1deg] max-w-[260px] sm:max-w-[320px] text-center"
            >
              <div
                {...getTapeStyle('pink', 3)}
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-rose-400/45 border-b border-rose-300/40 z-30 backdrop-blur-xs shadow-xs"
              />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-royal-custom font-bold text-[#2E1015] leading-tight mb-2">
                {milestone.title}
              </h2>
              {milestone.quote && (
                <p className="text-xs sm:text-sm text-[#8E0E16] font-serif italic font-medium">
                  &quot;{milestone.quote}&quot;
                </p>
              )}
            </motion.div>

            {/* 4 Scattered Polaroids */}
            {[
              { top: '2%', left: '4%', rotate: -12, delay: 0.1 },
              { top: '64%', left: '8%', rotate: 8, delay: 0.15 },
              { top: '4%', left: '68%', rotate: 14, delay: 0.2 },
              { top: '62%', left: '66%', rotate: -7, delay: 0.25 },
            ].map((pos, idx) => {
              const photo = milestone.images?.[idx] || '/images/delhi_side.webp';
              const caption = milestone.clusterCaptions?.[idx] || `Memory ${idx + 1}`;

              return (
                <motion.div
                  key={idx}
                  className="absolute w-28 sm:w-36 md:w-48 bg-[#FFFDF9] p-2.5 pb-8 sm:p-3 sm:pb-10 shadow-xl border border-stone-200 z-20 group"
                  style={{ top: pos.top, left: pos.left }}
                  initial={{ opacity: 0, scale: 0.6, rotate: pos.rotate - 15 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: pos.rotate }}
                  transition={{ type: 'spring', delay: pos.delay }}
                >
                  <div
                    {...getTapeStyle(idx % 2 === 0 ? 'amber' : 'blue', idx % 2 === 0 ? 4 : -4)}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-amber-400/50 border-b border-amber-300/40 z-30 backdrop-blur-xs shadow-xs"
                  />
                  <div className="w-full aspect-[4/3] bg-stone-100 flex items-center justify-center overflow-hidden shadow-inner border border-stone-200">
                    <img
                      src={photo}
                      alt={caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute bottom-2 left-0 w-full text-center text-stone-600 font-serif italic text-[9px] sm:text-[11px] px-2 font-medium">
                    &quot;{caption}&quot;
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 10: FLIGHT PATH & TWO STATES (Delhi to Maharashtra)     */}
        {/* ============================================================== */}
        {milestone.layoutType === 'flight-path' && (
          <div className="relative w-full max-w-5xl mx-auto h-[72vh] min-h-[500px] flex items-center justify-center p-4 sm:p-6 overflow-visible">
            {/* Animated Curved SVG Flight Arc with Gliding Plane */}
            <svg
              className="absolute inset-0 w-full h-full z-10 pointer-events-none"
              viewBox="0 0 800 500"
            >
              <motion.path
                d="M 180 280 C 240 340, 200 440, 400 380 S 560 440, 620 280"
                stroke="#8E0E16"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="8 6"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 2.5, ease: 'easeInOut' }}
              />
              <motion.text
                fontSize="24"
                animate={{
                  x: [180, 240, 400, 560, 620, 560, 400, 240, 180],
                  y: [280, 340, 380, 440, 280, 440, 380, 340, 280],
                }}
                transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
                className="opacity-75"
              >
                ✈
              </motion.text>
            </svg>

            {/* Left Polaroid: Delhi with Local Time */}
            <motion.div
              className="relative z-20 bg-white p-3 pb-10 shadow-xl border border-stone-200 -rotate-6 w-[160px] sm:w-[190px] md:w-[220px]"
              initial={{ x: -80, opacity: 0, rotate: -18 }}
              whileInView={{ x: 0, opacity: 1, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 45, delay: 0.1 }}
            >
              <div
                {...getTapeStyle('pink', 8)}
                className="absolute -top-3 -left-2 w-16 h-6 bg-rose-400/45 border-b border-rose-300/40 z-30 backdrop-blur-xs shadow-xs"
              />
              <div className="w-full aspect-[1/1.2] bg-stone-100 overflow-hidden relative border border-stone-100 flex items-center justify-center">
                <img
                  src={milestone.flightDetails?.fromImage || '/images/delhi_side.webp'}
                  alt="Delhi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 text-center">
                <span className="text-base sm:text-lg font-royal-custom text-[#2E1015] font-bold block">
                  {milestone.flightDetails?.fromCity || 'Delhi'}
                </span>
                <span className="text-[10px] font-mono text-stone-500 italic block mt-0.5">
                  {currentTimeFormatted || 'Live'} IST
                </span>
              </div>
            </motion.div>

            {/* Pinned Note in Center with Vintage Paperclip */}
            <motion.div
              className="relative z-30 mx-[-20px] sm:mx-[-30px] md:mx-[-40px] bg-[#FDFBF7] p-5 sm:p-7 md:p-8 shadow-2xl border-x-4 border-stone-200 w-[220px] sm:w-[280px] md:w-[320px] text-center"
              initial={{ y: 30, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              {/* Paperclip SVG at top */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-10 opacity-75 z-40 rotate-12">
                <svg viewBox="0 0 24 64" fill="none" stroke="#64748B" strokeWidth="2.5">
                  <path
                    d="M4 48 V8 C4 4, 20 4, 20 8 V56 C20 60, 4 60, 4 56 V16 C4 12, 12 12, 12 16 V48"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <span className="text-[9px] font-mono uppercase tracking-widest text-[#8E0E16] font-bold block mb-1">
                {milestone.flightDetails?.flightDurationNote || '1,400 KM · Delhi ⇄ MH'}
              </span>

              <h2 className="font-royal-custom font-bold text-xl sm:text-2xl md:text-3xl text-[#2E1015] leading-tight mb-2">
                {milestone.title}
              </h2>

              {milestone.quote && (
                <p className="text-xs sm:text-sm text-[#8E0E16] font-serif italic mb-3 font-semibold">
                  &quot;{milestone.quote}&quot;
                </p>
              )}

              <p className="font-sans text-[11px] sm:text-xs text-stone-700 leading-relaxed opacity-90">
                {milestone.description}
              </p>
            </motion.div>

            {/* Right Polaroid: Maharashtra with Local Time */}
            <motion.div
              className="relative z-20 bg-white p-3 pb-10 shadow-xl border border-stone-200 rotate-6 w-[160px] sm:w-[190px] md:w-[220px]"
              initial={{ x: 80, opacity: 0, rotate: 18 }}
              whileInView={{ x: 0, opacity: 1, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 45, delay: 0.15 }}
            >
              <div
                {...getTapeStyle('amber', -6)}
                className="absolute -top-3 -right-2 w-16 h-6 bg-amber-400/50 border-b border-amber-300/40 z-30 backdrop-blur-xs shadow-xs"
              />
              <div className="w-full aspect-[1/1.2] bg-stone-100 overflow-hidden relative border border-stone-100 flex items-center justify-center">
                <img
                  src={milestone.flightDetails?.toImage || '/images/maharashtra_side.webp'}
                  alt="Maharashtra"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 text-center">
                <span className="text-base sm:text-lg font-royal-custom text-[#2E1015] font-bold block">
                  {milestone.flightDetails?.toCity || 'Maharashtra'}
                </span>
                <span className="text-[10px] font-mono text-stone-500 italic block mt-0.5">
                  {currentTimeFormatted || 'Live'} IST
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 1: POSTCARD & MOUNTAINS (Framed Postcard + Sparkle)    */}
        {/* ============================================================== */}
        {milestone.layoutType === 'postcard' && (
          <motion.div
            className="w-full max-w-[85vw] sm:max-w-[340px] md:max-w-[420px] mx-auto bg-[#FFFDF9] shadow-[0_20px_45px_rgba(46,16,21,0.14)] p-4 pb-8 sm:p-5 sm:pb-10 relative text-center md:text-left rotate-2 border border-stone-200"
            initial={{ opacity: 0, y: -20, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ type: 'spring', stiffness: 45, delay: 0.1 }}
          >
            <div
              {...getTapeStyle('amber', -3)}
              className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-7 bg-amber-400/50 border-b border-amber-300/40 z-30 backdrop-blur-xs shadow-xs"
            />

            {/* Postcard Photo */}
            <div className="relative mb-4">
              <div className="w-full aspect-[4/3] bg-stone-100 border border-stone-200 flex items-center justify-center overflow-hidden shadow-inner">
                <img
                  src={milestone.image || '/images/couple_hero.webp'}
                  alt={milestone.title}
                  className="w-full h-full object-cover filter contrast-[1.05]"
                />
              </div>
            </div>

            {/* Romantic Quote */}
            {milestone.quote && (
              <p className="text-xs sm:text-sm md:text-base text-stone-700 font-serif italic text-center font-medium leading-relaxed mb-4">
                &quot;{milestone.quote}&quot;
              </p>
            )}

            {/* Postcard Footer (Location + Date) */}
            <div className="flex justify-between items-end border-t border-stone-200 pt-3 px-1 relative">
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1 text-[#8E0E16] font-bold text-[9px] sm:text-[10px] uppercase tracking-wider mb-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{milestone.location}</span>
                </div>
                <h2 className="text-base sm:text-lg font-royal-custom text-[#2E1015] font-bold leading-tight">
                  {milestone.title}
                </h2>
              </div>

              {milestone.dateBadge && (
                <div className="flex flex-col items-center w-11 bg-white rounded-xs shadow-md border border-stone-200 overflow-hidden transform -rotate-3">
                  <div className="w-full bg-[#8E0E16] text-white text-[7px] font-bold uppercase py-0.5 text-center">
                    {milestone.dateBadge.month}
                  </div>
                  <div className="w-full text-center py-0.5 text-stone-800 font-serif font-black text-xs">
                    {milestone.dateBadge.year}
                  </div>
                </div>
              )}
            </div>

            {/* Sparkle badge */}
            <motion.div
              className="absolute top-2 right-2 text-lg z-20 pointer-events-none"
              animate={{ scale: [1, 1.25, 1], rotate: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
            >
              ✨
            </motion.div>
          </motion.div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 2: BOARDING PASS (The Proposal & Flight Ticket)         */}
        {/* ============================================================== */}
        {milestone.layoutType === 'boarding-pass' && (
          <motion.div
            className="w-full max-w-[88vw] sm:max-w-2xl bg-[#FFFDF9] flex flex-col md:flex-row rounded-xl shadow-[0_20px_50px_rgba(46,16,21,0.18)] border-2 border-stone-300 overflow-hidden rotate-1"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 45, delay: 0.1 }}
          >
            {/* Main Ticket Area */}
            <div className="flex-1 p-5 sm:p-7 md:p-8 flex flex-col justify-between relative bg-white">
              {/* Header Bar */}
              <div className="flex justify-between items-center border-b-2 border-stone-800 pb-3 mb-4">
                <div className="flex items-center gap-2 text-[#8E0E16]">
                  <span className="text-xl">✈</span>
                  <span className="font-bold tracking-widest uppercase text-xs md:text-sm text-stone-900">
                    {milestone.boardingPass?.airlineTitle || 'Forever Airways'}
                  </span>
                </div>
                <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#B0542C] hidden sm:inline-block">
                  {milestone.boardingPass?.passengerBadge || 'FIRST CLASS COMPANIONS'}
                </span>
              </div>

              {/* Destination & Title */}
              <div className="mb-4">
                <span className="text-[9px] md:text-xs text-[#8E0E16] font-bold uppercase tracking-wider block mb-1">
                  Destination: {milestone.boardingPass?.destination || milestone.location}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-royal-custom text-stone-900 font-bold leading-tight">
                  {milestone.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans mb-4">
                {milestone.description}
              </p>

              {/* Flight Specs (Date, Gate, Seat) */}
              <div className="mt-4 flex justify-between gap-3 border-t border-stone-200 pt-3">
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-0.5">
                    Date
                  </span>
                  <span className="font-mono text-xs md:text-sm font-bold text-stone-900">
                    {milestone.boardingPass?.date || milestone.date}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-0.5">
                    Gate
                  </span>
                  <span className="font-mono text-xs md:text-sm font-bold text-stone-900">
                    {milestone.boardingPass?.gate || 'A4'}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-0.5">
                    Seat
                  </span>
                  <span className="font-mono text-xs md:text-sm font-bold text-stone-900">
                    {milestone.boardingPass?.seat || '1A & 1B'}
                  </span>
                </div>
              </div>

              {/* Cloud Doodle */}
              <motion.div
                className="absolute top-1/2 right-4 -translate-y-1/2 text-2xl opacity-25 pointer-events-none"
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5 }}
              >
                ☁️
              </motion.div>
            </div>

            {/* Perforated Stub / Barcode Side */}
            <div className="w-full md:w-24 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-stone-300 bg-stone-50 flex flex-row md:flex-col items-center justify-between py-4 px-6 md:px-0 md:py-6 shrink-0">
              <div className="md:[writing-mode:vertical-rl] md:rotate-180 text-[10px] md:text-xs font-bold text-[#8E0E16] tracking-widest uppercase">
                {milestone.boardingPass?.admitLabel || 'Admit Two'}
              </div>
              {/* Barcode Stripes */}
              <div className="flex-1 w-full flex flex-row md:flex-col items-center justify-center gap-[2px] opacity-75 overflow-hidden my-2">
                {[1, 3, 2, 1, 2, 1, 4, 1, 2, 1, 3, 2, 1, 4, 2, 3, 1, 2].map((w, idx) => (
                  <div
                    key={idx}
                    className="h-6 md:h-auto md:w-12 bg-stone-900"
                    style={{ height: `${w}px` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 6: LIVE DAYS COUNTER & TODAY ("Our Story Continues")   */}
        {/* ============================================================== */}
        {milestone.layoutType === 'live-counter' && (
          <motion.div
            className="relative w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 py-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Left: Polaroid with Red Pushpin */}
            <motion.div
              className="relative w-[70vw] max-w-[280px] sm:max-w-[320px] shrink-0 bg-white p-3 pb-12 shadow-[0_15px_35px_rgba(46,16,21,0.15)] -rotate-3 z-20 border border-stone-200"
              initial={{ x: -30, rotate: -8 }}
              whileInView={{ x: 0, rotate: -3 }}
            >
              {/* Pushpin at top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 z-30">
                <div className="w-4 h-4 rounded-full bg-[#8E0E16] shadow-md mx-auto border border-rose-950" />
                <div className="w-1 h-3 bg-stone-400 mx-auto -mt-1" />
              </div>

              <div className="w-full aspect-[4/5] bg-stone-100 flex items-center justify-center overflow-hidden border border-stone-200">
                <img
                  src={milestone.image || '/images/couple_animated.webp'}
                  alt={milestone.title}
                  className="w-full h-full object-cover filter contrast-[1.05]"
                />
              </div>
              <div className="absolute bottom-3 w-full left-0 text-center text-stone-700 font-serif italic text-xs font-medium">
                {currentDateFormatted || milestone.date}
              </div>
            </motion.div>

            {/* Right: Manila Notepad Card with Live Days Counter */}
            <motion.div
              className="relative flex-1 bg-[#FEFCE8] p-6 sm:p-8 shadow-xl rotate-2 border border-yellow-200 w-full max-w-[88vw] md:max-w-none mx-auto text-left"
              initial={{ x: 30, rotate: 6 }}
              whileInView={{ x: 0, rotate: 2 }}
            >
              <div
                {...getTapeStyle('blue', 5)}
                className="absolute -top-4 right-10 w-24 h-7 bg-sky-400/40 border-b border-sky-300/40 z-30 backdrop-blur-xs shadow-xs"
              />

              <div className="inline-block px-2.5 py-1 bg-stone-900 text-white text-[10px] font-mono font-bold uppercase tracking-widest mb-3 rotate-[-1deg]">
                {milestone.location || 'Everywhere Together'}
              </div>

              <h2 className="font-royal-custom font-bold text-2xl sm:text-3xl md:text-4xl text-stone-900 mb-2 leading-tight">
                {milestone.title}
              </h2>

              {milestone.quote && (
                <p className="font-serif text-[#8E0E16] text-xs sm:text-sm italic leading-relaxed mb-4 font-semibold">
                  &quot;{milestone.quote}&quot;
                </p>
              )}

              <p className="font-sans text-stone-700 text-xs sm:text-sm leading-relaxed mb-6">
                {milestone.description}
              </p>

              {/* Dynamic Live Days Counter */}
              <div className="mt-4 border-t-2 border-stone-300 border-dashed pt-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-royal-custom font-black text-4xl sm:text-5xl md:text-6xl text-[#8E0E16] tracking-tight">
                    {daysElapsed > 0 ? daysElapsed.toLocaleString() : '1,200+'}
                  </span>
                  <span className="font-mono text-stone-600 text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest">
                    Days &amp; Counting
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 5: YEARS TIMELINE ROADMAP ("Years of Us")               */}
        {/* ============================================================== */}
        {milestone.layoutType === 'years-timeline' && (
          <motion.div
            className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center px-4 py-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            {/* Title Header */}
            <div className="text-center mb-10 relative">
              <h2 className="font-royal-custom font-bold text-2xl sm:text-3xl md:text-4xl text-[#2E1015] -rotate-1 bg-amber-100/80 px-5 py-2 inline-block shadow-xs border border-amber-200">
                {milestone.title}
              </h2>
              {milestone.quote && (
                <p className="text-xs sm:text-sm italic text-[#8E0E16] mt-3 max-w-md mx-auto font-serif font-medium">
                  &quot;{milestone.quote}&quot;
                </p>
              )}
            </div>

            {/* Connecting Timeline Cards */}
            <div className="relative w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-6 md:gap-3 mt-4">
              {/* SVG Connecting Line */}
              <motion.div
                className="absolute hidden md:block top-10 left-6 right-6 h-0 pointer-events-none"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.5 }}
              >
                <svg className="w-full h-12 overflow-visible" preserveAspectRatio="none">
                  <path
                    d="M 0 0 C 100 -20, 300 20, 500 0 S 700 -20, 1000 0"
                    fill="none"
                    stroke="#8E0E16"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                </svg>
              </motion.div>

              {milestone.yearlyMilestones?.map((item, idx) => (
                <motion.div
                  key={item.year}
                  className="relative flex flex-col items-center z-10 w-full md:w-36"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 * idx, type: 'spring' }}
                >
                  <div
                    className="bg-white p-3 shadow-md mb-2 border border-stone-200 text-center relative"
                    style={{ transform: `rotate(${item.rotate}deg)` }}
                  >
                    <div
                      {...getTapeStyle('pink', 4)}
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-4 bg-rose-400/45 border-b border-rose-300/40 z-30 backdrop-blur-xs shadow-xs"
                    />
                    <span className="font-royal-custom font-black text-lg md:text-xl text-[#2E1015]">
                      {item.year}
                    </span>
                  </div>

                  <div className="text-center mt-1">
                    <div className="font-sans font-bold text-xs text-stone-900 uppercase tracking-wider">
                      {item.label}
                    </div>
                    <div className="font-serif italic text-[11px] text-stone-600 mt-0.5">
                      {item.note}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ============================================================== */}
        {/* LAYOUT 4: THE DIARY / OPEN NOTEBOOK ("The Unwritten Chapter")  */}
        {/* ============================================================== */}
        {milestone.layoutType === 'diary-notebook' && (
          <motion.div
            className="relative w-full max-w-[88vw] sm:max-w-2xl mx-auto flex flex-col items-center justify-center rotate-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            {/* Top Washi Tapes */}
            <div
              {...getTapeStyle('amber', -3)}
              className="absolute -top-4 left-1/4 w-28 h-8 bg-amber-400/50 border-b border-amber-300/40 z-30 backdrop-blur-xs shadow-xs"
            />
            <div
              {...getTapeStyle('pink', 4)}
              className="absolute -top-4 right-1/4 w-24 h-8 bg-rose-400/45 border-b border-rose-300/40 z-30 backdrop-blur-xs shadow-xs"
            />

            {/* Notebook Page */}
            <div
              className="relative w-full bg-[#FAF7F0] shadow-2xl p-6 sm:p-10 md:p-12 border-l-4 border-stone-300 text-left"
              style={{ clipPath: 'polygon(0 0, 100% 1%, 99% 99%, 0 100%)' }}
            >
              {/* Binder Spiral Rings on Left Margin */}
              <div className="absolute left-[-12px] top-0 bottom-0 flex flex-col justify-evenly pointer-events-none">
                {[...Array(10)].map((_, rIdx) => (
                  <div key={rIdx} className="w-5 h-2 bg-stone-400 rounded-full shadow-inner rotate-3" />
                ))}
              </div>

              {/* Date Header */}
              <div className="inline-block text-stone-600 font-serif italic border-b border-stone-400 border-dashed mb-4 text-xs md:text-sm font-semibold">
                {milestone.date}
              </div>

              <h2 className="font-royal-custom font-bold text-3xl sm:text-4xl md:text-5xl text-[#2E1015] leading-tight mb-4">
                {milestone.title}
              </h2>

              {milestone.quote && (
                <p className="font-serif text-[#8E0E16] text-sm sm:text-base italic mb-4 font-semibold leading-relaxed">
                  &quot;{milestone.quote}&quot;
                </p>
              )}

              <p className="font-sans text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed mb-6">
                {milestone.description}
              </p>

              {/* Action Button: Explore Wedding Events */}
              {onNavigateToEvents && (
                <div className="mt-6 border-t border-stone-300 border-dashed pt-4 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={onNavigateToEvents}
                    className="w-full sm:w-auto px-6 py-3 rounded-full text-white font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #8E0E16 0%, #B0542C 50%, #D4AF37 100%)',
                    }}
                  >
                    <span>Join Our Wedding Celebration</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};
