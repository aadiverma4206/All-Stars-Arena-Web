import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Play, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import FootballKickLoader from '../components/common/FootballKickLoader';
import AllStarsLogo from '../components/common/AllStarsLogo';
import HeroRiverFlow from '../components/common/HeroRiverFlow';
import { useThemeStore } from '../store/useThemeStore';

const FootballScene = lazy(() => import('../components/football3d/FootballScene'));
const HelpCenterSection = lazy(() => import('../components/support/HelpCenterSection'));
const BasketballShowcaseSection = lazy(() => import('../components/basketball3d/BasketballShowcaseSection'));

const DeferredSection = ({ id, minHeight = '320px', children }) => {
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (shouldRender) return undefined;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div id={id} ref={containerRef} style={{ minHeight: shouldRender ? undefined : minHeight }} className="scroll-mt-24">
      {shouldRender ? children : null}
    </div>
  );
};
import forzaBallsPro from '../assets/images/forza-balls-pro.jpg';
import forzaBallsLight from '../assets/images/forza-balls-light.jpg';
import forzaSeating from '../assets/images/forza-seating.webp';
import forzaFootball from '../assets/images/forza-football.webp';
import forzaGoalkeeper from '../assets/images/forza-goalkeeper.png';

export const HomePage = () => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

  const whatsappCommunityUrl = import.meta.env.VITE_WHATSAPP_COMMUNITY_URL || 'https://whatsapp.com/channel/0029Va9pWnD5Ejy6K369WH1C';
  const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/all_stars_arena/';
  const arenaCoords = import.meta.env.VITE_ARENA_LOCATION_COORDS || '21.237584,81.681742';
  const arenaLocationUrl = `https://www.google.com/maps/dir/?api=1&destination=${arenaCoords}&travelmode=driving`;
  const arenaAddress = import.meta.env.VITE_ARENA_ADDRESS || 'Infront Of Ram Mandir Babylon International, VIP Road, Raipur C.G. India';

  const scrollToSection = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const reviews = [
    {
      name: 'Abhinav',
      avatar: 'AB',
      color: 'bg-emerald-600',
      role: 'Weekend Striker',
      location: 'Raipur (VIP Road)',
      text: 'I love playing football, so being able to pick and choose when to play is the best thing ever. The 5G pitch infront of Ram Mandir Babylon International is top quality. If I could give 10 stars, I would.'
    },
    {
      name: 'Prithivi',
      avatar: 'PR',
      color: 'bg-indigo-600',
      role: 'Regular Baller',
      location: 'Raipur (VIP Road)',
      text: "Without All Stars Arena, I would've been depressed after moving to a new city and not having a group to play with. Now I have a solid weekly squad under the floodlights."
    },
    {
      name: 'Prashant',
      avatar: 'PS',
      color: 'bg-purple-600',
      role: 'Tournament Organizer',
      location: 'Raipur (Shankar Nagar)',
      text: 'I have actually turned into a bit of a football addict, trying to get 3 or 4 games in per week under their night floodlights. The pitch maintenance is unmatched.'
    },
    {
      name: 'Sameer Verma',
      avatar: 'SV',
      color: 'bg-amber-600',
      role: '5v5 Futsal Captain',
      location: 'Raipur (Devendra Nagar)',
      text: 'Best synthetic turf in Chhattisgarh by a mile! No knee burns, high rebound perimeter nets, and the official size-5 match balls provided are top-tier.'
    },
    {
      name: 'Ritesh Tiwari',
      avatar: 'RT',
      color: 'bg-rose-600',
      role: 'Goalkeeper',
      location: 'Raipur (Samta Colony)',
      text: 'The 350+ LUX stadium lights make night games feel like Champions League nights. Zero flickering, perfect visibility, and plenty of safe parking space.'
    },
    {
      name: 'Aman Sharma',
      avatar: 'AS',
      color: 'bg-teal-600',
      role: 'Basketball Player',
      location: 'Raipur (Pandri)',
      text: 'Having a dedicated basketball court alongside the football turf is a game changer for Raipur. Grip on the court is great and the hoops are regulation height.'
    },
    {
      name: 'Ankit Agrawal',
      avatar: 'AA',
      color: 'bg-blue-600',
      role: 'Midfield Playmaker',
      location: 'Raipur (Telibandha)',
      text: 'Super easy slot booking. We booked a 9 PM to 11 PM slot for our corporate team match, and the staff had the bibs, water, and balls ready before we even stepped in.'
    },
    {
      name: 'Siddharth Jain',
      avatar: 'SJ',
      color: 'bg-cyan-600',
      role: 'Casual Baller',
      location: 'Raipur (Civil Lines)',
      text: 'The air-conditioned changing rooms and clean showers are a blessing after an intense 60-minute game. Premium amenities right infront of Ram Mandir Babylon International.'
    },
    {
      name: 'Tushar Sahu',
      avatar: 'TS',
      color: 'bg-orange-600',
      role: 'Futsal Enthusiast',
      location: 'Raipur (Kapa)',
      text: 'Great community vibe! If you are solo and dont have a full team, people here welcome you to join pickup games. Made so many good friends here.'
    },
    {
      name: 'Kunal Kashyap',
      avatar: 'KK',
      color: 'bg-emerald-700',
      role: 'Sunday League Striker',
      location: 'Raipur (Tatibandh)',
      text: 'We host our Sunday 7v7 league matches here every weekend. The drainage system is insane — even after heavy rains, the pitch is playable in 15 minutes.'
    },
    {
      name: 'Harshita Patel',
      avatar: 'HP',
      color: 'bg-fuchsia-600',
      role: 'Women’s Team Forward',
      location: 'Raipur (VIP Estate)',
      text: 'Very safe and welcoming venue for women footballers. Security, dedicated locker rooms, and well-lit surroundings make it the best sports facility in town.'
    },
    {
      name: 'Rohit Deshmukh',
      avatar: 'RD',
      color: 'bg-violet-600',
      role: 'Weekend Defender',
      location: 'Raipur (Mowa)',
      text: 'The turf cushioning is very gentle on ankles and knees. Playing 2 hours here feels effortless compared to hard grounds. Highly recommended to everyone in Raipur!'
    }
  ];

  const col1Reviews = [reviews[0], reviews[3], reviews[6], reviews[9]];
  const col2Reviews = [reviews[1], reviews[4], reviews[7], reviews[10]];
  const col3Reviews = [reviews[2], reviews[5], reviews[8], reviews[11]];

  return (
    <div className="space-y-10 sm:space-y-16 py-4">

      {/* 1. HERO SECTION */}
      <section 
        id="top" 
        className={`relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[480px] sm:min-h-[520px] lg:min-h-[640px] flex items-center p-4 sm:p-8 lg:p-12 border shadow-2xl scroll-mt-24 transition-colors duration-300 ${
          isDark 
            ? 'bg-[#011410] text-white border-emerald-900/40 shadow-black/80' 
            : 'bg-gradient-to-br from-emerald-50 via-white to-slate-50 text-slate-900 border-emerald-200/70 shadow-emerald-500/5'
        }`}
      >
        <div className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
          isDark 
            ? 'bg-[radial-gradient(ellipse_at_top,_rgba(34,197,94,0.12)_0%,_rgba(1,20,16,0.85)_60%,_#011410_100%)]' 
            : 'bg-[radial-gradient(ellipse_at_top,_rgba(34,197,94,0.1)_0%,_transparent_70%)]'
        }`} />
        <div className={`absolute inset-0 [background-size:32px_32px] pointer-events-none transition-opacity duration-300 ${
          isDark 
            ? 'bg-[radial-gradient(#22c55e_1px,transparent_1px)] opacity-5' 
            : 'bg-[radial-gradient(#16a34a_1px,transparent_1px)] opacity-10'
        }`} />

        {/* Ambient Organic River Flow at the Bottom (Under the Football) */}
        <HeroRiverFlow />

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            <h1 className="text-2xl min-[400px]:text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase font-sans leading-tight text-slate-900 dark:text-white break-words">
              PLAY FOOTBALL & BASKETBALL <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sport-500 via-amber-400 to-sky-400">
                WHENEVER YOU WANT
              </span>
            </h1>

            <div className="space-y-3 sm:space-y-3.5">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 pt-1 justify-center lg:justify-start">
                <Button 
                  variant="primary" 
                  size="lg" 
                  icon={Play} 
                  onClick={() => scrollToSection('pitches')}
                  className="w-full sm:w-auto px-6 shadow-xl shadow-sport-500/20 cursor-pointer"
                >
                  Start Playing
                </Button>
                
                {/* Football Kick Juggling Animation */}
                <div className="flex items-center justify-center p-1 bg-transparent select-none">
                  <FootballKickLoader size="lg" />
                </div>
              </div>

              {/* Join Arena Community & Instagram Buttons */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5 w-full sm:w-auto">
                <motion.a
                  href={whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full sm:w-auto min-w-0 items-center justify-between sm:justify-start gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 hover:bg-[#25D366]/10 dark:hover:bg-[#25D366]/15 border border-emerald-300/80 dark:border-emerald-500/40 hover:border-[#25D366] dark:hover:border-[#25D366] text-slate-900 dark:text-white font-black shadow-sm hover:shadow-md hover:shadow-[#25D366]/20 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-[#25D366] text-white flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200 shrink-0">
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                      </svg>
                    </span>
                    <div className="text-left leading-tight min-w-0">
                      <span className="block text-[9px] min-[390px]:text-[10px] sm:text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-[#25D366] transition-colors truncate">
                        Join Arena Community
                      </span>
                      <span className="block text-[8px] min-[390px]:text-[9px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                        Connect on WhatsApp Channel
                      </span>
                    </div>
                  </div>
                  <span className="text-slate-400 group-hover:text-[#25D366] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[9px] sm:text-[10px] font-bold shrink-0">
                    ↗
                  </span>
                </motion.a>

                <motion.a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full sm:w-auto min-w-0 items-center justify-between sm:justify-start gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 hover:bg-[#E1306C]/10 dark:hover:bg-[#E1306C]/15 border border-pink-300/80 dark:border-pink-500/40 hover:border-[#E1306C] dark:hover:border-[#E1306C] text-slate-900 dark:text-white font-black shadow-sm hover:shadow-md hover:shadow-[#E1306C]/20 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200 shrink-0">
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                      </svg>
                    </span>
                    <div className="text-left leading-tight min-w-0">
                      <span className="block text-[9px] min-[390px]:text-[10px] sm:text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-[#E1306C] transition-colors truncate">
                        Follow on Instagram
                      </span>
                      <span className="block text-[8px] min-[390px]:text-[9px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                        @all_stars_arena
                      </span>
                    </div>
                  </div>
                  <span className="text-slate-400 group-hover:text-[#E1306C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[9px] sm:text-[10px] font-bold shrink-0">
                    ↗
                  </span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Football Only */}
          <div className="lg:col-span-5 flex items-center justify-center relative min-h-[260px] sm:min-h-[340px] md:min-h-[420px] lg:min-h-[480px] w-full">
            <Suspense fallback={null}>
              <FootballScene />
            </Suspense>
          </div>
        </div>
      </section>

      {/* ALL STARS ARENA LOCATION — INFRONT OF RAM MANDIR BABYLON INTERNATIONAL, VIP ROAD, RAIPUR */}
      <section id="pitches" className="footy-card p-4 sm:p-8 lg:p-12 scroll-mt-24">
        
        {/* Venue Location Hero Banner */}
        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 bg-gradient-to-br from-emerald-50/90 via-white to-slate-50 dark:bg-none dark:bg-[#011f13] border border-emerald-200/90 dark:border-emerald-800/40 text-slate-900 dark:text-white shadow-lg dark:shadow-2xl transition-colors duration-300">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-sport-500/10 border border-emerald-500/30 dark:border-sport-500/30 text-emerald-700 dark:text-sport-400 text-xs font-black uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>OFFICIAL ARENA LOCATION</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-slate-900 dark:text-white break-words">
                All Stars Arena — Raipur
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold max-w-2xl leading-relaxed flex items-center space-x-1.5">
                <span className="text-emerald-600 dark:text-sport-400 font-bold shrink-0">📍 Address:</span>
                <span>{arenaAddress}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full sm:w-auto">
              <div className="inline-flex items-center justify-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold text-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse shrink-0"></span>
                <span>🟢 OPEN TODAY • 06:00 AM – 12:00 AM</span>
              </div>
              <a 
                href={arenaLocationUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-sport-500 hover:bg-sport-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-sport-500/20 cursor-pointer text-center"
              >
                <span>🗺️ Get Directions on Maps</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* 2. AS FEATURED ON & WELCOME SECTION */}
      <section id="about" className="footy-card p-4 sm:p-8 lg:p-12 space-y-6 sm:space-y-8 text-center scroll-mt-24">
        <div className="space-y-4">
          <span className="text-xs font-black tracking-widest text-slate-400 uppercase">AS FEATURED ON</span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-14 opacity-70 grayscale hover:grayscale-0 transition-all">
            <div className="text-base sm:text-xl font-black tracking-tighter text-slate-900 dark:text-white border-2 border-current px-2 sm:px-3 py-1">B B C</div>
            <div className="text-base sm:text-xl font-serif font-black tracking-tight text-slate-900 dark:text-white">The Telegraph</div>
            <div className="text-base sm:text-xl font-serif italic font-bold text-slate-900 dark:text-white">London Evening Standard</div>
            <div className="text-base sm:text-xl font-sans font-bold text-slate-900 dark:text-white">Manchester Evening News</div>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-3xl mx-auto">
          <div className="flex justify-center pb-2">
            <AllStarsLogo size="xl" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white break-words">
            Welcome to All Stars Arena
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
            We make playing casual football easy for thousands of football lovers around Raipur. Our simple app gets you playing football on a pitch infront of Ram Mandir Babylon International faster than you can say tiki-taka. We pride ourselves in being the home of well organised games, dodgy bicycle kicks and last minute winners.
          </p>
        </div>
      </section>

      {/* 2.5 FORZA® BRAND ULTRA-MODERN ARENA GEAR SHOWCASE (AWESOME ANIMATIONS & DUAL-THEME) */}
      <motion.section 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-emerald-50/70 via-slate-50 to-white dark:bg-gradient-to-b dark:from-[#011a13] dark:via-[#02130e] dark:to-[#000a07] border border-emerald-200/90 dark:border-emerald-500/30 p-5 sm:p-8 lg:p-12 text-slate-900 dark:text-white shadow-xl shadow-emerald-500/5 dark:shadow-2xl dark:shadow-emerald-950/60 scroll-mt-24 space-y-8 transition-colors duration-300"
      >
        {/* Subtle Ambient Radial Glows with Floating Motion */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.55, 0.3],
            x: [-15, 15, -15],
            y: [-10, 10, -10]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-400/15 dark:bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.25, 1],
            opacity: [0.25, 0.5, 0.25],
            x: [15, -15, 15],
            y: [10, -10, 10]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-24 -right-24 w-96 h-96 bg-sport-500/15 rounded-full blur-3xl pointer-events-none" 
        />

        {/* 1. HERO BRAND LOCKUP HEADER */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-emerald-200/80 dark:border-emerald-500/20">
          <div className="space-y-3 text-left">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-black uppercase tracking-widest cursor-default select-none shadow-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400"></span>
              </span>
              <span>EXCLUSIVE BRAND PARTNER • PRO ARENA STANDARDS</span>
            </motion.div>
            
            <div className="flex flex-wrap items-baseline gap-3">
              <motion.h2 
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-4xl sm:text-6xl font-black uppercase tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-emerald-700 to-slate-900 dark:from-white dark:via-emerald-300 dark:to-sport-400 animate-gradient-text drop-shadow-sm cursor-default select-none"
              >
                FORZA<span className="text-sport-500 not-italic text-3xl sm:text-5xl">®</span>
              </motion.h2>
              <span className="text-lg sm:text-2xl font-black uppercase tracking-tight text-emerald-700 dark:text-emerald-300">
                Official Arena Equipment
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl font-medium leading-relaxed">
              At All Stars Arena, we believe elite ballers deserve world-class matchday quality. We exclusively equip our entire arena with 100% genuine <strong className="text-slate-900 dark:text-white">FORZA®</strong> equipment — from FIFA-grade match balls and ultra-lightweight training spheres to pitchside sheltered team dugouts and stadium nets.
            </p>
          </div>

          <div className="shrink-0 flex flex-wrap gap-2.5">
            {[
              { label: 'Standard', val: 'FIFA Basic Certified', icon: '🏆' },
              { label: 'Pitch Dugout', val: '8-10 Player Weather Shelter', icon: '🛡️' },
              { label: 'Turf Ready', val: '100% Arena Integrated', icon: '⚡' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -4, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-emerald-200 dark:border-emerald-500/30 text-left shadow-xs hover:border-emerald-400/70 dark:hover:border-emerald-400/60 hover:shadow-md hover:shadow-emerald-500/10 transition-colors backdrop-blur-sm cursor-default"
              >
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-black flex items-center gap-1">
                  <span>{item.icon}</span> {item.label}
                </span>
                <span className="text-xs font-black text-slate-900 dark:text-white block mt-0.5">{item.val}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. MODERN BENTO GEAR SHOWCASE GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* Card 1: FORZA ULTRALITE & PRO BALLS HERO SHOWCASE (Span 7) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-7 h-full rounded-3xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-emerald-500/30 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-950/70 flex flex-col justify-between group hover:border-emerald-400/60 dark:hover:border-emerald-400/50 transition-all duration-300"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-black">
              <img 
                src={isDark ? forzaBallsPro : forzaBallsLight} 
                alt="FORZA Ultralite and Lite Pro Footballs on Turf"
                width={800}
                height={500}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/images/forza-balls-pro.jpg";
                }}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent dark:from-black dark:via-black/30 dark:to-transparent pointer-events-none" />
              
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200 dark:border-emerald-500/40 text-slate-900 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider shadow-sm group-hover:border-emerald-400 transition-colors">
                  🔥 PRO BALL TECHNOLOGY
                </span>
                <span className="px-3 py-1 rounded-full bg-sport-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-sm">
                  280G &amp; 350G SERIES
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-black text-emerald-300 dark:text-emerald-400 tracking-widest block">
                    Advanced Feather-Aero Construction
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white drop-shadow-sm group-hover:text-emerald-300 transition-colors">
                    FORZA® Ultralite &amp; Lite Series
                  </h3>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/60 dark:bg-black/70 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-sm">
                  <span>Match &amp; Training</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Featuring calibrated 280g Ultralite and 350g Lite match balls designed with aerodynamic textured grooves. Provides cushioned contact, lightning-fast ball speed, and zero water absorption for high-intensity 5v5/7v7 games.
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Feather-Touch</span>
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">280G &amp; 350G</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Groove Aero</span>
                  <span className="text-xs font-black text-slate-900 dark:text-white">True Flight Path</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Availability</span>
                  <span className="text-xs font-black text-sport-600 dark:text-sport-400">All Slots Free</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: FORZA BLACK SQUAD DUGOUT SEATING (Span 5) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-5 h-full rounded-3xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-emerald-500/30 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-950/70 flex flex-col justify-between group hover:border-emerald-400/60 dark:hover:border-emerald-400/50 transition-all duration-300"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-black">
              <img 
                src={forzaSeating} 
                alt="FORZA Black Sheltered Team Dugout Seating"
                width={800}
                height={500}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/images/forza-seating.webp";
                }}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent dark:from-black dark:via-black/30 dark:to-transparent pointer-events-none" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200 dark:border-emerald-500/40 text-slate-900 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider shadow-sm group-hover:border-emerald-400 transition-colors">
                  🏟️ PITCHSIDE DUGOUT
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-black text-emerald-300 dark:text-emerald-400 tracking-widest block">
                    Sheltered Team Bench
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-tight text-white drop-shadow-sm group-hover:text-emerald-300 transition-colors">
                    FORZA® Black Dugout
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/30 border border-emerald-400 text-emerald-200 font-black text-xs uppercase shadow-sm">
                  8-10 Seats
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Heavy-duty black canopy team dugout benches stationed at the pitch sideline. Substitutes, coaches, and team bags stay 100% shielded from intense heat, wind, and monsoon rain.
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Canopy</span>
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">UV &amp; Rainproof</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Frame</span>
                  <span className="text-xs font-black text-slate-900 dark:text-white">Steel Alloy</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Squad Use</span>
                  <span className="text-xs font-black text-sport-600 dark:text-sport-400">Every Pitch</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: FORZA FIFA BASIC MATCH BALL (Span 5) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-5 h-full rounded-3xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-emerald-500/30 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-950/70 flex flex-col justify-between group hover:border-emerald-400/60 dark:hover:border-emerald-400/50 transition-all duration-300"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-black">
              <img 
                src={forzaFootball} 
                alt="FORZA Official Club FIFA Basic Match Ball"
                width={800}
                height={500}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/images/forza-football.webp";
                }}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent dark:from-black dark:via-black/30 dark:to-transparent pointer-events-none" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200 dark:border-emerald-500/40 text-slate-900 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider shadow-sm group-hover:border-emerald-400 transition-colors">
                  ⚽ FIFA CERTIFIED MATCH BALL
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-black text-emerald-300 dark:text-emerald-400 tracking-widest block">
                    Matchday Regulation
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-tight text-white drop-shadow-sm group-hover:text-emerald-300 transition-colors">
                    FORZA® Club Match Ball
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-sport-500 text-slate-950 text-xs font-black uppercase shadow-sm">
                  Size 4 &amp; 5
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Thermally bonded 24-panel construction with FIFA Basic approval. Consistent bounce height, razor-sharp spin response, and official matchweight for league games.
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Approval</span>
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">FIFA Basic</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Bonding</span>
                  <span className="text-xs font-black text-slate-900 dark:text-white">Thermal Seam</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 400 }} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/40 transition-colors cursor-default">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black block">Pitch Turf</span>
                  <span className="text-xs font-black text-sport-600 dark:text-sport-400">5G Synthetic</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: FULL FORZA ECOSYSTEM SPECTRUM & FLUSH-RIGHT FULL-HEIGHT GOALKEEPER (Span 7) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="lg:col-span-7 h-full rounded-3xl p-5 sm:p-7 lg:p-8 bg-gradient-to-br from-emerald-50/90 via-white to-slate-50 dark:bg-gradient-to-br dark:from-[#011a13] dark:via-[#021f17] dark:to-[#000a07] animate-gradient-slow border border-emerald-200/90 dark:border-emerald-500/30 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-950/70 flex flex-col justify-between text-left group hover:border-emerald-400/60 dark:hover:border-emerald-400/50 transition-all duration-300 relative overflow-hidden"
          >
            {/* Dynamic Ambient Stadium Backlight strictly behind Goalkeeper on Right Edge with Gradient Animation */}
            <motion.div 
              animate={{ 
                scale: [1, 1.25, 1],
                opacity: [0.25, 0.55, 0.25],
                rotate: [0, 90, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 bottom-0 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-br from-emerald-400/25 via-teal-400/20 to-sport-500/20 dark:from-emerald-400/30 dark:via-emerald-500/20 dark:to-teal-500/20 rounded-full blur-3xl pointer-events-none -z-0" 
            />
            <motion.div 
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.45, 0.2]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-6 bottom-4 w-60 h-60 bg-gradient-to-tl from-sport-500/20 to-emerald-400/25 rounded-full blur-2xl pointer-events-none -z-0" 
            />

            {/* Left Content Area (Occupies ~60-63% of card, leaving right side clean for full-height athlete) */}
            <div className="relative z-10 w-full md:w-[62%] lg:w-[63%] flex flex-col justify-between h-full space-y-5">
              
              {/* Header Content */}
              <div className="space-y-2.5">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-black uppercase tracking-wider">
                  <span className="animate-pulse">⚡</span>
                  <span>100% FORZA® INTEGRATED FACILITY</span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white leading-tight">
                  How We Use FORZA® Across All Arena Operations
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  We believe in zero compromises. Every match, practice drill, and corporate tournament at All Stars Arena is powered exclusively by authentic FORZA® brand equipment:
                </p>
              </div>

              {/* 4 Feature Cards (2x2 Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { icon: "⚽", title: "Match & Lite Balls", desc: "Official FORZA Size 4 & 5 balls pumped and ready for every booking." },
                  { icon: "🏟️", title: "Canopy Dugouts", desc: "Full-weather team shelter with seating for 8-10 players per sideline." },
                  { icon: "🥅", title: "Heavy-Duty Goal Nets", desc: "FORZA stadium-grade rebound nets withstand maximum power shots." },
                  { icon: "🧤", title: "Pro Goalkeeper Gear", desc: "Official FORZA match jerseys, padded keeper tops, and NGE grip gloves.", highlight: true },
                ].map((feat, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.03, x: 2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="p-3 rounded-2xl bg-white/95 dark:bg-black/75 border border-emerald-100 dark:border-emerald-900/60 shadow-xs hover:border-emerald-400/60 dark:hover:border-emerald-500/50 hover:shadow-md hover:shadow-emerald-500/10 transition-all space-y-1 cursor-default group/item backdrop-blur-xs"
                  >
                    <span className="text-lg block transform group-hover/item:scale-125 group-hover/item:rotate-12 transition-transform duration-300">
                      {feat.icon}
                    </span>
                    <h4 className={`text-[11px] font-black uppercase transition-colors ${
                      feat.highlight 
                        ? 'text-emerald-600 dark:text-emerald-400' 
                        : 'text-slate-900 dark:text-white group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400'
                    }`}>
                      {feat.title}
                    </h4>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
                      {feat.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Mobile View Goalkeeper Athlete (Only shown on <md screens) */}
              <div className="md:hidden flex flex-col items-center justify-center pt-1">
                <span className="mb-2 px-2.5 py-1 rounded-full bg-white/95 dark:bg-black/90 border border-emerald-300/80 dark:border-emerald-500/50 text-[10px] font-black text-slate-900 dark:text-emerald-300 uppercase tracking-wider shadow-sm flex items-center gap-1 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                  <span>🧤 FORZA® NGE APPAREL</span>
                </span>
                <img 
                  src={forzaGoalkeeper} 
                  alt="FORZA Official Goalkeeper Kit & NGE Gloves"
                  width={360}
                  height={440}
                  decoding="async"
                  className="h-56 w-auto object-contain object-bottom drop-shadow-xl"
                  loading="lazy"
                />
              </div>

              {/* Bottom Bar: CTA & Link */}
              <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs border-t border-emerald-200/70 dark:border-emerald-900/60">
                <span className="text-slate-600 dark:text-slate-400 font-semibold text-[11px] sm:text-xs">
                  Ready to feel the difference on the pitch?
                </span>
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.45)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('pitches')}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-sport-500 hover:bg-sport-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-sport-500/20 cursor-pointer flex items-center justify-center gap-1.5 group/btn shrink-0"
                >
                  <span>Experience FORZA Gear</span>
                  <span className="transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform duration-200 font-bold">↗</span>
                </motion.button>
              </div>

            </div>

            {/* Desktop Full-Height Right Side Goalkeeper Athlete Showcase (Flush to Right Edge) */}
            <div className="hidden md:flex flex-col items-center justify-end absolute right-2 lg:right-4 bottom-0 top-0 w-[36%] lg:w-[35%] pointer-events-none z-10 overflow-hidden">
              {/* Floating Badge Centered Horizontally Above Goalkeeper */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="mt-6 mb-auto z-20 pointer-events-auto cursor-default"
              >
                <span className="px-3 py-1.5 rounded-full bg-white/95 dark:bg-black/90 border border-emerald-300/80 dark:border-emerald-500/50 text-[10px] font-black text-slate-900 dark:text-emerald-300 uppercase tracking-wider shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                  <span>🧤 FORZA® NGE APPAREL</span>
                </span>
              </motion.div>

              {/* Full Height Goalkeeper Image Flush Right */}
              <motion.img 
                src={forzaGoalkeeper} 
                alt="FORZA Official Goalkeeper Kit & NGE Gloves"
                width={400}
                height={440}
                decoding="async"
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/images/forza-goalkeeper.png";
                }}
                className="h-[88%] max-h-[440px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_20px_40px_rgba(16,185,129,0.25)] select-none pointer-events-auto"
                loading="lazy"
              />
            </div>

          </motion.div>

        </div>
      </motion.section>

      {/* 3. THE STATS NEVER LIE SECTION WITH DYNAMIC GRADIENT COLOR ANIMATION */}
      <motion.section 
        id="stats" 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden p-6 sm:p-10 lg:p-14 border border-emerald-500/30 text-white text-center shadow-2xl scroll-mt-24 bg-gradient-to-br from-[#011912] via-[#022c22] via-[#013527] to-[#011410] animate-gradient-slow"
      >
        {/* Animated Floating Aurora Gradient Orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            x: [-30, 30, -30],
            y: [-20, 20, -20],
            opacity: [0.35, 0.65, 0.35]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-br from-emerald-400/35 via-teal-300/25 to-transparent blur-3xl pointer-events-none"
        />
        <motion.div 
          animate={{ 
            scale: [1.25, 1, 1.25],
            x: [30, -30, 30],
            y: [20, -20, 20],
            opacity: [0.25, 0.55, 0.25]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-20 -right-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-tl from-sport-500/35 via-emerald-500/25 to-transparent blur-3xl pointer-events-none"
        />

        <div className="relative z-10 space-y-6 sm:space-y-10">
          <motion.h2 
            whileHover={{ scale: 1.02 }}
            className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-200 via-sport-400 to-white animate-gradient-text drop-shadow-md select-none cursor-default"
          >
            The Stats Never Lie
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { num: '001K', plus: '+', label: 'REGISTERED PLAYERS', grad: 'from-emerald-300 via-teal-200 to-sport-400' },
              { num: '001K', plus: '+', label: 'GAMES PLAYED', grad: 'from-sport-400 via-emerald-300 to-teal-200' },
              { num: '001K', plus: '+', label: 'MAX SPOTS AVAILABLE', grad: 'from-teal-300 via-sport-400 to-emerald-300' },
              { num: '001K', plus: '+', label: 'ACTIVE PLAYERS MONTHLY', grad: 'from-emerald-300 via-sport-300 to-teal-300' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.06, y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="p-4 sm:p-6 rounded-2xl bg-white/5 dark:bg-black/40 border border-emerald-500/25 hover:border-emerald-400/60 backdrop-blur-md transition-all shadow-lg hover:shadow-emerald-500/20 group cursor-default"
              >
                <span className={`text-2xl min-[360px]:text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${stat.grad} animate-gradient-text block`}>
                  {stat.num}<span className="text-rose-500 text-xl sm:text-4xl lg:text-5xl">{stat.plus}</span>
                </span>
                <span className="block text-[9px] sm:text-xs font-black text-slate-300 group-hover:text-white uppercase tracking-widest mt-2 transition-colors">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. FIND. BOOK. PLAY. 3-STEP SECTION */}
      <section id="how-it-works" className="footy-card p-4 sm:p-8 lg:p-14 space-y-6 sm:space-y-10 text-center scroll-mt-24">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white uppercase break-words">Where the football magic happens</h2>
          <p className="text-xs font-bold text-slate-400 uppercase">Best pitches to play football</p>
          <h3 className="text-2xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight pt-1">Find. Book. Play.</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-sport-500/40 transition-all">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-sport-500/10 text-sport-500 flex items-center justify-center mx-auto text-xl sm:text-3xl">⚽</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">1. Find</h4>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Find your nearest football pitch with a quick scroll.</p>
          </div>
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto text-xl sm:text-3xl">👆</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">2. Book</h4>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Book your next game, with a few clicks.</p>
          </div>
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-sky-500/40 transition-all">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center mx-auto text-xl sm:text-3xl">👏</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">3. Play</h4>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Play your best game. Have fun. Feel good.</p>
          </div>
        </div>
      </section>

      {/* 5. REVIEWS SECTION - STRAIGHT 3D ELEVATION FLOATING SHOWCASE */}
      <section id="reviews" className="space-y-6 sm:space-y-10 text-center px-1 scroll-mt-24">
        <div>
          <span className="text-xs font-black text-rose-500 uppercase tracking-widest block">REVIEWS</span>
          <h2 className="text-xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight mt-1">
            What our community have to say
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2 max-w-xl mx-auto">
            Real ballers, real intensity, real community. Explore reviews floating live across our stadium wall.
          </p>
        </div>

        {/* Floating Columns Container */}
        <div className="relative h-[560px] sm:h-[640px] lg:h-[700px] overflow-hidden select-none">
          {/* Top & Bottom Atmospheric Ambient Fades */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-slate-50 dark:from-[#011410] to-transparent z-20" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-slate-50 dark:from-[#011410] to-transparent z-20" />

          {/* Straight Upright Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 h-full items-start">
            
            {/* Column 1: Floats UP */}
            <div className="relative h-full">
              <div className="flex flex-col gap-5 sm:gap-6 animate-marquee-up col-hover-pause">
                {[...col1Reviews, ...col1Reviews].map((rev, idx) => (
                  <div
                    key={`col1-${idx}`}
                    className="group/card relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#031c17] border border-slate-200/90 dark:border-emerald-900/50 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08),0_4px_10px_-2px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_24px_48px_-12px_rgba(16,185,129,0.3)] dark:hover:shadow-[0_24px_50px_-12px_rgba(16,185,129,0.45)] hover:border-emerald-500/60 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 space-y-4 flex flex-col justify-between text-left shrink-0"
                  >
                    {/* 3D Specular Light Sheen Overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-500/0 via-emerald-500/5 to-white/10 dark:to-emerald-400/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center space-x-1 text-amber-400 drop-shadow-[0_1px_2px_rgba(245,158,11,0.3)]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 italic leading-relaxed">
                        "{rev.text}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 relative z-10">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-xs text-white shadow-md ring-2 ring-white/80 dark:ring-white/15 shrink-0 ${rev.color}`}>
                        {rev.avatar}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                          {rev.name}
                        </h3>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 dark:text-slate-400 block truncate">
                          {rev.role} • {rev.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Floats DOWN (ak upar aur ak niche) */}
            <div className="hidden md:block relative h-full">
              <div className="flex flex-col gap-5 sm:gap-6 animate-marquee-down col-hover-pause">
                {[...col2Reviews, ...col2Reviews].map((rev, idx) => (
                  <div
                    key={`col2-${idx}`}
                    className="group/card relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#031c17] border border-slate-200/90 dark:border-emerald-900/50 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08),0_4px_10px_-2px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_24px_48px_-12px_rgba(16,185,129,0.3)] dark:hover:shadow-[0_24px_50px_-12px_rgba(16,185,129,0.45)] hover:border-emerald-500/60 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 space-y-4 flex flex-col justify-between text-left shrink-0"
                  >
                    {/* 3D Specular Light Sheen Overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-500/0 via-emerald-500/5 to-white/10 dark:to-emerald-400/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center space-x-1 text-amber-400 drop-shadow-[0_1px_2px_rgba(245,158,11,0.3)]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 italic leading-relaxed">
                        "{rev.text}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 relative z-10">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-xs text-white shadow-md ring-2 ring-white/80 dark:ring-white/15 shrink-0 ${rev.color}`}>
                        {rev.avatar}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                          {rev.name}
                        </h3>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 dark:text-slate-400 block truncate">
                          {rev.role} • {rev.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Floats UP (third wala aur upar ja rha hai) */}
            <div className="hidden lg:block relative h-full">
              <div className="flex flex-col gap-5 sm:gap-6 animate-marquee-up-alt col-hover-pause">
                {[...col3Reviews, ...col3Reviews].map((rev, idx) => (
                  <div
                    key={`col3-${idx}`}
                    className="group/card relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#031c17] border border-slate-200/90 dark:border-emerald-900/50 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08),0_4px_10px_-2px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_24px_48px_-12px_rgba(16,185,129,0.3)] dark:hover:shadow-[0_24px_50px_-12px_rgba(16,185,129,0.45)] hover:border-emerald-500/60 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 space-y-4 flex flex-col justify-between text-left shrink-0"
                  >
                    {/* 3D Specular Light Sheen Overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-500/0 via-emerald-500/5 to-white/10 dark:to-emerald-400/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center space-x-1 text-amber-400 drop-shadow-[0_1px_2px_rgba(245,158,11,0.3)]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 italic leading-relaxed">
                        "{rev.text}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 relative z-10">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-xs text-white shadow-md ring-2 ring-white/80 dark:ring-white/15 shrink-0 ${rev.color}`}>
                        {rev.avatar}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                          {rev.name}
                        </h3>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 dark:text-slate-400 block truncate">
                          {rev.role} • {rev.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. THREE PILLARS SECTION */}
      <section id="ethos" className="footy-card p-4 sm:p-8 lg:p-12 space-y-6 sm:space-y-10 scroll-mt-24">
        {/* Three Pillars */}
        <div className="space-y-4 text-center">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white uppercase break-words">Our ethos is built around three pillars</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs font-bold pt-2">
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-l-4 border-sport-500 text-left">
              <span className="block text-sport-500 font-black text-sm mb-1">Accessibility</span>
              <p className="text-slate-600 dark:text-slate-300">Click away from playing football anywhere.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-l-4 border-amber-500 text-left">
              <span className="block text-amber-500 font-black text-sm mb-1">Social Integration</span>
              <p className="text-slate-600 dark:text-slate-300">Enriching communities through sports.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-l-4 border-sky-500 text-left">
              <span className="block text-sky-500 font-black text-sm mb-1">Wellbeing</span>
              <p className="text-slate-600 dark:text-slate-300">Stronger physically &amp; mentally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HELP & SUPPORT AND LEGAL INFORMATION HUB */}
      <DeferredSection id="faq" minHeight="360px">
        <Suspense fallback={<div className="footy-card p-8 min-h-[360px]" aria-busy="true" />}>
          <HelpCenterSection />
        </Suspense>
      </DeferredSection>

      {/* 9. 3D FREESTYLE BASKETBALL ARENA SHOWCASE (SPINNING BALL & HAND) */}
      <DeferredSection id="basketball-freestyle" minHeight="480px">
        <Suspense fallback={<div className="footy-card p-8 min-h-[480px]" aria-busy="true" />}>
          <BasketballShowcaseSection />
        </Suspense>
      </DeferredSection>

    </div>
  );
};

export default HomePage;
