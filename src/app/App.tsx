/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  ShieldCheck, 
  Clock, 
  Truck, 
  FileText, 
  Star, 
  MapPin, 
  Calendar,
  ChevronDown, 
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Lock,
  Wrench,
  Construction,
  Settings,
  Layers,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Zap,
  Award,
  Plus,
  Minus,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Images ---
import imgGarageDoorRepairBackground from '../imports/1920WLight/19c1166dd6ba6f47090629971af38b06abfece6e.png';
import imgExpertTechnician from '../imports/1920WLight/cad1b3c66c77486c9469d038f31e89fe27061e4a.png';
import imgProfessionalTeam from '../imports/1920WLight/f1acadac9a63229b9abee80ad20b1d01630b5ecd.png';
import img247EmergencyRepair from '../imports/1920WLight/190e416ac58bda67664cb0255bd670ce286ff4c3.png';
import imgSpringRepairReplacement from '../imports/1920WLight/81ee1d8719fbb74de6717ca15de0954d1244b5b4.png';
import imgOpenerRepairInstallation from '../imports/1920WLight/4f941dfc60df73eb116f61a36a560f2a2d680aae.png';
import imgNewDoorInstallation from '../imports/1920WLight/5f8f7cd6ddfaeb5622c54e0ffd8f9672286fc804.png';
import imgCommercialDoorRepair from '../imports/1920WLight/fb4ed235ed4bc16153b71d238e94d1149112c03b.png';
import imgGeneralDiagnostics from '../imports/1920WLight/466511b0769859e5522d8005bb007d4bfb1752c4.png';
import imgDivGroup from '../imports/1920WLight/61f42ee71849af6dde0071ff6b4ccfa25e42af76.png';
import imgDivGroup1 from '../imports/1920WLight/0df129d7654359dd5b791cf0e46b7b9adf9164e8.png';
import imgDivGroup2 from '../imports/1920WLight/1fd3c2ce86948fe4d7d61e3e6ccb65c03274a501.png';
import imgDivGroup3 from '../imports/1920WLight/a9b3f4ecfe5d2e178820888ec6e15d471868569c.png';
import imgDivGroup4 from '../imports/1920WLight/2d8c316ddb4134dacac9b3e8e5ead5262a120acd.png';
import imgDivGroup5 from '../imports/1920WLight/3b453e5c4429d43862c570b4a7282615d0b70773.png';
import imgAfter from '../imports/1920WLight/8164c6bff2c2f08220a11dcce0edea3a1a653212.png';
import imgBefore from '../imports/1920WLight/8e369067db9cab4316f4012847fe76c706921b24.png';
import imgUser from '../imports/1920WLight/4c5523652ac15906d27b1423ebfe8c1ff0d001f1.png';
import imgUser1 from '../imports/1920WLight/cc3fb5f54dd88b19456196928f5caefcf561667b.png';
import imgUser2 from '../imports/1920WLight/0f3f94b72698ce7f5534fc8881defa4a57db78c7.png';
import imgAfter1 from '../imports/1920WLight/7f1861bd4baad864aa102e670a1026b10b915b3b.png';
import imgDanteAyala from '../imports/1920WLight/baa40997e8f2a391dbbe7963ed1888ede5bd3408.png';
import imgDavidKipperman from '../imports/1920WLight/7b6d6937007a42da9fdedeb2b1f77bc9b0c59d0d.png';
import imgKeithBrandon from '../imports/1920WLight/1a0f5f027155cf7490626ae4fcbaf8aa6faa78d8.png';
import imgDillonFigueroa from '../imports/1920WLight/36da900da0215b002820f0d313c064c088679232.png';

// --- Constants ---
const PHONE_NUMBER = "(323) 282-5111";
const LICENSE_NUMBER = "#1077353";

const BRANDS = [
  "LiftMaster", "Genie", "Chamberlain", "Amarr", "C.H.I.", "Sommer", "Clopay", "Wayne Dalton", "Sears", "Craftsman", "Raynor", "Linear"
];

const SERVICES = [
  {
    id: "emergency",
    title: "24/7 Emergency Repair",
    description: "If your car is trapped inside, the door is hanging off the tracks, or a cable has snapped, you need emergency garage door repair immediately. Contact our team, and we'll arrive to finish repairs on the same visit. We replace broken torsion springs, frayed lift cables, and damaged photo eye sensors using a full parts inventory that includes rollers, hinges, and replacement panels.",
    highlights: ["UL 325 Safety Testing", "1-Hour Response Time", "Parts On-Site"],
    icon: <Zap className="w-6 h-6" />,
    image: img247EmergencyRepair
  },
  {
    id: "springs",
    title: "Spring Repair & Replacement",
    description: "If you heard a loud \"bang\" from the garage or your door suddenly feels too heavy to lift, you likely need garage door spring repair. Our technicians arrive quickly to replace both torsion springs and extension springs that have snapped or lost their tension. We swap out worn coils, center bearings, and bearing plates using high-cycle spring sets.",
    highlights: ["High-Cycle Springs", "Torsion & Extension", "Center Bearings"],
    icon: <Layers className="w-6 h-6" />,
    image: imgSpringRepairReplacement
  },
  {
    id: "opener",
    title: "Opener Repair & Installation",
    description: "If your garage door won't open, stops halfway, or reverses for no clear reason, you probably have a garage door opener issue. We fix screw-drive, jackshaft, chain-drive, direct-drive, belt-drive, and DC-powered opener types. All new opener installs include battery backup systems that meet California requirements.",
    highlights: ["Smart Integration", "Battery Backup", "All Major Brands"],
    icon: <Settings className="w-6 h-6" />,
    image: imgOpenerRepairInstallation
  },
  {
    id: "install",
    title: "New Door Installation",
    description: "If your current garage door is dented, outdated, or not insulating your home properly, we can help with professional garage door installation. Our service includes new insulated panels, heavy-duty tracks, nylon rollers, and properly sized torsion springs. Every new installation comes with a lifetime limited warranty.",
    highlights: ["Custom Designs", "Insulated Panels", "Lifetime Warranty"],
    icon: <Construction className="w-6 h-6" />,
    image: imgNewDoorInstallation
  },
  {
    id: "commercial",
    title: "Commercial Door Repair",
    description: "We provide commercial garage door repair for shipping bays, warehouses, and storefronts throughout California. Our dual-licensed technicians fix roll-up doors, overhead doors, and high-lift systems on-site. We carry industrial-grade tracks, 3-inch rollers, wall stations, and high-cycle torsion spring sets.",
    highlights: ["Industrial Tracks", "3-Inch Rollers", "High-Lift Systems"],
    icon: <Lock className="w-6 h-6" />,
    image: imgCommercialDoorRepair
  },
  {
    id: "diagnostics",
    title: "General Diagnostics",
    description: "We provide garage door repair and general diagnostics to perform a complete maintenance tune-up on your system. This service includes a 25-point safety inspection, track alignment, and the adjustment of all mechanical components to ensure smooth operation. We give you a detailed report on-site.",
    highlights: ["25-Point Inspection", "Track Alignment", "Lubrication"],
    icon: <Wrench className="w-6 h-6" />,
    image: imgGeneralDiagnostics
  }
];

const CA_PROBLEMS = [
  {
    title: "Corrosion in Coastal Cities",
    desc: "In coastal areas like San Diego, Long Beach, and the SF Bay shoreline, salty marine air eats into metal hardware. Over time, that salt speeds up rust and heats into the metal parts.",
    solution: "We install galvanized tracks, stainless fasteners, and sealed rollers built for coastal homes.",
    image: imgAfter,
    before: imgBefore
  },
  {
    title: "Central Valley Heat Stress",
    desc: "In Fresno and Bakersfield, stretches of triple-digit heat beat on your door. That constant heat load wears out panels, springs, and electronics faster than in cooler areas.",
    solution: "We install insulated doors and high-temp openers with precise travel limits and UV-resistant seals.",
    image: imgAfter1,
    before: imgBefore
  },
  {
    title: "Bay Area Moisture & Fog",
    desc: "In high-fog regions, damp air creates surface rust and electrical issues even when it barely rains. This leads to blinking sensors and sticking bottom seals.",
    solution: "Our technicians apply rust-inhibiting lubricants and shield wiring to stop faults before they start.",
    image: imgAfter,
    before: imgBefore
  },
  {
    title: "Wildfire Soot & Ash",
    desc: "In wildfire-prone areas like the Sierra foothills, gritty buildup gums up moving parts and traps heat against unprotected garage door surfaces.",
    solution: "We providing deep-cleaning and upgrade systems to fire-rated doors with ember guards and reinforced seals.",
    image: imgAfter1,
    before: imgBefore
  }
];

const REGIONS = [
  {
    name: "Southern California",
    cities: "Los Angeles, San Diego, Long Beach, Anaheim, Santa Ana, Irvine, Riverside, San Bernardino, Huntington Beach, Oxnard, Glendale",
    counties: "Los Angeles, Orange, San Diego, Riverside, San Bernardino, Ventura, Imperial",
    image: imgDivGroup
  },
  {
    name: "Bay Area, CA",
    cities: "San Francisco, San Jose, Oakland, Fremont, Berkeley, Sunnyvale, Palo Alto, Santa Clara, Mountain View, Marin",
    counties: "San Francisco, Alameda, Santa Clara, San Mateo, Contra Costa, Marin, Sonoma, Napa, Solano",
    image: imgDivGroup1
  },
  {
    name: "Sacramento Region",
    cities: "Sacramento, Elk Grove, Roseville, Folsom, Rancho Cordova, Rocklin, Davis, Woodland",
    counties: "Sacramento, Placer, El Dorado, Yolo",
    image: imgDivGroup2
  },
  {
    name: "Central Valley, CA",
    cities: "Fresno, Bakersfield, Stockton, Modesto, Visalia, Merced, Tracy, Madera, Manteca",
    counties: "Fresno, Kern, San Joaquin, Stanislaus, Tulare, Merced, Madera, Kings",
    image: imgDivGroup3
  },
  {
    name: "Central Coast",
    cities: "Santa Barbara, San Luis Obispo, Monterey, Santa Cruz, Watsonville, Salinas, Ventura",
    counties: "Santa Barbara, San Luis Obispo, Monterey, Santa Cruz, San Benito",
    image: imgDivGroup4
  },
  {
    name: "Northern California",
    cities: "Redding, Eureka, Chico, Yuba City, Paradise, Arcata, Ukiah, Red Bluff",
    counties: "Shasta, Humboldt, Butte, Sutter, Tehama, Mendocino, Siskiyou",
    image: imgDivGroup5
  },
  {
    name: "Eastern, CA",
    cities: "Bishop, Mammoth Lakes, Truckee, South Lake Tahoe, Grass Valley, Nevada City",
    counties: "Inyo, Mono, Nevada, Plumas, Sierra, Alpine"
  }
];

const FAQS = [
  {
    q: "How much does garage door repair cost in California?",
    a: "Costs typically range from $150 to $600 depending on the issue. Minor repairs like sensor alignment are $75-$150, while replacing springs or motors ranges between $300 and $800. Coastal cities run 20-30% higher than inland areas."
  },
  {
    q: "Is it cheaper to repair or replace a garage door?",
    a: "Repair is usually cheaper ($150-$450). Replacement ($800-$2,500) makes sense if your door is over 15-20 years old, damaged beyond repair, or highly inefficient."
  },
  {
    q: "What are your service hours for California garage door repair?",
    a: "Our dispatch units are available from 7 a.m. to 9 p.m. daily across all major CA metros. We also provide 24/7 emergency response for situations where your car is trapped or your security is compromised."
  },
  {
    q: "Why is it dangerous to replace garage door springs yourself?",
    a: "Torsion springs are under thousands of pounds of tension. One slip of a winding bar or using the wrong tools can cause severe, life-altering injuries. Our licensed techs use high-cycle parts and professional calibration tools."
  },
  {
    q: "Does my homeowner's insurance cover garage door repairs?",
    a: "Many policies cover damage caused by vehicles or storms, but typical 'wear and tear' isn't usually covered. We provide detailed written estimates that you can submit to your insurance provider for review."
  },
  {
    q: "Which garage door brands do you service?",
    a: "We service every major brand including LiftMaster, Genie, Chamberlain, Amarr, C.H.I., Clopay, Wayne Dalton, and many more. Our trucks carry proprietary parts for nearly all residential and commercial systems."
  },
  {
    q: "How long does a garage door repair usually take?",
    a: "Most common repairs—like spring replacement or opener fixes—take about 60 to 90 minutes. We carry a full inventory on our trucks to ensure we can complete the job in a single visit without needing to order parts."
  },
  {
    q: "Where can I find garage door servicing near me?",
    a: "We have dispatch centers located in Los Angeles, San Diego, San Francisco, Sacramento, and Fresno. We serve 18 counties and over 200 cities across California with same-day response availability."
  }
];

// --- Components ---

const Reveal = ({ children, delay = 0, key }: { children: React.ReactNode, delay?: number, key?: any }) => {
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(ref);
      }
    }, { threshold: 0.1 });
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  return (
    <div ref={setRef} className={`transition-all duration-1000 ${isVisible ? 'aos-init' : ''}`} data-aos style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-8 pointer-events-none">
      <div className={`w-full max-w-7xl backdrop-blur-md rounded-[32px] py-3 pl-5 md:pl-5 pr-3 translate-y-[-10px] transform-gpu pointer-events-auto transition-all duration-500 ${scrolled || isOpen ? 'bg-white/95 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100' : 'bg-transparent shadow-none border-transparent'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center group cursor-pointer">
            <img 
              src="https://californiagaragerepair.com/wp-content/uploads/2021/09/logo.svg" 
              alt="California Garage Door Repair Logo" 
              className="h-[48px] w-auto object-contain transition-all duration-300 group-hover:scale-105" 
            />
          </div>

          <div className="hidden md:flex items-center gap-10">
            {["Home", "About", "Services", "Locations"].map((item) => (
              <a 
                key={item} 
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`} 
                className="font-black text-[12px] uppercase tracking-[0.2em] text-navy/70 hover:text-primary transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href={`tel:${PHONE_NUMBER.replace(/\D/g,'')}`} className="hidden xl:flex items-center gap-2 font-black text-base text-[#D32F2F] hover:text-primary transition-colors">
              <Phone className="w-4 h-4 fill-[#D32F2F] text-[#D32F2F]" />
              {PHONE_NUMBER}
            </a>
            <button className="hidden sm:block bg-primary text-white font-black text-[12px] uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl transition-all hover:bg-navy hover:scale-105 active:scale-95">
              Get Estimate
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-navy">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-8 flex flex-col gap-6 border-t border-slate-50 mt-4">
                {["Home", "About", "Services", "Locations"].map(link => (
                  <a key={link} href={link === "Home" ? "#" : `#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="font-black text-2xl text-navy hover:text-primary transition-colors">{link}</a>
                ))}
                <div className="pt-4">
                   <a href={`tel:${PHONE_NUMBER.replace(/\D/g,'')}`} className="flex items-center justify-center gap-3 bg-primary text-white font-black py-5 rounded-[20px] shadow-xl">
                      <Phone className="w-6 h-6 fill-white" />
                      {PHONE_NUMBER}
                   </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative flex flex-col pt-[114px] pb-[140px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full">
        <div className="relative">
          {/* Main Horizontal Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[94%] rounded-[40px] md:rounded-[64px] overflow-hidden relative shadow-[0_32px_80px_rgba(0,0,0,0.15)] flex items-center bg-navy"
          >
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src={imgGarageDoorRepairBackground}
                alt="Garage Door Repair Background"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy to-transparent"></div>
            </div>

            {/* Content Inside Card */}
            <div className="relative z-10 p-8 md:p-14 lg:pl-16 lg:pr-10 lg:py-16 max-w-2xl space-y-7">
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-primary fill-primary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Statewide 24/7 Response</span>
              </div>
              <h1 className="text-[60px] font-black text-white leading-[54px] tracking-[-3px]">
                Fast Garage Door <br/>
                Repair Across <br/>
                <span className="text-primary italic">California</span>
              </h1>

              <p className="text-[20px] leading-[28.5px] text-[#cad5e2] font-semibold max-w-lg">
                Expert local service for broken springs, faulty openers, and door installations. We dispatch within 60 minutes statewide.
              </p>

              <div className="flex flex-wrap items-center gap-y-3 gap-x-5 max-w-[570px] mb-[28px]">
                {[
                  { text: "24/7 Emergency Response", width: "w-[250px]" },
                  { text: "Same-Day Major CA City Dispatch", width: "w-[280px]" },
                  { text: "CSLB Licensed (#1077353)", width: "w-[250px]" },
                  { text: "Fully Stocked Service Units", width: "w-[250px]" }
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-3 ${item.width}`}>
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-bold text-white/90">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-5 pt-2">
                <button className="bg-[#d32f2f] hover:bg-[#B71C1C] text-white font-black text-lg px-10 h-[64px] rounded-[24px] shadow-2xl shadow-red-900/20 transition-all hover:scale-[1.05] active:scale-95 flex items-center justify-center gap-4">
                  <Phone className="w-6 h-6" />
                  {PHONE_NUMBER}
                </button>
                <button className="bg-white/10 backdrop-blur-[6px] border-2 border-white/40 text-white font-bold text-lg px-[42px] h-[64px] rounded-[24px] transition-all hover:scale-[1.05] flex items-center justify-center gap-2 hover:bg-white/20">
                  Get Free Estimate
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Side Floating Composite - Stays in the same relative position */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex justify-end items-center h-[900px] pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-[768px] h-[880px] mr-0"
            >
              {/* Image 2: Technician (Front Overlapping) */}
              <div className="absolute right-0 bottom-0 w-[512px] aspect-[3/4] z-20 transition-transform duration-700">
                <img
                  src={imgExpertTechnician}
                  alt="Expert Technician"
                  className="w-full h-full object-cover rounded-[64px] shadow-2xl"
                />
                
                <div className="absolute -bottom-10 -right-4 bg-white p-8 rounded-[40px] shadow-premium z-30 flex items-center gap-5 pointer-events-auto">
                  <div className="w-14 h-14 bg-[#00c950] rounded-[32px] flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-navy leading-none">Same Day</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-none mt-2">Response Ready</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent rounded-full blur-[120px] -z-10 opacity-70"></div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Indicators - Now under the card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center gap-5 mt-[10px] pt-12"
        >
          <div className="flex items-center gap-4 bg-[#f8fafc] p-[12px] rounded-[24px] h-[72px]">
            <ShieldCheck className="w-12 h-12 text-primary" />
            <div>
              <div className="text-sm font-black text-navy uppercase tracking-widest leading-none mb-1">Guaranteed</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">Licensed & Insured ({LICENSE_NUMBER})</div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-[#f8fafc] p-[12px] rounded-[24px] h-[72px]">
            <div className="flex">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}
            </div>
            <div>
              <div className="text-sm font-black text-navy uppercase tracking-widest leading-none mb-1">4.9 Rating</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">1,200+ Reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureSection = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="w-full px-4 sm:px-6 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4 md:gap-y-8 max-w-[1216px] mx-auto">
        {[
          { title: "24/7 Hotline", icon: <Phone />, desc: "Expert garage door service is always available—no matter the hour, including weekends and holidays." },
          { title: "1-Hour Response", icon: <Clock />, desc: "We dispatch the nearest technician available near you in as little as 1 hour, based on your location." },
          { title: "Fully Stocked Trucks", icon: <Truck />, desc: "Our vehicles carry extensive parts inventory for most brands, allowing us to complete 90% of repairs same-day." },
          { title: "Transparent Pricing", icon: <FileText />, desc: "No-obligation written estimate before we start. Upfront quotes without hidden fees or regional markups." }
        ].map((f, i) => (
          <Reveal key={i} delay={i * 100}>
            <div className="p-[41px] rounded-[40px] bg-[#f8fafc] border border-[#f1f5f9] transition-all h-full group flex flex-col gap-6 text-center lg:text-left">
              <div className="size-[64px] rounded-[32px] bg-white shadow-[0px_10px_40px_-10px_rgba(0,0,0,0.08),0px_4px_20px_-8px_rgba(0,0,0,0.06)] flex items-center justify-center text-primary mx-auto lg:mx-0 transition-transform">
                {React.cloneElement(f.icon as React.ReactElement, { className: "w-8 h-8" })}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-[20px] font-bold text-navy tracking-[-0.5px] leading-[20px] transition-colors">{f.title}</h3>
                <p className="text-[18px] text-[#62748e] leading-[32px] font-medium">{f.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const BrandTicker = () => (
  <div className="bg-slate-50 py-12 border-y border-slate-100 overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 mb-8">
      <p className="text-center text-xs font-black uppercase tracking-[0.3em] text-slate-400">Trusted to repair all premium brands</p>
    </div>
    <div className="flex animate-scroll gap-20 whitespace-nowrap items-center">
      {[...BRANDS, ...BRANDS].map((brand, i) => (
        <div key={i} className="text-2xl md:text-3xl font-black text-slate-300 hover:text-primary transition-colors cursor-default tracking-tighter opacity-80 italic">
          {brand.toUpperCase()}
        </div>
      ))}
    </div>
  </div>
);

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="w-full px-4 sm:px-6 relative z-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-24 max-w-[768px] mx-auto flex flex-col gap-4">
            <span className="text-primary font-bold text-xs uppercase tracking-[4.8px] leading-[16px]">Statewide Expertise</span>
            <h2 className="text-4xl md:text-[56px] font-black text-navy tracking-[-1.4px] leading-[48px] md:leading-[64px]">Complete Garage Door & Gate Solutions</h2>
            <p className="text-[#62748e] text-[18px] font-medium leading-[32px] pt-2">Flow with expert repair, same-day dispatch, and premium parts designed for California's specific needs.</p>
          </div>

          <div className="flex flex-col gap-32">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-20 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image Side */}
                <div className="flex-1 w-full relative">
                  <Reveal delay={100}>
                    <div className="relative">
                      <div className="overflow-hidden rounded-[48px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] relative h-[350px]">
                        <img src={s.image} className="w-full h-full object-cover" alt={s.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.3)] to-transparent"></div>
                      </div>

                      {/* Floating Badge - Top Left */}
                      <div className="absolute top-8 left-8">
                         <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-xl flex items-center gap-3 border border-white/50">
                            <CheckCircle2 className="w-4 h-4 text-[#00c950]" />
                            <span className="text-[10px] font-black text-navy uppercase tracking-[1px]">{s.highlights[0]}</span>
                         </div>
                      </div>

                      {/* Conditional Floating Cards */}
                      {i % 3 === 0 && (
                        <div className="absolute bottom-12 right-12">
                          <div className="bg-white p-6 rounded-[32px] shadow-2xl flex items-center gap-4 max-w-[240px]">
                             <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                               <Zap className="w-6 h-6" />
                             </div>
                             <div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[1px] leading-none mb-1">Status</div>
                                <div className="text-sm font-black text-navy uppercase leading-none">Safety Active</div>
                             </div>
                          </div>
                        </div>
                      )}

                      {i % 3 === 1 && (
                        <div className="absolute bottom-8 left-12 right-12">
                           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-[32px] shadow-2xl text-white flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                 <div className="size-10 bg-green-500/80 rounded-full flex items-center justify-center">
                                    <CheckCircle2 className="w-6 h-6" />
                                 </div>
                                 <div>
                                    <div className="text-[9px] font-black uppercase tracking-widest opacity-70">Tension Calibration</div>
                                    <div className="text-xs font-black">Properly Counterbalanced</div>
                                 </div>
                              </div>
                              <div className="h-1 w-20 bg-white/20 rounded-full overflow-hidden">
                                 <div className="h-full bg-green-400 w-full"></div>
                              </div>
                           </div>
                        </div>
                      )}

                      {i % 3 === 2 && (
                        <div className="absolute -bottom-6 left-8">
                          <div className="bg-white p-5 rounded-[28px] shadow-2xl flex items-center gap-4">
                             <img
                                src={imgDanteAyala}
                                className="size-12 rounded-full object-cover border-2 border-white shadow-sm"
                                alt="Technician"
                             />
                             <div>
                                <div className="text-sm font-black text-navy leading-none">Senior Tech</div>
                                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Pending Field Sync</div>
                             </div>
                             <div className="size-8 bg-yellow-400/20 rounded-full flex items-center justify-center text-yellow-600">
                                <Clock className="w-4 h-4" />
                             </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>

                {/* Text Side */}
                <div className="flex-1 w-full flex flex-col">
                  <Reveal delay={200}>
                    <div className="flex items-center gap-4 text-primary">
                       <div className="size-12 rounded-[32px] bg-[rgba(29,78,216,0.05)] flex items-center justify-center">
                          {s.icon}
                       </div>
                       <span className="text-xs font-black uppercase tracking-[3.6px] leading-[16px]">{s.id.toUpperCase()} SERVICE</span>
                    </div>
                    <h3 className="text-[43.8px] font-black text-navy tracking-[-2.2px] leading-[52px] pt-4">
                      {s.title}
                    </h3>
                    <p className="text-[#62748e] text-[18px] font-medium leading-[32px] w-full pt-6">
                      {s.description}
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                      {s.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-[#f1f5f9] border border-[#f1f5f9] px-[13px] py-2 rounded-full text-xs font-bold text-navy shadow-sm">
                          <div className="size-[6px] rounded-full bg-primary"></div>
                          {h}
                        </div>
                      ))}
                    </div>

                    <a href="#contact" className="inline-flex items-center gap-4 text-primary font-black group text-lg pb-[10px] border-b-2 border-transparent hover:border-primary transition-all pt-10">
                      Explore {s.title.split(' ')[0]} Management <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </a>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const LocationsSection = () => {
  const [activeRegion, setActiveRegion] = useState(0);

  return (
    <section id="locations" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-primary/5 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block">Service Area</span>
          <h2 className="text-3xl md:text-[56px] font-black text-navy tracking-tight mb-6 md:leading-[64px]">Serving All of California</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">From the Bay Area to SoCal, our technicians provide 1-hour response times in all major metros.</p>
        </div>

        <div className="bg-white rounded-[40px] lg:rounded-[64px] shadow-2xl overflow-hidden">
          {/* Desktop: 3-column grid */}
          <div className="hidden lg:grid lg:grid-cols-3">
            <div className="border-r border-slate-200 bg-white p-10">
              <div className="flex flex-col">
                {REGIONS.map((region, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveRegion(i)}
                    className={`w-full text-left transition-all flex items-center justify-between group min-h-[80px] ${i !== REGIONS.length - 1 ? 'border-b border-slate-200' : ''} px-[0px] py-[24px]`}
                  >
                    <span className={`font-black text-xl tracking-tight transition-colors ${activeRegion === i ? 'text-primary underline decoration-primary decoration-2 underline-offset-[6px]' : 'text-navy group-hover:text-primary/70'}`}>
                      {region.name}
                    </span>
                    <ChevronRight className={`w-6 h-6 transition-all ${activeRegion === i ? 'text-primary' : 'text-slate-300 group-hover:text-primary'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-2 relative">
              {activeRegion >= 0 && REGIONS[activeRegion] && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRegion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-14 relative h-full flex flex-col justify-center min-h-[500px] overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none"></div>

                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      <img
                        src={REGIONS[activeRegion].image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-25"
                        style={{
                          maskImage: 'radial-gradient(circle at bottom right, black, transparent 65%)',
                          WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 65%)'
                        }}
                      />
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      <h3 className="text-[44px] font-black text-navy mb-10 leading-[52px] flex items-center gap-4">
                        <div className="w-12 h-12 rounded-3xl bg-primary flex items-center justify-center text-white"><MapPin className="w-6 h-6" /></div>
                        {REGIONS[activeRegion].name}
                      </h3>

                      <div className="space-y-12 flex-1">
                        <div className="space-y-4">
                          <div className="text-xs font-black text-primary uppercase tracking-[0.2em]">Major Cities</div>
                          <p className="text-2xl font-bold text-navy-light leading-[38px]">{REGIONS[activeRegion].cities}</p>
                        </div>
                        <div className="space-y-4">
                          <div className="text-xs font-black text-primary uppercase tracking-[0.2em]">Served Counties</div>
                          <p className="text-lg font-semibold text-slate-500 leading-[28px]">{REGIONS[activeRegion].counties}</p>
                        </div>
                      </div>

                      <div className="mt-12 flex gap-4">
                         <button className="px-8 py-5 rounded-[24px] bg-[#D32F2F] text-white font-black hover:bg-[#B71C1C] transition-all shadow-lg shadow-red-900/20">Schedule Repair</button>
                         <button className="px-8 py-5 rounded-[24px] border-2 border-navy font-bold text-navy hover:bg-slate-50 transition-all">Zip Code Checker</button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Mobile/Tablet: Accordion */}
          <div className="lg:hidden flex flex-col">
            {REGIONS.map((region, i) => (
              <div key={i} className="w-full">
                <button
                  onClick={() => setActiveRegion(activeRegion === i ? -1 : i)}
                  className={`w-full text-left px-10 py-6 transition-all flex items-center justify-between group min-h-[80px] ${i !== REGIONS.length - 1 || activeRegion === i ? 'border-b border-slate-200' : ''}`}
                >
                  <span className={`font-black text-xl tracking-tight transition-colors ${activeRegion === i ? 'text-primary underline decoration-primary decoration-2 underline-offset-[6px]' : 'text-navy group-hover:text-primary/70'}`}>
                    {region.name}
                  </span>
                  <ChevronRight className={`w-6 h-6 transition-all ${activeRegion === i ? 'text-primary -rotate-90' : 'text-slate-300 group-hover:text-primary rotate-90'}`} />
                </button>

                <AnimatePresence>
                  {activeRegion === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-10 sm:p-14 relative min-h-[500px] overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none"></div>

                        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                          <img
                            src={region.image}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover opacity-25"
                            style={{
                              maskImage: 'radial-gradient(circle at bottom right, black, transparent 65%)',
                              WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 65%)'
                            }}
                          />
                        </div>

                        <div className="relative z-10">
                          <h3 className="text-3xl sm:text-[44px] font-black text-navy mb-10 leading-[36px] sm:leading-[52px] flex items-center gap-4">
                            <div className="w-12 h-12 rounded-3xl bg-primary flex items-center justify-center text-white"><MapPin className="w-6 h-6" /></div>
                            <span className="break-words">{region.name}</span>
                          </h3>

                          <div className="space-y-12">
                            <div className="space-y-4">
                              <div className="text-xs font-black text-primary uppercase tracking-[0.2em]">Major Cities</div>
                              <p className="text-xl sm:text-2xl font-bold text-navy-light leading-[38px]">{region.cities}</p>
                            </div>
                            <div className="space-y-4">
                              <div className="text-xs font-black text-primary uppercase tracking-[0.2em]">Served Counties</div>
                              <p className="text-lg font-semibold text-slate-500 leading-[28px]">{region.counties}</p>
                            </div>
                          </div>

                          <div className="mt-12 flex flex-col sm:flex-row gap-4">
                             <button className="h-16 px-8 bg-[#D32F2F] text-white rounded-3xl font-black hover:bg-[#B71C1C] transition-all shadow-lg shadow-red-900/20 w-full sm:w-auto">Schedule Repair</button>
                             <button className="h-16 px-8 border-2 border-navy rounded-3xl font-bold text-navy hover:bg-slate-50 transition-all w-full sm:w-auto">Zip Code Checker</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="bg-slate-100/60 rounded-[64px] p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-2/5">
            <h2 className="text-4xl md:text-[56px] font-black text-navy md:leading-[64px] tracking-tighter">
              California<br />
              Garage Door<br />
              Repair FAQs
            </h2>
          </div>
          <div className="lg:w-3/5 space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-[24px] transition-all duration-300">
                <button 
                  onClick={() => setActive(active === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left font-black text-navy transition-colors"
                >
                  <span className="text-lg md:text-xl pr-8 leading-tight">{faq.q}</span>
                  <div className="shrink-0 flex items-center justify-center">
                    {active === i ? 
                      <Minus className="w-6 h-6 text-navy" strokeWidth={3} /> : 
                      <Plus className="w-6 h-6 text-navy" strokeWidth={3} />
                    }
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 pt-0 text-slate-500 font-medium leading-relaxed prose prose-slate max-w-none">
                        <div className="w-full h-px bg-slate-50 mb-6" />
                        <p className="text-sm md:text-[18px]">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const EstimatesSection = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
       <div className="text-center mb-20">
          <span className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4 block">The Process</span>
          <h2 className="text-3xl md:text-[56px] font-black text-navy md:leading-[64px] tracking-tighter">How it Works</h2>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
         <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-100 hidden lg:block"></div>
         {[
           { n: "01", t: "On-site Inspection", d: "Our technician arrives and inspects your entire system using our 25-point inspection." },
           { n: "02", t: "Written Estimate", d: "Get a clear, detailed breakdown of the total cost before any work begins." },
           { n: "03", t: "You Give Approval", d: "Review the estimate and decide. No pressure, say yes or walk away happily." },
           { n: "04", t: "We Get to Work!", d: "Once approved, we perform the repairs immediately using high-quality OEM parts." }
         ].map((step, i) => (
           <Reveal key={i} delay={i * 100}>
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-[40px] transition-all relative z-10 group h-full">
                <div className="text-6xl font-black text-primary mb-6 transition-colors">{step.n}</div>
                <h3 className="text-navy text-xl font-bold mb-4">{step.t}</h3>
                <p className="text-slate-500 text-[18px] leading-[28px] font-semibold">{step.d}</p>
            </div>
           </Reveal>
         ))}
       </div>
    </div>
  </section>
);

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-x-0 -top-px h-24 bg-gradient-to-b from-slate-50 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="max-w-lg">
              <span className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4 block">Request Service</span>
              <h2 className="text-3xl md:text-[56px] font-black text-navy md:leading-[64px] mb-8">California's Local <br/>Repair Experts</h2>
              <p className="text-[18px] text-slate-500 font-normal max-w-sm mb-8">
                We've repaired over 10,000+ doors. Trust the local team for same-day service and professional results.
              </p>
              
              <div className="flex items-center gap-6">
                <div className="flex">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-500 fill-yellow-400" />)}
                </div>
                <div className="h-4 w-px bg-slate-300"></div>
                <div className="text-lg font-black text-navy tracking-tight uppercase">5.0 RATING</div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="bg-slate-50 p-8 rounded-[44px] border border-slate-100 w-full max-w-[500px]">
                <div className="grid grid-cols-2 gap-10">
                  <div className="flex items-center gap-4 text-navy">
                    <ShieldCheck className="w-12 h-12 text-primary shrink-0" />
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Licensed</div>
                      <div className="text-sm font-black uppercase">{LICENSE_NUMBER}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-navy">
                    <Truck className="w-12 h-12 text-[#D32F2F] shrink-0" />
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Dispatch</div>
                      <div className="text-sm font-black uppercase">60 Min Response</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                 <div className="w-16 h-16 bg-[#D32F2F] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-900/20 transition-transform">
                   <Phone className="w-8 h-8" />
                 </div>
                 <div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Emergency Dispatch</div>
                    <div className="text-3xl font-black text-navy tracking-tighter">{PHONE_NUMBER}</div>
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 border border-slate-200 rounded-[50px] shadow-2xl relative">
            <h3 className="text-4xl font-black text-[#2554D7] text-center mb-2 italic">Get Free Estimate</h3>
            <p className="text-2xl font-black text-navy text-center mb-10 tracking-tight uppercase">In Minutes</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <select className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer font-bold text-navy">
                  <option>Choose Service*</option>
                  <option>Garage Door Repair</option>
                  <option>Spring Replacement</option>
                  <option>Opener Maintenance</option>
                  <option>New Installation</option>
                </select>
                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="Preferred Date*" />
                  <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="From*" />
                  <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="To*" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="Full Name*" />
                <input type="tel" className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="Phone*" />
              </div>

              <input type="email" className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="E-mail*" />
              <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-bold placeholder:text-slate-400" placeholder="Full Address*" />

              <button type="submit" className="w-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-black py-6 rounded-[24px] shadow-xl shadow-red-900/20 transition-all hover:scale-[1.02] active:scale-95 text-2xl mt-4 uppercase">
                Send Request
              </button>
              
              <div className="text-[10px] text-center text-slate-500 mt-6 font-bold uppercase tracking-widest">
                Protected by reCAPTCHA & <a href="#" className="text-primary hover:underline">Privacy Policy</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
    <div className="w-full px-4 sm:px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Section: Brand & Navigation */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 mb-16 px-[32px] py-[0px]">
          {/* Left: Brand Statement */}
          <div className="flex flex-col gap-6 w-full lg:max-w-[400px]">
            <div className="flex flex-col gap-8">
              <img
                src="https://californiagaragerepair.com/wp-content/uploads/2021/09/logo.svg"
                alt="Logo"
                className="h-[48px] w-[56px] object-contain self-start"
              />
              <h3 className="text-[29.8px] font-black text-navy leading-[36px] tracking-[-1.5px]">
                Garage door service <br />
                that puts you in charge
              </h3>
            </div>

            <div className="flex flex-col gap-6 pt-4">
              <h4 className="font-black text-navy uppercase text-xs tracking-[1.2px] border-b border-[#f1f5f9] pb-[17px]">Contact us</h4>
              <div className="flex flex-col md:flex-row lg:flex-row xl:flex-col gap-10 md:gap-12 xl:gap-10">
                <div className="flex flex-col gap-2 md:w-[288px] xl:w-auto">
                  <p className="text-[10px] font-black text-[#90a1b9] uppercase tracking-[1px] leading-[15px]">General Inquiries</p>
                  <p className="font-black text-navy text-sm leading-[20px]">support@californiagaragerepair.com</p>
                  <p className="font-black text-navy text-sm leading-[20px]">CA: +1 (323) 282 5111</p>
                  <p className="font-black text-navy text-sm leading-[20px]">License: {LICENSE_NUMBER}</p>
                </div>
                <div className="flex flex-col gap-2 md:w-[288px] md:pb-8 xl:w-auto xl:pb-0">
                  <p className="text-[10px] font-black text-[#90a1b9] uppercase tracking-[1px] leading-[15px]">Emergency Support</p>
                  <p className="font-black text-navy text-sm leading-[20px]">+1 (323) 282 5111</p>
                  <p className="text-primary font-black text-xs uppercase leading-[16px]">Emergency: 24/7/365</p>
                </div>
              </div>

              <div className="flex items-center pt-4">
                 <a href="#" className="size-[40px] bg-[#f8fafc] rounded-[24px] flex items-center justify-center text-navy hover:bg-primary hover:text-white transition-all shadow-sm">
                    <Facebook className="w-5 h-5" />
                 </a>
              </div>
            </div>
          </div>

          {/* Right: Menu Columns */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="flex flex-col gap-8">
              <h4 className="font-black text-navy uppercase text-xs tracking-[1.2px]">Services</h4>
              <ul className="flex flex-col gap-4">
                {[
                  "New Garage Door Installation",
                  "24/7 Emergency Repairs",
                  "Commercial Door Repair",
                  "Garage Door Spring Repair",
                  "Garage Door Spring Replacement",
                  "Garage Door Opener Repair",
                  "Damaged Tracks Fix",
                  "Roll Up Door Repair",
                  "Gate Repair Services",
                  "Gate Installation Services",
                  "Full-Service Gate Repair"
                ].map(item => (
                  <li key={item}><a href="#" className="text-[#62748e] text-sm font-medium hover:text-primary transition-colors leading-[20px]">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-8">
                <h4 className="font-black text-navy uppercase text-xs tracking-[1.2px]">Company</h4>
                <ul className="flex flex-col gap-4">
                  {["About us", "Careers", "Blog", "Contact us"].map(item => (
                    <li key={item}><a href="#" className="text-[#62748e] text-sm font-medium hover:text-primary transition-colors leading-[20px]">{item}</a></li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-8">
                <h4 className="font-black text-navy uppercase text-xs tracking-[1.2px]">Business Hours</h4>
                <div className="text-[#62748e] text-sm font-medium flex flex-col gap-1">
                  <p className="leading-[20px]">Mon-Sun: 7 a.m. — 9 p.m.</p>
                  <p className="text-primary font-black leading-[20px]">Emergency: 24/7/365</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8 md:col-span-2 lg:col-span-1">
              <h4 className="font-black text-navy uppercase text-xs tracking-[1.2px]">Service Areas</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Los Angeles", "San Diego", "San Francisco", "San Jose", "Sacramento",
                  "Oakland", "Fresno", "Long Beach", "Riverside", "Anaheim",
                  "Bakersfield", "Santa Monica", "Palm Springs"
                ].map(city => (
                  <span key={city} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-navy transition-all cursor-default">
                    {city}
                  </span>
                ))}
                <a href="#locations" className="px-3 py-1.5 text-primary text-[10px] font-black uppercase tracking-[1px] hover:underline">+ All of CA →</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Legal & Disclaimer */}
        <div className="pt-12 border-t border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="text-[10px] font-black text-slate-300 uppercase tracking-[1px]">
              © 2010—2026 CALIFORNIA GARAGE REPAIR INC.
            </div>
            <div className="flex flex-wrap gap-6 md:gap-8">
              {["Legal Agreements", "Privacy Policy", "Terms & Conditions", "Cookies Declaration"].map(item => (
                <a key={item} href="#" className="text-[10px] font-black text-slate-300 hover:text-navy uppercase tracking-[1px] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <p className="text-[9px] text-slate-300 font-medium uppercase tracking-[0.9px] leading-[14px] max-w-4xl">
            DISCLAIMER: California Garage Door Repair is a direct service provider and referral network. Calls and forms may be routed to an authorized local partner to ensure 24/7 service. See our Terms and Privacy Policy for details.
          </p>
        </div>
      </div>
    </div>
  </footer>
);

const BeforeAfterSlider = ({ before, after }: { before: string, after: string }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const container = (e.target as HTMLElement).closest('.comparison-container');
    if (!container) return;
    
    const rect = container.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      className="comparison-container relative w-full h-full rounded-[48px] overflow-hidden shadow-2xl cursor-ew-resize select-none min-h-[400px]"
      onMouseMove={handleMove}
      onScroll={(e) => e.preventDefault()}
      onTouchMove={handleMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* After Image (Background) */}
      <img src={after} className="absolute inset-0 w-full h-full object-cover" alt="After" />
      
      {/* Before Image (Clip) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={before} className="absolute inset-0 w-full h-full object-cover" alt="Before" />
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute inset-y-0 w-1 bg-white shadow-[0_0_20px_rgba(0,0,0,0.5)] z-10 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-12 h-12 rounded-full bg-white border-4 border-white/20 shadow-xl flex items-center justify-center text-navy backdrop-blur-md transition-transform active:scale-110">
           <div className="flex gap-1">
             <div className="w-1.5 h-1.5 rounded-full bg-navy/20"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-navy/20"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-navy/20"></div>
           </div>
        </div>
        
        {/* Labels - BEFORE left, AFTER right */}
        <div className="absolute top-8 left-8 bg-black/40 backdrop-blur px-4 py-2 rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/20">BEFORE</div>
        <div className="absolute top-8 right-8 bg-black/40 backdrop-blur px-4 py-2 rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/20">AFTER</div>
      </div>
    </div>
  );
};

const ProblemsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % CA_PROBLEMS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + CA_PROBLEMS.length) % CA_PROBLEMS.length);

  return (
    <section id="projects" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-4 block">California Specifics</span>
          <h2 className="text-4xl md:text-[56px] font-black text-navy tracking-tighter md:leading-[64px] mb-8">Built for the California Climate</h2>
          <p className="text-lg text-slate-500 font-medium">California's climate is tough on garage doors. Interactive case studies showcasing our statewide solutions.</p>
        </div>

        <div className="relative mb-16 overflow-visible">
          <div 
            className="flex gap-8 transition-transform duration-700 ease-out"
            style={{ transform: `translateX(calc(5% - ${currentIndex * 90}% - ${currentIndex * 32}px))` }}
          >
            {CA_PROBLEMS.map((problem, idx) => (
              <div 
                key={idx}
                className="w-[90%] shrink-0 bg-white rounded-[64px] p-6 lg:pl-6 lg:pr-16 lg:py-6 shadow-2xl flex flex-col lg:flex-row items-stretch gap-12 transition-all duration-700"
              >
                <div className="flex-1 w-full relative flex items-center">
                  <BeforeAfterSlider before={problem.before} after={problem.image} />
                </div>

                <div className="flex-1 w-full space-y-8 flex flex-col justify-center py-6">
                  <div className="space-y-6">
                    <h3 className="text-3xl md:text-[44px] font-black text-navy md:leading-[52px] tracking-tighter">
                      {problem.title}
                    </h3>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">
                      {problem.desc}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                          <Wrench className="w-5 h-5" />
                       </div>
                       <span className="text-xs font-black text-navy uppercase tracking-widest">Verified Solution</span>
                    </div>
                    <p className="text-sm font-bold text-navy leading-relaxed italic">
                      "{problem.solution}"
                    </p>
                  </div>

                  <div className="flex items-center gap-8">
                     <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                          <img key={i} src={`https://i.pravatar.cc/100?u=${i + idx * 10}`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="User" />
                        ))}
                        <div className="w-10 h-10 rounded-full bg-primary border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">+12</div>
                     </div>
                     <div>
                        <div className="text-xs font-black text-navy">99% Project Success</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Across {problem.title.split(' ')[0]} Region</div>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
          <button 
            onClick={prev}
            className="w-16 h-16 rounded-[24px] bg-white border border-slate-200 flex items-center justify-center text-navy hover:bg-slate-50 transition-all shadow-sm group"
          >
            <ChevronRight className="w-6 h-6 rotate-180 group-hover:-translate-x-1 transition-transform" />
          </button>

          <div className="flex-1 h-16 bg-white border border-slate-200 rounded-[24px] px-8 flex items-center gap-6">
             <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                   className="h-full bg-primary"
                   animate={{ width: `${((currentIndex + 1) / CA_PROBLEMS.length) * 100}%` }}
                />
             </div>
             <div className="text-xs font-black text-navy tabular-nums">
               {String(currentIndex + 1).padStart(2, '0')} / {String(CA_PROBLEMS.length).padStart(2, '0')}
             </div>
          </div>

          <button 
            onClick={next}
            className="w-16 h-16 rounded-[24px] bg-white border border-slate-200 flex items-center justify-center text-navy hover:bg-slate-50 transition-all shadow-sm group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const VideoTestimonials = () => {
  const testimonials = [
    { img: imgUser, name: "Jessica M." },
    { img: imgUser1, name: "David L." },
    { img: imgUser2, name: "Michael R." },
    { img: imgUser, name: "Sarah K." },
    { img: imgUser1, name: "Robert P." },
    { img: imgUser2, name: "Emma S." },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-0.5 w-12 bg-primary"></div>
            <span className="text-primary font-black text-xs uppercase tracking-[0.4em]">Video Testimonials</span>
            <div className="h-0.5 w-12 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-[56px] font-black text-navy tracking-tighter md:leading-[64px] mb-6 text-center">Video Testimonials From Our Clients</h2>
          <p className="text-slate-500 text-[18px] font-normal text-center">Watch what our clients say about our California garage door repair services</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative aspect-square rounded-[32px] overflow-hidden cursor-pointer shadow-2xl"
            >
              <img 
                src={t.img} 
                alt={`Testimonial ${i + 1}`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/40 transition-colors duration-500 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform duration-500 md:group-hover:scale-110 transform-gpu mb-4">
                  <Play className="w-6 h-6 text-primary fill-primary ml-1" />
                </div>
                <span className="text-white font-black text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Click here to play
                </span>
                <div className="absolute bottom-6 left-6 text-left">
                   <p className="text-white font-bold text-lg">{t.name}</p>
                   <p className="text-white/60 text-xs font-medium uppercase tracking-widest">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechniciansSection = () => {
  const techs = [
    { name: "Dante Ayala", role: "Garage Door Technician", img: imgDanteAyala },
    { name: "David Kipperman", role: "Gate Installation Specialist", img: imgDavidKipperman },
    { name: "Keith Brandon", role: "Gate Installation Specialist", img: imgKeithBrandon },
    { name: "Dillon Figueroa", role: "Garage Door Technician", img: imgDillonFigueroa },
  ];

  return (
    <section className="py-24 bg-slate-100/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-0.5 w-12 bg-primary"></div>
            <span className="text-primary font-black text-xs uppercase tracking-[0.4em]">Expert Team</span>
            <div className="h-0.5 w-12 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-[56px] font-black text-navy tracking-tighter md:leading-[64px] max-w-4xl mx-auto text-center">Our California-Licensed Garage Door Technicians</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {techs.map((tech, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="bg-white rounded-[40px] shadow-premium border border-slate-200/50 flex flex-col overflow-hidden group transition-all duration-500"
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-slate-100">
                <img 
                  src={tech.img} 
                  alt={tech.name} 
                  className="w-full h-full object-cover transition-transform duration-700" 
                />
              </div>
              <div className="p-8 text-center bg-white">
                <h3 className="text-navy text-2xl font-black mb-2 transition-colors">{tech.name}</h3>
                <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">{tech.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
          <button 
            className="w-16 h-16 rounded-[24px] bg-white border border-slate-200 flex items-center justify-center text-navy hover:bg-slate-50 transition-all shadow-sm group"
          >
            <ChevronRight className="w-6 h-6 rotate-180 group-hover:-translate-x-1 transition-transform" />
          </button>

          <div className="flex-1 h-16 bg-white border border-slate-200 rounded-[24px] px-8 flex items-center gap-6">
             <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                <div 
                   className="h-full bg-primary w-[25%]"
                />
             </div>
             <div className="text-xs font-black text-navy tabular-nums">
               01 / 04
             </div>
          </div>

          <button 
            className="w-16 h-16 rounded-[24px] bg-white border border-slate-200 flex items-center justify-center text-navy hover:bg-slate-50 transition-all shadow-sm group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/10 selection:text-primary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <BrandTicker />
        <FeatureSection />
        
        {/* Company Overview Section */}
        <section id="about" className="py-24 bg-white relative">
          <div className="w-full px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center max-w-[1216px] mx-auto">
              <div className="relative">
                <img
                  src={imgProfessionalTeam}
                  alt="Professional Team"
                  className="rounded-[40px] lg:rounded-[48px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] w-full lg:w-[568px] h-[600px] object-cover"
                />
                <div className="absolute bottom-[-32px] right-[38px] sm:right-[60px] lg:right-[-31px] bg-white p-8 rounded-[32px] shadow-[0px_10px_40px_-10px_rgba(0,0,0,0.08),0px_4px_20px_-8px_rgba(0,0,0,0.06)] flex items-center gap-4">
                  <div className="size-[56px] bg-[#00c950] rounded-[32px] flex items-center justify-center text-white shadow-[0px_10px_15px_-3px_rgba(0,201,80,0.2),0px_4px_6px_-4px_rgba(0,201,80,0.2)]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-navy leading-[24px]">10,000+</div>
                    <div className="text-xs text-[#62748e] font-bold uppercase tracking-[1.2px] leading-[16px] mt-1">Repairs Completed</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-primary font-black text-xs uppercase tracking-[3.6px] leading-[16px]">Who We Are</span>
                <h2 className="text-[29.8px] md:text-[55.7px] font-black text-navy tracking-[-1.5px] md:tracking-[-2.8px] leading-[36px] md:leading-[64px]">Statewide Coverage. <br/>Local Expertise.</h2>
                <p className="text-[18px] text-[#45556c] leading-[32px] font-semibold italic pt-4">CaliforniaGarageDoor provides comprehensive statewide garage door repair, serving all major metro areas and surrounding communities.</p>
                <p className="text-[18px] text-[#62748e] leading-[32px] font-medium pt-4">Whether you need routine maintenance, same-day repair, or emergency service, we are the garage door company you can call. Expert garage door service is always available—no matter the hour, including weekends and holidays.</p>
                <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8 pt-4">
                  {[
                    "CSLB Licensed (#1077353)",
                    "$2M Liability Insurance",
                    "Fully Stocked Truck Fleets",
                    "Background Checked Techs"
                  ].map((x, i) => (
                    <div key={i} className="flex items-center gap-3 h-6">
                      <div className="size-6 rounded-full bg-[rgba(29,78,216,0.1)] flex items-center justify-center text-primary">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-navy text-sm leading-[20px]">{x}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-8 flex flex-col sm:flex-row gap-4 sm:justify-start">
                  <button className="bg-[#1d4ed8] hover:bg-navy-light text-white font-black px-10 py-5 rounded-[24px] shadow-[0px_20px_25px_-5px_rgba(15,23,42,0.2),0px_8px_10px_-6px_rgba(15,23,42,0.2)] transition-all hover:scale-105 inline-flex items-center justify-center gap-2 leading-[24px]">
                    Learn More <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="border-2 border-navy text-navy font-bold px-8 py-5 rounded-[24px] transition-all hover:bg-slate-50 leading-[24px]">
                    View Portfolio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection />
        <VideoTestimonials />
        <ProblemsSection />
        <EstimatesSection />
        <TechniciansSection />
        <LocationsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

