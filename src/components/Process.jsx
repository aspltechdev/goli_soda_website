// // // import { useCallback, useLayoutEffect, useRef, useState } from "react";
// // // import {
// // //   MessageCircle,
// // //   Search,
// // //   ClipboardList,
// // //   Factory,
// // //   TrendingUp,
// // //   ArrowUpRight,
// // //   Check,
// // // } from "lucide-react";
// // // import gsap from "gsap";
// // // import { ScrollTrigger } from "gsap/ScrollTrigger";
// // // import "./Process.css";

// // // gsap.registerPlugin(ScrollTrigger);

// // // const processSteps = [
// // //   {
// // //     number: "01",
// // //     icon: MessageCircle,
// // //     title: "Connect With Us",
// // //     short: "Discovery conversation",
// // //     eyebrow: "START WITH A CONVERSATION",
// // //     description:
// // //       "Tell us about your business interests, investment expectations, preferred location and vision for entering the Goli Soda industry.",
// // //     points: ["Understand your goals", "Discuss your expectations"],
// // //     image:
// // //       "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90",
// // //     alt: "Business consultation meeting",
// // //     accent: "DISCOVER",
// // //   },
// // //   {
// // //     number: "02",
// // //     icon: Search,
// // //     title: "Choose Your Business Model",
// // //     short: "Find the right opportunity",
// // //     eyebrow: "FIND YOUR DIRECTION",
// // //     description:
// // //       "Explore the right opportunity for your goals, whether it is beverage manufacturing, distribution, a retail outlet, franchise or private-label production.",
// // //     points: ["Compare business models", "Identify your direction"],
// // //     image:
// // //       "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1800&q=90",
// // //     alt: "Beverage bottles and refreshments",
// // //     accent: "CHOOSE",
// // //   },
// // //   {
// // //     number: "03",
// // //     icon: ClipboardList,
// // //     title: "Market & Business Planning",
// // //     short: "Build a practical plan",
// // //     eyebrow: "PLAN WITH CLARITY",
// // //     description:
// // //       "Evaluate your target location, customer segments, sales channels, resource requirements and practical considerations for your chosen model.",
// // //     points: ["Location and market assessment", "Business requirements"],
// // //     image:
// // //       "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=90",
// // //     alt: "Business planning and market analysis",
// // //     accent: "PLAN",
// // //   },
// // //   {
// // //     number: "04",
// // //     icon: Factory,
// // //     title: "Setup & Operational Guidance",
// // //     short: "Prepare for execution",
// // //     eyebrow: "GET READY TO LAUNCH",
// // //     description:
// // //       "Understand the requirements for production equipment, bottling, packaging, branding, outlet planning, raw materials and distribution operations.",
// // //     points: ["Setup and resource planning", "Operational guidance"],
// // //     image:
// // //       "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1800&q=90",
// // //     alt: "Production and bottling facility",
// // //     accent: "BUILD",
// // //   },
// // //   {
// // //     number: "05",
// // //     icon: TrendingUp,
// // //     title: "Launch & Growth Planning",
// // //     short: "Move towards growth",
// // //     eyebrow: "TAKE THE NEXT STEP",
// // //     description:
// // //       "Plan your market entry, retailer connections, promotional activities and next steps for developing your Goli Soda business.",
// // //     points: ["Market development", "Expansion opportunities"],
// // //     image:
// // //       "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=90",
// // //     alt: "Team planning business growth",
// // //     accent: "GROW",
// // //   },
// // // ];

// // // export default function Process() {
// // //   const sectionRef = useRef(null);
// // //   const sceneRef = useRef(null);
// // //   const headingRef = useRef(null);
// // //   const stepRefs = useRef([]);
// // //   const visualRefs = useRef([]);
// // //   const visualInfoRefs = useRef([]);
// // //   const progressFillRef = useRef(null);
// // //   const progressLabelRef = useRef(null);
// // //   const triggerRef = useRef(null);
// // //   const activeRef = useRef(0);
// // //   const [activeStep, setActiveStep] = useState(0);

// // //   const setStep = useCallback((index, animate = true) => {
// // //     const next = Math.max(0, Math.min(processSteps.length - 1, index));
// // //     if (next === activeRef.current && animate) return;

// // //     const previous = activeRef.current;
// // //     activeRef.current = next;
// // //     setActiveStep(next);

// // //     stepRefs.current.forEach((item, i) => {
// // //       if (!item) return;
// // //       item.classList.toggle("is-active", i === next);
// // //       item.classList.toggle("is-complete", i < next);
// // //       item.setAttribute("aria-current", i === next ? "step" : "false");
// // //     });

// // //     visualRefs.current.forEach((visual, i) => {
// // //       if (!visual) return;
// // //       if (i === next) {
// // //         gsap.set(visual, { zIndex: 2 });
// // //         if (animate) {
// // //           gsap.fromTo(
// // //             visual,
// // //             { autoAlpha: 0, scale: 1.055, clipPath: "inset(0 0 0 8%)" },
// // //             {
// // //               autoAlpha: 1,
// // //               scale: 1,
// // //               clipPath: "inset(0 0 0 0%)",
// // //               duration: 0.85,
// // //               ease: "power3.out",
// // //               overwrite: true,
// // //             }
// // //           );
// // //         } else {
// // //           gsap.set(visual, {
// // //             autoAlpha: 1,
// // //             scale: 1,
// // //             clipPath: "inset(0 0 0 0%)",
// // //           });
// // //         }
// // //       } else {
// // //         gsap.set(visual, { zIndex: i < next ? 1 : 0 });
// // //         gsap.to(visual, {
// // //           autoAlpha: 0,
// // //           duration: animate ? 0.35 : 0,
// // //           ease: "power2.out",
// // //           overwrite: true,
// // //         });
// // //       }
// // //     });

// // //     visualInfoRefs.current.forEach((info, i) => {
// // //       if (!info) return;
// // //       if (i === next) {
// // //         if (animate) {
// // //           gsap.fromTo(
// // //             info,
// // //             { y: 24, autoAlpha: 0 },
// // //             { y: 0, autoAlpha: 1, duration: 0.55, delay: 0.12, ease: "power3.out" }
// // //           );
// // //         } else {
// // //           gsap.set(info, { y: 0, autoAlpha: 1 });
// // //         }
// // //       } else {
// // //         gsap.set(info, { y: 14, autoAlpha: 0 });
// // //       }
// // //     });

// // //     if (progressFillRef.current) {
// // //       gsap.to(progressFillRef.current, {
// // //         scaleX: (next + 1) / processSteps.length,
// // //         duration: animate ? 0.55 : 0,
// // //         ease: "power2.out",
// // //         transformOrigin: "left center",
// // //       });
// // //     }
// // //     if (progressLabelRef.current) {
// // //       progressLabelRef.current.textContent = `${String(next + 1).padStart(2, "0")} / 05`;
// // //     }
// // //   }, []);

// // //   useLayoutEffect(() => {
// // //     const section = sectionRef.current;
// // //     const scene = sceneRef.current;
// // //     if (!section || !scene) return;

// // //     const mm = gsap.matchMedia();
// // //     const ctx = gsap.context(() => {
// // //       mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
// // //         setStep(0, false);
// // //         gsap.set(headingRef.current, { y: 26, autoAlpha: 0 });

// // //         gsap.to(headingRef.current, {
// // //           y: 0,
// // //           autoAlpha: 1,
// // //           duration: 0.8,
// // //           ease: "power3.out",
// // //           scrollTrigger: {
// // //             trigger: section,
// // //             start: "top 72%",
// // //             once: true,
// // //           },
// // //         });

// // //         const trigger = ScrollTrigger.create({
// // //           id: "goli-process-journey",
// // //           trigger: section,
// // //           start: "top top",
// // //           end: () => `+=${window.innerHeight * 4.6}`,
// // //           pin: scene,
// // //           pinSpacing: true,
// // //           scrub: 0.5,
// // //           anticipatePin: 1,
// // //           invalidateOnRefresh: true,
// // //           onUpdate: (self) => {
// // //             const index = Math.min(
// // //               processSteps.length - 1,
// // //               Math.floor(self.progress * processSteps.length)
// // //             );
// // //             if (index !== activeRef.current) setStep(index, true);
// // //           },
// // //           onRefresh: (self) => {
// // //             const index = Math.min(
// // //               processSteps.length - 1,
// // //               Math.floor(self.progress * processSteps.length)
// // //             );
// // //             setStep(index, false);
// // //           },
// // //         });
// // //         triggerRef.current = trigger;

// // //         return () => {
// // //           triggerRef.current = null;
// // //           trigger.kill();
// // //         };
// // //       });

// // //       mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
// // //         gsap.set(headingRef.current, { clearProps: "all", autoAlpha: 1 });
// // //         visualRefs.current.forEach((visual, i) => {
// // //           if (visual) gsap.set(visual, { clearProps: "all", autoAlpha: 1 });
// // //         });
// // //         visualInfoRefs.current.forEach((info) => {
// // //           if (info) gsap.set(info, { clearProps: "all", autoAlpha: 1 });
// // //         });
// // //       });
// // //     }, section);

// // //     const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
// // //     const images = Array.from(section.querySelectorAll("img"));
// // //     images.forEach((img) => {
// // //       if (!img.complete) img.addEventListener("load", refresh, { once: true });
// // //     });
// // //     window.addEventListener("load", refresh);
// // //     const observer = new ResizeObserver(refresh);
// // //     observer.observe(scene);
// // //     refresh();

// // //     return () => {
// // //       images.forEach((img) => img.removeEventListener("load", refresh));
// // //       window.removeEventListener("load", refresh);
// // //       observer.disconnect();
// // //       triggerRef.current = null;
// // //       mm.revert();
// // //       ctx.revert();
// // //     };
// // //   }, [setStep]);

// // //   const navigateToStep = (index) => {
// // //     const next = Math.max(0, Math.min(processSteps.length - 1, index));
// // //     const trigger = triggerRef.current;

// // //     if (trigger) {
// // //       const progress = (next + 0.08) / processSteps.length;
// // //       window.scrollTo({
// // //         top: trigger.start + (trigger.end - trigger.start) * progress,
// // //         behavior: "smooth",
// // //       });
// // //     } else {
// // //       setStep(next, true);
// // //     }
// // //   };

// // //   return (
// // //     <section className="process-section" id="process" ref={sectionRef}>
// // //       <div className="process-scene" ref={sceneRef}>
// // //         <div className="process-atmosphere" aria-hidden="true">
// // //           <span className="process-ribbon process-ribbon-top" />
// // //           <span className="process-ribbon process-ribbon-bottom" />
// // //           <span className="process-orb process-orb-one" />
// // //           <span className="process-orb process-orb-two" />
// // //           <span className="process-bottle-silhouette" />
// // //           <span className="process-light-wash" />
// // //         </div>

// // //         <div className="process-layout">
// // //           <div className="process-left-column">
// // //             <header className="process-heading" ref={headingRef}>
// // //               <span className="process-eyebrow">OUR PROCESS</span>
// // //               <h2>A clear path<br />from <span>idea to launch.</span></h2>
// // //               <p>
// // //                 A simple, step-by-step journey to help you start, set up and
// // //                 grow your Goli Soda business with the right guidance.
// // //               </p>
// // //             </header>

// // //             <div className="process-step-navigation" aria-label="Business journey steps">
// // //               {processSteps.map((step, index) => {
// // //                 const Icon = step.icon;
// // //                 return (
// // //                   <button
// // //                     type="button"
// // //                     key={step.number}
// // //                     ref={(el) => { stepRefs.current[index] = el; }}
// // //                     className={`process-step-link ${index === activeStep ? "is-active" : ""}`}
// // //                     onClick={() => navigateToStep(index)}
// // //                     aria-current={index === activeStep ? "step" : undefined}
// // //                   >
// // //                     <span className="process-step-index">{step.number}</span>
// // //                     <span className="process-step-icon"><Icon size={18} strokeWidth={1.8} /></span>
// // //                     <span className="process-step-label">
// // //                       <strong>{step.title}</strong>
// // //                       <small>{step.short}</small>
// // //                     </span>
// // //                     <ArrowUpRight className="process-step-arrow" size={17} />
// // //                   </button>
// // //                 );
// // //               })}
// // //             </div>

// // //             <div className="process-progress-area">
// // //               <span ref={progressLabelRef}>01 / 05</span>
// // //               <div className="process-progress-line">
// // //                 <i ref={progressFillRef} />
// // //               </div>
// // //               <small>YOUR BUSINESS JOURNEY</small>
// // //             </div>
// // //           </div>

// // //           <div className="process-right-column">
// // //             <div className="process-visual-shell">
// // //               <div className="process-visual-stack">
// // //                 {processSteps.map((step, index) => (
// // //                   <div
// // //                     className={`process-visual ${index === activeStep ? "is-active" : ""}`}
// // //                     key={step.number}
// // //                     ref={(el) => { visualRefs.current[index] = el; }}
// // //                     aria-hidden={index !== activeStep}
// // //                   >
// // //                     <img src={step.image} alt={step.alt} loading={index === 0 ? "eager" : "lazy"} />
// // //                     <div className="process-visual-shade" />
// // //                     <span className="process-visual-index">{step.number}</span>
// // //                     <span className="process-visual-vertical">{step.accent}</span>

// // //                     <div
// // //                       className="process-visual-information"
// // //                       ref={(el) => { visualInfoRefs.current[index] = el; }}
// // //                     >
// // //                       <span>{step.eyebrow}</span>
// // //                       <h3>{step.title}</h3>
// // //                       <p>{step.description}</p>
// // //                       <ul>
// // //                         {step.points.map((point) => (
// // //                           <li key={point}><Check size={16} />{point}</li>
// // //                         ))}
// // //                       </ul>
// // //                       <a href="#contact">Talk to our team <ArrowUpRight size={18} /></a>
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //               <div className="process-visual-caption">
// // //                 <span>GOLI SODA BUSINESS CONSULTANCY</span>
// // //                 <span>EST. YOUR NEXT CHAPTER <b>↗</b></span>
// // //               </div>
// // //             </div>

// // //             <div className="process-side-note">
// // //               <span className="process-side-note-mark">“</span>
// // //               <p>From your first conversation to your next stage of growth.</p>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         <div className="process-bottom-edge">
// // //           <span>01 — 05</span>
// // //           <span>DISCOVER <i /> PLAN <i /> BUILD <i /> GROW</span>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // import { useLayoutEffect, useRef } from "react";
// // import {
// //   MessageCircle,
// //   Target,
// //   ClipboardList,
// //   Factory,
// //   TrendingUp,
// //   CheckCircle2,
// //   ArrowUpRight,
// // } from "lucide-react";
// // import gsap from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";
// // import "./Process.css";

// // gsap.registerPlugin(ScrollTrigger);

// // const steps = [
// //   {
// //     number: "01",
// //     title: "Connect With Us",
// //     eyebrow: "START A CONVERSATION",
// //     description: "Tell us about your business interests, investment expectations and your vision.",
// //     points: ["Understand your goals", "Discuss your expectations"],
// //     image: "/images/process-consultation.jpg",
// //     alt: "Goli Soda business consultation",
// //     icon: MessageCircle,
// //   },
// //   {
// //     number: "02",
// //     title: "Choose Your Business Model",
// //     eyebrow: "FIND YOUR OPPORTUNITY",
// //     description: "Explore the right opportunity for you – manufacturing, distribution, outlet, franchise or private-label.",
// //     points: ["Compare business models", "Identify your direction"],
// //     image: "/images/process-business-model.jpg",
// //     alt: "Goli Soda beverage bottles",
// //     icon: Target,
// //   },
// //   {
// //     number: "03",
// //     title: "Market & Business Planning",
// //     eyebrow: "PLAN WITH CLARITY",
// //     description: "Evaluate your target location, customer segments, sales channels and resource requirements.",
// //     points: ["Location & market assessment", "Business requirements"],
// //     image: "/images/process-planning.jpg",
// //     alt: "Business planning and market analysis",
// //     icon: ClipboardList,
// //   },
// //   {
// //     number: "04",
// //     title: "Setup & Operational Guidance",
// //     eyebrow: "PREPARE FOR EXECUTION",
// //     description: "Understand the requirements for equipment, bottling, packaging, branding and distribution.",
// //     points: ["Setup & resource planning", "Operational guidance"],
// //     image: "/images/process-manufacturing.jpg",
// //     alt: "Beverage manufacturing facility",
// //     icon: Factory,
// //   },
// //   {
// //     number: "05",
// //     title: "Launch & Growth Planning",
// //     eyebrow: "MOVE TOWARDS GROWTH",
// //     description: "Plan your market entry, retailer connections, promotions and next steps for growth.",
// //     points: ["Market development", "Expansion opportunities"],
// //     image: "/images/process-growth.jpg",
// //     alt: "Retail business and growth planning",
// //     icon: TrendingUp,
// //   },
// // ];

// // export default function Process() {
// //   const sectionRef = useRef(null);
// //   const headingRef = useRef(null);
// //   const cardsRef = useRef([]);
// //   const markersRef = useRef([]);
// //   const pathRef = useRef(null);
// //   const ctaRef = useRef(null);

// //   useLayoutEffect(() => {
// //     const section = sectionRef.current;
// //     if (!section) return;

// //     const ctx = gsap.context(() => {
// //       const mm = gsap.matchMedia();

// //       mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
// //         const cards = cardsRef.current.filter(Boolean);
// //         const markers = markersRef.current.filter(Boolean);
// //         const path = pathRef.current;
// //         const length = path?.getTotalLength?.() || 1400;

// //         gsap.set(headingRef.current, { autoAlpha: 0, y: 28 });
// //         gsap.set(cards, { autoAlpha: 0, y: 55, rotate: (i) => (i === 0 ? -1.2 : 0.8) });
// //         gsap.set(markers, { autoAlpha: 0, scale: 0.5, transformOrigin: "50% 50%" });
// //         gsap.set(ctaRef.current, { autoAlpha: 0, y: 22 });
// //         if (path) gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

// //         const timeline = gsap.timeline({
// //           scrollTrigger: {
// //             trigger: section,
// //             start: "top top",
// //             end: () => `+=${window.innerHeight * 2.4}`,
// //             pin: true,
// //             pinSpacing: true,
// //             scrub: 0.65,
// //             anticipatePin: 1,
// //             invalidateOnRefresh: true,
// //           },
// //         });

// //         timeline.to(headingRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0);
// //         if (path) timeline.to(path, { strokeDashoffset: 0, duration: 2.1, ease: "none" }, 0.25);

// //         cards.forEach((card, i) => {
// //           const at = 0.25 + i * 0.24;
// //           timeline.to(card, {
// //             autoAlpha: 1,
// //             y: 0,
// //             rotate: 0,
// //             duration: 0.45,
// //             ease: "power3.out",
// //           }, at);
// //           if (markers[i]) {
// //             timeline.to(markers[i], {
// //               autoAlpha: 1,
// //               scale: 1,
// //               duration: 0.24,
// //               ease: "back.out(1.7)",
// //             }, at + 0.12);
// //           }
// //         });
// //         timeline.to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.75);

// //         return () => timeline.scrollTrigger?.kill();
// //       });

// //       mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
// //         gsap.set([headingRef.current, ...cardsRef.current, ...markersRef.current, ctaRef.current].filter(Boolean), {
// //           clearProps: "all",
// //           autoAlpha: 1,
// //           y: 0,
// //           rotate: 0,
// //           scale: 1,
// //         });
// //         if (pathRef.current) gsap.set(pathRef.current, { clearProps: "all" });
// //       });

// //       return () => mm.revert();
// //     }, section);

// //     const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
// //     const images = Array.from(section.querySelectorAll("img"));
// //     images.forEach((img) => {
// //       if (!img.complete) img.addEventListener("load", refresh, { once: true });
// //     });
// //     window.addEventListener("load", refresh);
// //     refresh();

// //     return () => {
// //       images.forEach((img) => img.removeEventListener("load", refresh));
// //       window.removeEventListener("load", refresh);
// //       ctx.revert();
// //     };
// //   }, []);

// //   return (
// //     <section className="process-section" id="process" ref={sectionRef}>
// //       <div className="process-stage">
// //         <div className="process-decor" aria-hidden="true">
// //           <span className="process-red-fold process-red-fold-top" />
// //           <span className="process-red-fold process-red-fold-bottom" />
// //           <span className="process-bubble process-bubble-1" />
// //           <span className="process-bubble process-bubble-2" />
// //           <span className="process-bubble process-bubble-3" />
// //           <span className="process-bottle" />
// //           <span className="process-factory" />
// //         </div>

// //         <header className="process-heading" ref={headingRef}>
// //           <div className="process-eyebrow">OUR PROCESS <span /></div>
// //           <h2>How It <em>Works?</em></h2>
// //           <p>A simple, step-by-step journey to help you start, setup and grow<br className="process-desktop-break" /> your Goli Soda business with the right guidance and support.</p>
// //         </header>

// //         <div className="process-canvas">
// //           <svg className="process-route" viewBox="0 0 1500 590" preserveAspectRatio="none" aria-hidden="true">
// //             <defs>
// //               <linearGradient id="processRouteGradient" x1="0" y1="0" x2="1" y2="0">
// //                 <stop offset="0%" stopColor="#a90a15" />
// //                 <stop offset="55%" stopColor="#ed1c24" />
// //                 <stop offset="100%" stopColor="#a90a15" />
// //               </linearGradient>
// //               <filter id="processRouteGlow" x="-20%" y="-80%" width="140%" height="260%">
// //                 <feGaussianBlur stdDeviation="4" result="blur" />
// //                 <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
// //               </filter>
// //             </defs>
// //             <path className="process-route-shadow" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
// //             <path ref={pathRef} className="process-route-line" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
// //             <path className="process-route-arrow" d="M 1435 158 L 1470 188 L 1430 197" />
// //           </svg>

// //           {steps.map((step, index) => {
// //             const Icon = step.icon;
// //             return (
// //               <article
// //                 className={`process-card process-card-${index + 1}`}
// //                 key={step.number}
// //                 ref={(el) => { cardsRef.current[index] = el; }}
// //               >
// //                 <div className="process-card-image">
// //                   <img src={step.image} alt={step.alt} loading={index === 0 ? "eager" : "lazy"} />
// //                   <span className="process-image-number">{step.number}</span>
// //                 </div>
// //                 <div className="process-card-content">
// //                   <span className="process-card-icon"><Icon size={22} strokeWidth={2} /></span>
// //                   <span className="process-card-eyebrow">{step.eyebrow}</span>
// //                   <h3>{step.title}</h3>
// //                   <p>{step.description}</p>
// //                   <ul>
// //                     {step.points.map((point) => (
// //                       <li key={point}><CheckCircle2 size={17} />{point}</li>
// //                     ))}
// //                   </ul>
// //                 </div>
// //                 <span className="process-number-marker" ref={(el) => { markersRef.current[index] = el; }}>
// //                   {step.number}
// //                 </span>
// //               </article>
// //             );
// //           })}
// //         </div>

// //         <a className="process-cta" href="#contact" ref={ctaRef}>
// //           Start Your Goli Soda Journey <ArrowUpRight size={22} />
// //         </a>
// //       </div>
// //     </section>
// //   );
// // }

// import { useLayoutEffect, useRef } from "react";
// import {
//   MessageCircle,
//   Target,
//   ClipboardList,
//   Factory,
//   TrendingUp,
//   CheckCircle2,
//   ArrowUpRight,
// } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./Process.css";

// gsap.registerPlugin(ScrollTrigger);

// const steps = [
//   {
//     number: "01",
//     title: "Connect With Us",
//     eyebrow: "START A CONVERSATION",
//     description: "Tell us about your business interests, investment expectations and your vision.",
//     points: ["Understand your goals", "Discuss your expectations"],
//     image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
//     alt: "Goli Soda business consultation",
//     icon: MessageCircle,
//   },
//   {
//     number: "02",
//     title: "Choose Your Business Model",
//     eyebrow: "FIND YOUR OPPORTUNITY",
//     description: "Explore the right opportunity for you – manufacturing, distribution, outlet, franchise or private-label.",
//     points: ["Compare business models", "Identify your direction"],
//     image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=85",
//     alt: "Goli Soda beverage bottles",
//     icon: Target,
//   },
//   {
//     number: "03",
//     title: "Market & Business Planning",
//     eyebrow: "PLAN WITH CLARITY",
//     description: "Evaluate your target location, customer segments, sales channels and resource requirements.",
//     points: ["Location & market assessment", "Business requirements"],
//     image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
//     alt: "Business planning and market analysis",
//     icon: ClipboardList,
//   },
//   {
//     number: "04",
//     title: "Setup & Operational Guidance",
//     eyebrow: "PREPARE FOR EXECUTION",
//     description: "Understand the requirements for equipment, bottling, packaging, branding and distribution.",
//     points: ["Setup & resource planning", "Operational guidance"],
//     image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85",
//     alt: "Beverage manufacturing facility",
//     icon: Factory,
//   },
//   {
//     number: "05",
//     title: "Launch & Growth Planning",
//     eyebrow: "MOVE TOWARDS GROWTH",
//     description: "Plan your market entry, retailer connections, promotions and next steps for growth.",
//     points: ["Market development", "Expansion opportunities"],
//     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
//     alt: "Retail business and growth planning",
//     icon: TrendingUp,
//   },
// ];

// export default function Process() {
//   const sectionRef = useRef(null);
//   const headingRef = useRef(null);
//   const cardsRef = useRef([]);
//   const markersRef = useRef([]);
//   const pathRef = useRef(null);
//   const ctaRef = useRef(null);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const ctx = gsap.context(() => {
//       const mm = gsap.matchMedia();

//       mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
//         const cards = cardsRef.current.filter(Boolean);
//         const markers = markersRef.current.filter(Boolean);
//         const path = pathRef.current;
//         const length = path?.getTotalLength?.() || 1400;

//         gsap.set(headingRef.current, { autoAlpha: 0, y: 28 });
//         gsap.set(cards, { autoAlpha: 0, y: 55, rotate: (i) => (i === 0 ? -1.2 : 0.8) });
//         gsap.set(markers, { autoAlpha: 0, scale: 0.5, transformOrigin: "50% 50%" });
//         gsap.set(ctaRef.current, { autoAlpha: 0, y: 22 });
//         if (path) gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

//         const timeline = gsap.timeline({
//           scrollTrigger: {
//             trigger: section,
//             start: "top top",
//             end: () => `+=${window.innerHeight * 2.4}`,
//             pin: true,
//             pinSpacing: true,
//             scrub: 0.65,
//             anticipatePin: 1,
//             invalidateOnRefresh: true,
//           },
//         });

//         timeline.to(headingRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0);
//         if (path) timeline.to(path, { strokeDashoffset: 0, duration: 2.1, ease: "none" }, 0.25);

//         cards.forEach((card, i) => {
//           const at = 0.25 + i * 0.24;
//           timeline.to(card, {
//             autoAlpha: 1,
//             y: 0,
//             rotate: 0,
//             duration: 0.45,
//             ease: "power3.out",
//           }, at);
//           if (markers[i]) {
//             timeline.to(markers[i], {
//               autoAlpha: 1,
//               scale: 1,
//               duration: 0.24,
//               ease: "back.out(1.7)",
//             }, at + 0.12);
//           }
//         });
//         timeline.to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.75);

//         return () => timeline.scrollTrigger?.kill();
//       });

//       mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
//         gsap.set([headingRef.current, ...cardsRef.current, ...markersRef.current, ctaRef.current].filter(Boolean), {
//           clearProps: "all",
//           autoAlpha: 1,
//           y: 0,
//           rotate: 0,
//           scale: 1,
//         });
//         if (pathRef.current) gsap.set(pathRef.current, { clearProps: "all" });
//       });

//       return () => mm.revert();
//     }, section);

//     const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
//     const images = Array.from(section.querySelectorAll("img"));
//     images.forEach((img) => {
//       if (!img.complete) img.addEventListener("load", refresh, { once: true });
//     });
//     window.addEventListener("load", refresh);
//     refresh();

//     return () => {
//       images.forEach((img) => img.removeEventListener("load", refresh));
//       window.removeEventListener("load", refresh);
//       ctx.revert();
//     };
//   }, []);

//   return (
//     <section className="process-section" id="process" ref={sectionRef}>
//       <div className="process-stage">
//         <div className="process-decor" aria-hidden="true">
//           <span className="process-red-fold process-red-fold-top" />
//           <span className="process-red-fold process-red-fold-bottom" />
//           <span className="process-bubble process-bubble-1" />
//           <span className="process-bubble process-bubble-2" />
//           <span className="process-bubble process-bubble-3" />
//           <span className="process-bottle" />
//           <span className="process-factory" />
//         </div>

//         <header className="process-heading" ref={headingRef}>
//           <div className="process-eyebrow">OUR PROCESS <span /></div>
//           <h2>How It <em>Works?</em></h2>
//           <p>A simple, step-by-step journey to help you start, setup and grow<br className="process-desktop-break" /> your Goli Soda business with the right guidance and support.</p>
//         </header>

//         <div className="process-canvas">
//           <svg className="process-route" viewBox="0 0 1500 590" preserveAspectRatio="none" aria-hidden="true">
//             <defs>
//               <linearGradient id="processRouteGradient" x1="0" y1="0" x2="1" y2="0">
//                 <stop offset="0%" stopColor="#a90a15" />
//                 <stop offset="55%" stopColor="#ed1c24" />
//                 <stop offset="100%" stopColor="#a90a15" />
//               </linearGradient>
//               <filter id="processRouteGlow" x="-20%" y="-80%" width="140%" height="260%">
//                 <feGaussianBlur stdDeviation="4" result="blur" />
//                 <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
//               </filter>
//             </defs>
//             <path className="process-route-shadow" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
//             <path ref={pathRef} className="process-route-line" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
//             <path className="process-route-arrow" d="M 1435 158 L 1470 188 L 1430 197" />
//           </svg>

//           {steps.map((step, index) => {
//             const Icon = step.icon;
//             return (
//               <article
//                 className={`process-card process-card-${index + 1}`}
//                 key={step.number}
//                 ref={(el) => { cardsRef.current[index] = el; }}
//               >
//                 <div className="process-card-image">
//                   <img src={step.image} alt={step.alt} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
//                   <span className="process-image-number">{step.number}</span>
//                 </div>
//                 <div className="process-card-content">
//                   <span className="process-card-icon"><Icon size={22} strokeWidth={2} /></span>
//                   <span className="process-card-eyebrow">{step.eyebrow}</span>
//                   <h3>{step.title}</h3>
//                   <p>{step.description}</p>
//                   <ul>
//                     {step.points.map((point) => (
//                       <li key={point}><CheckCircle2 size={17} />{point}</li>
//                     ))}
//                   </ul>
//                 </div>
//                 <span className="process-number-marker" ref={(el) => { markersRef.current[index] = el; }}>
//                   {step.number}
//                 </span>
//               </article>
//             );
//           })}
//         </div>

//         <a className="process-cta" href="#contact" ref={ctaRef}>
//           Start Your Goli Soda Journey <ArrowUpRight size={22} />
//         </a>
//       </div>
//     </section>
//   );
// }

import { useLayoutEffect, useRef } from "react";
import {
  MessageCircle,
  Target,
  ClipboardList,
  Factory,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Process.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Connect With Us",
    eyebrow: "START A CONVERSATION",
    description: "Tell us about your business interests, investment expectations and your vision.",
    points: ["Understand your goals", "Discuss your expectations"],
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
    alt: "Goli Soda business consultation",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Choose Your Business Model",
    eyebrow: "FIND YOUR OPPORTUNITY",
    description: "Explore the right opportunity for you – manufacturing, distribution, outlet, franchise or private-label.",
    points: ["Compare business models", "Identify your direction"],
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=85",
    alt: "Goli Soda beverage bottles",
    icon: Target,
  },
  {
    number: "03",
    title: "Market & Business Planning",
    eyebrow: "PLAN WITH CLARITY",
    description: "Evaluate your target location, customer segments, sales channels and resource requirements.",
    points: ["Location & market assessment", "Business requirements"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    alt: "Business planning and market analysis",
    icon: ClipboardList,
  },
  {
    number: "04",
    title: "Setup & Operational Guidance",
    eyebrow: "PREPARE FOR EXECUTION",
    description: "Understand the requirements for equipment, bottling, packaging, branding and distribution.",
    points: ["Setup & resource planning", "Operational guidance"],
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85",
    alt: "Beverage manufacturing facility",
    icon: Factory,
  },
  {
    number: "05",
    title: "Launch & Growth Planning",
    eyebrow: "MOVE TOWARDS GROWTH",
    description: "Plan your market entry, retailer connections, promotions and next steps for growth.",
    points: ["Market development", "Expansion opportunities"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
    alt: "Retail business and growth planning",
    icon: TrendingUp,
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const markersRef = useRef([]);
  const pathRef = useRef(null);
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = cardsRef.current.filter(Boolean);
        const markers = markersRef.current.filter(Boolean);
        const path = pathRef.current;
        const length = path?.getTotalLength?.() || 1400;

        gsap.set(headingRef.current, { autoAlpha: 0, y: 28 });
        gsap.set(cards, { autoAlpha: 0, y: 55, rotate: (i) => (i === 0 ? -1.2 : 0.8) });
        gsap.set(markers, { autoAlpha: 0, scale: 0.5, transformOrigin: "50% 50%" });
        gsap.set(ctaRef.current, { autoAlpha: 0, y: 22 });
        if (path) gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(headingRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0);
        if (path) timeline.to(path, { strokeDashoffset: 0, duration: 2.1, ease: "none" }, 0.25);

        cards.forEach((card, i) => {
          const at = 0.25 + i * 0.24;
          timeline.to(card, {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.45,
            ease: "power3.out",
          }, at);
          if (markers[i]) {
            timeline.to(markers[i], {
              autoAlpha: 1,
              scale: 1,
              duration: 0.24,
              ease: "back.out(1.7)",
            }, at + 0.12);
          }
        });
        timeline.to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.75);

        return () => timeline.scrollTrigger?.kill();
      });

      mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
        gsap.set([headingRef.current, ...cardsRef.current, ...markersRef.current, ctaRef.current].filter(Boolean), {
          clearProps: "all",
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          scale: 1,
        });
        if (pathRef.current) gsap.set(pathRef.current, { clearProps: "all" });
      });

      return () => mm.revert();
    }, section);

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    const images = Array.from(section.querySelectorAll("img"));
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", refresh, { once: true });
    });
    window.addEventListener("load", refresh);
    refresh();

    return () => {
      images.forEach((img) => img.removeEventListener("load", refresh));
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section className="process-section" id="process" ref={sectionRef}>
      <div className="process-stage">
        {/* <div className="process-decor" aria-hidden="true">
          <span className="process-red-fold process-red-fold-top" />
          <span className="process-red-fold process-red-fold-bottom" />
          <span className="process-bubble process-bubble-1" />
          <span className="process-bubble process-bubble-2" />
          <span className="process-bubble process-bubble-3" />
          <span className="process-bottle" />
          <span className="process-factory" />
        </div> */}

        <header className="process-heading" ref={headingRef}>
          <div className="process-eyebrow">OUR PROCESS <span /></div>
          <h2>How It <em>Works?</em></h2>
          <p>A simple, step-by-step journey to help you start, setup and grow<br className="process-desktop-break" /> your Goli Soda business with the right guidance and support.</p>
        </header>

        <div className="process-canvas">
          <svg className="process-route" viewBox="0 0 1500 590" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="processRouteGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a90a15" />
                <stop offset="55%" stopColor="#ed1c24" />
                <stop offset="100%" stopColor="#a90a15" />
              </linearGradient>
              <filter id="processRouteGlow" x="-20%" y="-80%" width="140%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path className="process-route-shadow" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
            <path ref={pathRef} className="process-route-line" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
            <path className="process-route-arrow" d="M 1435 158 L 1470 188 L 1430 197" />
          </svg>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                className={`process-card process-card-${index + 1}`}
                key={step.number}
                ref={(el) => { cardsRef.current[index] = el; }}
              >
                <div className="process-card-image">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(event) => { event.currentTarget.style.display = "none"; }}
                  />
                  <span className="process-image-number">{step.number}</span>
                </div>
                <div className="process-card-content">
                  <span className="process-card-icon"><Icon size={22} strokeWidth={2} /></span>
                  <span className="process-card-eyebrow">{step.eyebrow}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <ul>
                    {step.points.map((point) => (
                      <li key={point}><CheckCircle2 size={17} />{point}</li>
                    ))}
                  </ul>
                </div>
                <span className="process-number-marker" ref={(el) => { markersRef.current[index] = el; }}>
                  {step.number}
                </span>
              </article>
            );
          })}
        </div>

        <a className="process-cta" href="#contact" ref={ctaRef}>
          Start Your Goli Soda Journey <ArrowUpRight size={22} />
        </a>
      </div>
    </section>
  );
}
