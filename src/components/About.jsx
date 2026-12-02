


// import { useLayoutEffect, useRef } from "react";
// import {
//   ArrowRight,
//   ArrowDown,
//   Factory,
//   TrendingUp,
//   Handshake,
//   Award,
// } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import "./About.css";
// import aboutImage from "../assets/a121.png";
// import aboutBg from "../assets/a1234.png";

// gsap.registerPlugin(ScrollTrigger);

// const pillars = [
//   {
//     icon: Award,
//     number: "01",
//     title: "A Heritage Product",
//     description: "A familiar taste with a legacy rooted in everyday memories.",
//   },
//   {
//     icon: TrendingUp,
//     number: "02",
//     title: "Business Potential",
//     description: "Explore opportunities across an evolving beverage market.",
//   },
//   {
//     icon: Factory,
//     number: "03",
//     title: "Multiple Business Models",
//     description: "Manufacturing, distribution, retail and private label.",
//   },
//   {
//     icon: Handshake,
//     number: "04",
//     title: "Practical Guidance",
//     description: "Support to plan, establish and grow your business.",
//   },
// ];

// export default function About() {
//   const sectionRef = useRef(null);
//   const sceneRef = useRef(null);
//   const openingRef = useRef(null);
//   const headingRef = useRef(null);
//   const introRef = useRef(null);
//   const visualRef = useRef(null);
//   const imageRef = useRef(null);
//   const storyRef = useRef(null);
//   const pillarsRef = useRef(null);
//   const finalRef = useRef(null);
//   const progressRef = useRef(null);
//   const progressLabelRef = useRef(null);


// useLayoutEffect(() => {
//   const section = sectionRef.current;
//   const scene = sceneRef.current;

//   if (!section || !scene) return;

//   const mm = gsap.matchMedia();

//   const heading = headingRef.current;
//   const intro = introRef.current;
//   const opening = openingRef.current;
//   const visual = visualRef.current;
//   const image = imageRef.current;
//   const story = storyRef.current;
//   const finalMessage = finalRef.current;
//   const progress = progressRef.current;
//   const progressLabel = progressLabelRef.current;
//   const cards = gsap.utils.toArray(".about-pillar", section);

//   if (
//     !heading ||
//     !intro ||
//     !opening ||
//     !visual ||
//     !image ||
//     !story ||
//     !finalMessage ||
//     !progress
//   ) {
//     return;
//   }

//   // ==========================================
//   // DESKTOP CINEMATIC TIMELINE
//   // ==========================================

//   mm.add("(min-width: 901px)", () => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (reduceMotion) {
//       gsap.set(
//         [opening, visual, story, finalMessage, ...cards],
//         {
//           clearProps: "all",
//           autoAlpha: 1,
//           x: 0,
//           y: 0,
//           scale: 1,
//         }
//       );

//       gsap.set(progress, { scaleY: 0 });
//       return;
//     }

//     // Initial states
//     gsap.set(opening, { autoAlpha: 1 });
//     gsap.set(heading, { y: 0, scale: 1 });
//     gsap.set(intro, { y: 0 });

//     gsap.set(visual, {
//       autoAlpha: 1,
//       scale: 1,
//     });

//     gsap.set(image, {
//       scale: 1,
//       yPercent: 0,
//       transformOrigin: "center center",
//     });

//     gsap.set(story, {
//       autoAlpha: 0,
//       y: 55,
//       scale: 0.98,
//     });

//     gsap.set(cards, {
//       autoAlpha: 0,
//       y: 24,
//     });

//     gsap.set(finalMessage, {
//       autoAlpha: 0,
//       y: 45,
//       scale: 0.98,
//     });

//     gsap.set(progress, {
//       scaleY: 0,
//       transformOrigin: "top center",
//     });

//     // One master timeline controls the entire scene.
//     const tl = gsap.timeline({
//       defaults: {
//         ease: "none",
//       },

//       scrollTrigger: {
//         trigger: section,
//         start: "top top",

//         // Allow enough scroll distance for every chapter.
//         end: () => `+=${Math.round(window.innerHeight * 3.4)}`,

//         scrub: 0.8,
//         pin: scene,
//         pinSpacing: true,
//         anticipatePin: 1,
//         invalidateOnRefresh: true,
//       },
//     });

//     tl.addLabel("opening", 0);

//     // CHAPTER 01 — Opening
//     tl.to(
//       heading,
//       {
//         y: -75,
//         autoAlpha: 0,
//         scale: 0.96,
//         duration: 0.75,
//       },
//       "opening"
//     );

//     tl.to(
//       intro,
//       {
//         y: -45,
//         autoAlpha: 0,
//         duration: 0.65,
//       },
//       "opening+=0.05"
//     );

//     tl.to(
//       image,
//       {
//         scale: 1.12,
//         yPercent: -2,
//         duration: 1.15,
//       },
//       "opening"
//     );

//     // CHAPTER 02 — Transition
//     tl.to(
//       visual,
//       {
//         autoAlpha: 0,
//         scale: 1.035,
//         duration: 0.55,
//       },
//       "opening+=0.82"
//     );

//     // CHAPTER 03 — Story
//     tl.to(
//       story,
//       {
//         autoAlpha: 1,
//         y: 0,
//         scale: 1,
//         duration: 0.7,
//         ease: "power2.out",
//       },
//       "opening+=0.92"
//     );

//     if (cards.length) {
//       tl.to(
//         cards,
//         {
//           autoAlpha: 1,
//           y: 0,
//           stagger: 0.12,
//           duration: 0.48,
//           ease: "power2.out",
//         },
//         "opening+=1.22"
//       );
//     }

//     // CHAPTER 04 — Exit story completely
//     tl.to(
//       story,
//       {
//         autoAlpha: 0,
//         y: -35,
//         scale: 0.985,
//         duration: 0.55,
//       },
//       "opening+=2.05"
//     );

//     // CHAPTER 05 — Final message
//     // Starts after the story has completely exited.
//     tl.to(
//       finalMessage,
//       {
//         autoAlpha: 1,
//         y: 0,
//         scale: 1,
//         duration: 0.72,
//         ease: "power2.out",
//       },
//       "opening+=2.62"
//     );

//     // Progress animation is added LAST.
//     // Its duration is calculated from the completed timeline.
//     const totalDuration = tl.duration();

//     tl.to(
//       progress,
//       {
//         scaleY: 1,
//         duration: totalDuration,
//         ease: "none",
//       },
//       0
//     );

//     if (progressLabel) {
//       tl.fromTo(
//         progressLabel,
//         { autoAlpha: 0.45 },
//         {
//           autoAlpha: 1,
//           duration: 0.3,
//         },
//         0.2
//       );
//     }

//     return () => {
//       tl.scrollTrigger?.kill();
//       tl.kill();
//     };
//   });

//   // ==========================================
//   // TABLET / MOBILE — NORMAL SCROLL
//   // ==========================================

//   mm.add("(max-width: 900px)", () => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (reduceMotion) {
//       gsap.set(
//         [opening, visual, story, finalMessage, ...cards],
//         {
//           clearProps: "all",
//           autoAlpha: 1,
//           y: 0,
//         }
//       );

//       return;
//     }

//     gsap.set(
//       [story, finalMessage],
//       {
//         autoAlpha: 0,
//         y: 28,
//       }
//     );

//     gsap.set(cards, {
//       autoAlpha: 0,
//       y: 22,
//     });

//     // Story reveal
//     gsap.to(story, {
//       autoAlpha: 1,
//       y: 0,
//       duration: 0.75,
//       ease: "power3.out",

//       scrollTrigger: {
//         trigger: story,
//         start: "top 86%",
//         once: true,
//       },
//     });

//     // Pillar cards reveal
//     if (cards.length) {
//       gsap.to(cards, {
//         autoAlpha: 1,
//         y: 0,
//         stagger: 0.1,
//         duration: 0.6,
//         ease: "power3.out",

//         scrollTrigger: {
//           trigger: pillarsRef.current,
//           start: "top 88%",
//           once: true,
//         },
//       });
//     }

//     // Final message reveal
//     gsap.to(finalMessage, {
//       autoAlpha: 1,
//       y: 0,
//       duration: 0.7,
//       ease: "power3.out",

//       scrollTrigger: {
//         trigger: finalMessage,
//         start: "top 88%",
//         once: true,
//       },
//     });
//   });

//   // ==========================================
//   // SAFE SCROLLTRIGGER REFRESH
//   // ==========================================

//   let frameOne;
//   let frameTwo;

//   const refreshAfterLayout = () => {
//     cancelAnimationFrame(frameOne);
//     cancelAnimationFrame(frameTwo);

//     frameOne = requestAnimationFrame(() => {
//       frameTwo = requestAnimationFrame(() => {
//         ScrollTrigger.refresh(true);
//       });
//     });
//   };

//   // Wait for all images, not just the main image.
//   const images = Array.from(
//     section.querySelectorAll("img")
//   );

//   images.forEach((img) => {
//     if (!img.complete) {
//       img.addEventListener("load", refreshAfterLayout, {
//         once: true,
//       });

//       img.addEventListener("error", refreshAfterLayout, {
//         once: true,
//       });
//     }
//   });

//   // Wait for fonts and image decoding.
//   const waitForImages = Promise.all(
//     images.map((img) =>
//       img.decode
//         ? img.decode().catch(() => {})
//         : Promise.resolve()
//     )
//   );

//   const waitForFonts = document.fonts?.ready
//     ? document.fonts.ready
//     : Promise.resolve();

//   Promise.all([waitForImages, waitForFonts]).then(() => {
//     refreshAfterLayout();
//   });

//   // Browser load fallback.
//   window.addEventListener("load", refreshAfterLayout, {
//     once: true,
//   });

//   // Initial layout refresh.
//   refreshAfterLayout();

//   // ==========================================
//   // CLEANUP
//   // ==========================================

//   return () => {
//     cancelAnimationFrame(frameOne);
//     cancelAnimationFrame(frameTwo);

//     images.forEach((img) => {
//       img.removeEventListener("load", refreshAfterLayout);
//       img.removeEventListener("error", refreshAfterLayout);
//     });

//     window.removeEventListener("load", refreshAfterLayout);

//     mm.revert();
//   };
// }, []);


//   return (
//     <section
//       ref={sectionRef}
//       className="about-story-section"
//       id="about"
//       style={{ "--about-bg-image": `url("${aboutBg}")` }}
//     >
//       <div ref={sceneRef} className="about-scene">
//         <div className="about-background" aria-hidden="true" />
//         <div className="about-background-shade" aria-hidden="true" />
//         <div className="about-grain" aria-hidden="true" />

//         <div className="about-progress" aria-hidden="true">
//           <span className="about-progress-track" />
//           <span ref={progressRef} className="about-progress-fill" />
//           <span ref={progressLabelRef} className="about-progress-label">
//             OUR STORY
//           </span>
//         </div>

//         {/* Opening chapter */}
//         <div ref={openingRef} className="about-opening">
//           <div ref={headingRef} className="about-heading">
//             <span className="about-eyebrow">
//               <span />
//               ABOUT GOLI SODA BUSINESS
//             </span>

//             <h2>
//               A Timeless Drink.
//               <br />
//               A <span>Modern</span>
//               <br />
//               Business Opportunity.
//             </h2>

//             <div className="about-heading-rule" />
//           </div>

//           <div ref={introRef} className="about-intro">
//             <span className="about-intro-line" />
//             <p>
//               Goli Soda is more than just a beverage. It is part of our
//               culture, nostalgia and shared memories. Today, it also opens
//               up opportunities across manufacturing, distribution, retail
//               and franchising.
//             </p>

//             <div className="about-intro-stats">
//               <div>
//                 <strong>01</strong>
//                 <span>Heritage Product</span>
//               </div>
//               <div>
//                 <strong>04+</strong>
//                 <span>Business Avenues</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Product visual chapter */}
//         <div ref={visualRef} className="about-visual-stage">
//           <div className="about-image-frame">
//             <div ref={imageRef} className="about-main-image">
//               <img
//                 src={aboutImage}
//                 alt="Goli Soda heritage and modern beverage experience"
//                 loading="eager"
//               />
//             </div>

//             <div className="about-image-overlay" aria-hidden="true" />

//             <div className="about-image-caption">
//               <span>THEN &amp; NOW</span>
//               <strong>
//                 A Legacy That
//                 <br />
//                 Moves Forward.
//               </strong>
//             </div>

//             <div className="about-image-number">01 / 04</div>
//           </div>
//         </div>

//         {/* Story chapter */}
//         <div ref={storyRef} className="about-story-content">
//           <div className="about-story-copy">
//             <span className="about-eyebrow about-dark-eyebrow">
//               <span />
//               OUR STORY
//             </span>

//             <h3>
//               From Local
//               <br />
//               Favourite to
//               <br />
//               <span>Business Opportunity.</span>
//             </h3>

//             <p>
//               Built around a familiar product and an entrepreneurial
//               vision, Goli Soda Business Consultancy helps aspiring
//               business owners explore the right business model and plan
//               their next step.
//             </p>

//             <a href="#models" className="about-story-link">
//               Explore Business Opportunities
//               <ArrowRight size={18} />
//             </a>
//           </div>

//           <div ref={pillarsRef} className="about-pillars">
//             {pillars.map(({ icon: Icon, number, title, description }) => (
//               <article className="about-pillar" key={number}>
//                 <div className="about-pillar-top">
//                   <span className="about-pillar-icon">
//                     <Icon size={23} strokeWidth={1.8} />
//                   </span>
//                   <span className="about-pillar-number">{number}</span>
//                 </div>
//                 <h4>{title}</h4>
//                 <p>{description}</p>
//               </article>
//             ))}
//           </div>
//         </div>

//         {/* Closing chapter */}
//         <div ref={finalRef} className="about-final-message">
//           <span className="about-eyebrow">
//             <span />
//             THE NEXT CHAPTER STARTS WITH YOU
//           </span>

//           <h3>
//             Tradition in Every Bottle.
//             <br />
//             <span>Opportunity in Every Move.</span>
//           </h3>

//           <p>Discover a business model that matches your ambition.</p>

//           {/* <a href="#models" className="about-final-link">
//             Discover Our Business Models
//             <ArrowRight size={19} />
//           </a> */}
//         </div>

//         <a href="#models" className="about-scroll-cue">
//           <span className="about-scroll-mouse">
//             <span />
//           </span>
//           Continue the Journey
//           <ArrowDown size={15} />
//         </a>
//       </div>
//     </section>
//   );
// }






// import { useLayoutEffect, useRef } from "react";
// import {
//   ArrowRight,
//   ArrowDown,
//   Factory,
//   TrendingUp,
//   Handshake,
//   Award,
// } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import "./About.css";
// import aboutImage from "../assets/a121.png";
// import aboutBg from "../assets/a1234.png";

// gsap.registerPlugin(ScrollTrigger);

// const pillars = [
//   {
//     icon: Award,
//     number: "01",
//     title: "A Heritage Product",
//     description: "A familiar taste with a legacy rooted in everyday memories.",
//   },
//   {
//     icon: TrendingUp,
//     number: "02",
//     title: "Business Potential",
//     description: "Explore opportunities across an evolving beverage market.",
//   },
//   {
//     icon: Factory,
//     number: "03",
//     title: "Multiple Business Models",
//     description: "Manufacturing, distribution, retail and private label.",
//   },
//   {
//     icon: Handshake,
//     number: "04",
//     title: "Practical Guidance",
//     description: "Support to plan, establish and grow your business.",
//   },
// ];

// export default function About() {
//   const sectionRef = useRef(null);
//   const sceneRef = useRef(null);
//   const openingRef = useRef(null);
//   const headingRef = useRef(null);
//   const introRef = useRef(null);
//   const visualRef = useRef(null);
//   const imageRef = useRef(null);
//   const storyRef = useRef(null);
//   const pillarsRef = useRef(null);
//   const finalRef = useRef(null);
//   const progressRef = useRef(null);
//   const progressLabelRef = useRef(null);


// useLayoutEffect(() => {
//   const section = sectionRef.current;
//   const scene = sceneRef.current;

//   if (!section || !scene) return;

//   const mm = gsap.matchMedia();

//   const heading = headingRef.current;
//   const intro = introRef.current;
//   const opening = openingRef.current;
//   const visual = visualRef.current;
//   const image = imageRef.current;
//   const story = storyRef.current;
//   const finalMessage = finalRef.current;
//   const progress = progressRef.current;
//   const progressLabel = progressLabelRef.current;
//   const cards = gsap.utils.toArray(".about-pillar", section);

//   if (
//     !heading ||
//     !intro ||
//     !opening ||
//     !visual ||
//     !image ||
//     !story ||
//     !finalMessage ||
//     !progress
//   ) {
//     return;
//   }

//   // ==========================================
//   // DESKTOP CINEMATIC TIMELINE
//   // ==========================================

//   mm.add("(min-width: 901px)", () => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (reduceMotion) {
//       gsap.set(
//         [opening, visual, story, finalMessage, ...cards],
//         {
//           clearProps: "all",
//           autoAlpha: 1,
//           x: 0,
//           y: 0,
//           scale: 1,
//         }
//       );

//       gsap.set(progress, { scaleY: 0 });
//       return;
//     }

//     // Initial states
//     gsap.set(opening, { autoAlpha: 1 });
//     gsap.set(heading, { y: 0, scale: 1 });
//     gsap.set(intro, { y: 0 });

//     gsap.set(visual, {
//       autoAlpha: 1,
//       scale: 1,
//     });

//     gsap.set(image, {
//       scale: 1,
//       yPercent: 0,
//       transformOrigin: "center center",
//     });

//     gsap.set(story, {
//       autoAlpha: 0,
//       y: 55,
//       scale: 0.98,
//     });

//     gsap.set(cards, {
//       autoAlpha: 0,
//       y: 24,
//     });

//     gsap.set(finalMessage, {
//       autoAlpha: 0,
//       y: 45,
//       scale: 0.98,
//     });

//     gsap.set(progress, {
//       scaleY: 0,
//       transformOrigin: "top center",
//     });

//     // One master timeline controls the entire scene.
//     const tl = gsap.timeline({
//       defaults: {
//         ease: "none",
//       },

//       scrollTrigger: {
//         trigger: section,
//         start: "top top",

//         // Allow enough scroll distance for every chapter.
//         end: () => `+=${Math.round(window.innerHeight * 4.8)}`,

//         scrub: 0.8,
//         pin: scene,
//         pinSpacing: true,
//         anticipatePin: 1,
//         invalidateOnRefresh: true,
//       },
//     });

//     tl.addLabel("opening", 0);

//     // CHAPTER 01 — Opening
//     tl.to(
//       heading,
//       {
//         y: -75,
//         autoAlpha: 0,
//         scale: 0.96,
//         duration: 0.75,
//       },
//       "opening"
//     );

//     tl.to(
//       intro,
//       {
//         y: -45,
//         autoAlpha: 0,
//         duration: 0.65,
//       },
//       "opening+=0.05"
//     );

//     tl.to(
//       image,
//       {
//         scale: 1.12,
//         yPercent: -2,
//         duration: 1.15,
//       },
//       "opening"
//     );

//     // CHAPTER 02 — Transition
//     tl.to(
//       visual,
//       {
//         autoAlpha: 0,
//         scale: 1.035,
//         duration: 0.55,
//       },
//       "opening+=0.82"
//     );

//     // CHAPTER 03 — Story
//     tl.to(
//       story,
//       {
//         autoAlpha: 1,
//         y: 0,
//         scale: 1,
//         duration: 0.7,
//         ease: "power2.out",
//       },
//       "opening+=0.92"
//     );

//     if (cards.length) {
//       tl.to(
//         cards,
//         {
//           autoAlpha: 1,
//           y: 0,
//           stagger: 0.16,
//           duration: 0.62,
//           ease: "power2.out",
//           overwrite: "auto",
//         },
//         "opening+=1.35"
//       );
//     }

//     // CHAPTER 04 — Exit story completely
//     tl.to(
//       story,
//       {
//         autoAlpha: 0,
//         y: -35,
//         scale: 0.985,
//         duration: 0.55,
//       },
//       "opening+=3.05"
//     );

//     // CHAPTER 05 — Final message
//     // Starts after the story has completely exited.
//     tl.to(
//       finalMessage,
//       {
//         autoAlpha: 1,
//         y: 0,
//         scale: 1,
//         duration: 0.72,
//         ease: "power2.out",
//       },
//       "opening+=3.68"
//     );

//     // Progress animation is added LAST.
//     // Its duration is calculated from the completed timeline.
//     const totalDuration = tl.duration();

//     tl.to(
//       progress,
//       {
//         scaleY: 1,
//         duration: totalDuration,
//         ease: "none",
//       },
//       0
//     );

//     if (progressLabel) {
//       tl.fromTo(
//         progressLabel,
//         { autoAlpha: 0.45 },
//         {
//           autoAlpha: 1,
//           duration: 0.3,
//         },
//         0.2
//       );
//     }

//     return () => {
//       tl.scrollTrigger?.kill();
//       tl.kill();
//     };
//   });

//   // ==========================================
//   // TABLET / MOBILE — NORMAL SCROLL
//   // ==========================================

//   mm.add("(max-width: 900px)", () => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (reduceMotion) {
//       gsap.set(
//         [opening, visual, story, finalMessage, ...cards],
//         {
//           clearProps: "all",
//           autoAlpha: 1,
//           y: 0,
//         }
//       );

//       return;
//     }

//     gsap.set(
//       [story, finalMessage],
//       {
//         autoAlpha: 0,
//         y: 28,
//       }
//     );

//     gsap.set(cards, {
//       autoAlpha: 0,
//       y: 22,
//     });

//     // Story reveal
//     gsap.to(story, {
//       autoAlpha: 1,
//       y: 0,
//       duration: 0.75,
//       ease: "power3.out",

//       scrollTrigger: {
//         trigger: story,
//         start: "top 86%",
//         once: true,
//       },
//     });

//     // Pillar cards reveal
//     if (cards.length) {
//       gsap.to(cards, {
//         autoAlpha: 1,
//         y: 0,
//         stagger: 0.1,
//         duration: 0.6,
//         ease: "power3.out",

//         scrollTrigger: {
//           trigger: pillarsRef.current,
//           start: "top 88%",
//           once: true,
//         },
//       });
//     }

//     // Final message reveal
//     gsap.to(finalMessage, {
//       autoAlpha: 1,
//       y: 0,
//       duration: 0.7,
//       ease: "power3.out",

//       scrollTrigger: {
//         trigger: finalMessage,
//         start: "top 88%",
//         once: true,
//       },
//     });
//   });

//   // ==========================================
//   // SAFE SCROLLTRIGGER REFRESH
//   // ==========================================

//   let frameOne;
//   let frameTwo;

//   const refreshAfterLayout = () => {
//     cancelAnimationFrame(frameOne);
//     cancelAnimationFrame(frameTwo);

//     frameOne = requestAnimationFrame(() => {
//       frameTwo = requestAnimationFrame(() => {
//         ScrollTrigger.refresh(true);
//       });
//     });
//   };

//   // Wait for all images, not just the main image.
//   const images = Array.from(
//     section.querySelectorAll("img")
//   );

//   images.forEach((img) => {
//     if (!img.complete) {
//       img.addEventListener("load", refreshAfterLayout, {
//         once: true,
//       });

//       img.addEventListener("error", refreshAfterLayout, {
//         once: true,
//       });
//     }
//   });

//   // Wait for fonts and image decoding.
//   const waitForImages = Promise.all(
//     images.map((img) =>
//       img.decode
//         ? img.decode().catch(() => {})
//         : Promise.resolve()
//     )
//   );

//   const waitForFonts = document.fonts?.ready
//     ? document.fonts.ready
//     : Promise.resolve();

//   Promise.all([waitForImages, waitForFonts]).then(() => {
//     refreshAfterLayout();
//   });

//   // Browser load fallback.
//   window.addEventListener("load", refreshAfterLayout, {
//     once: true,
//   });

//   // Initial layout refresh.
//   refreshAfterLayout();

//   // ==========================================
//   // CLEANUP
//   // ==========================================

//   return () => {
//     cancelAnimationFrame(frameOne);
//     cancelAnimationFrame(frameTwo);

//     images.forEach((img) => {
//       img.removeEventListener("load", refreshAfterLayout);
//       img.removeEventListener("error", refreshAfterLayout);
//     });

//     window.removeEventListener("load", refreshAfterLayout);

//     mm.revert();
//   };
// }, []);


//   return (
//     <section
//       ref={sectionRef}
//       className="about-story-section"
//       id="about"
//       style={{ "--about-bg-image": `url("${aboutBg}")` }}
//     >
//       <div ref={sceneRef} className="about-scene">
//         <div className="about-background" aria-hidden="true" />
//         <div className="about-background-shade" aria-hidden="true" />
//         <div className="about-grain" aria-hidden="true" />

//         <div className="about-progress" aria-hidden="true">
//           <span className="about-progress-track" />
//           <span ref={progressRef} className="about-progress-fill" />
//           <span ref={progressLabelRef} className="about-progress-label">
//             OUR STORY
//           </span>
//         </div>

//         {/* Opening chapter */}
//         <div ref={openingRef} className="about-opening">
//           <div ref={headingRef} className="about-heading">
//             <span className="about-eyebrow">
//               <span />
//               ABOUT GOLI SODA BUSINESS
//             </span>

//             <h2>
//               A Timeless Drink.
//               <br />
//               A <span>Modern</span>
//               <br />
//               Business Opportunity.
//             </h2>

//             <div className="about-heading-rule" />
//           </div>

//           <div ref={introRef} className="about-intro">
//             <span className="about-intro-line" />
//             <p>
//               Goli Soda is more than just a beverage. It is part of our
//               culture, nostalgia and shared memories. Today, it also opens
//               up opportunities across manufacturing, distribution, retail
//               and franchising.
//             </p>

//             <div className="about-intro-stats">
//               <div>
//                 <strong>01</strong>
//                 <span>Heritage Product</span>
//               </div>
//               <div>
//                 <strong>04+</strong>
//                 <span>Business Avenues</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Product visual chapter */}
//         <div ref={visualRef} className="about-visual-stage">
//           <div className="about-image-frame">
//             <div ref={imageRef} className="about-main-image">
//               <img
//                 src={aboutImage}
//                 alt="Goli Soda heritage and modern beverage experience"
//                 loading="eager"
//               />
//             </div>

//             <div className="about-image-overlay" aria-hidden="true" />

//             <div className="about-image-caption">
//               <span>THEN &amp; NOW</span>
//               <strong>
//                 A Legacy That
//                 <br />
//                 Moves Forward.
//               </strong>
//             </div>

//             <div className="about-image-number">01 / 04</div>
//           </div>
//         </div>

//         {/* Story chapter */}
//         <div ref={storyRef} className="about-story-content">
//           <div className="about-story-copy">
//             <span className="about-eyebrow about-dark-eyebrow">
//               <span />
//               OUR STORY
//             </span>

//             <h3>
//               From Local
//               <br />
//               Favourite to
//               <br />
//               <span>Business Opportunity.</span>
//             </h3>

//             <p>
//               Built around a familiar product and an entrepreneurial
//               vision, Goli Soda Business Consultancy helps aspiring
//               business owners explore the right business model and plan
//               their next step.
//             </p>

//             <a href="#models" className="about-story-link">
//               Explore Business Opportunities
//               <ArrowRight size={18} />
//             </a>
//           </div>

//           <div ref={pillarsRef} className="about-pillars">
//             {pillars.map(({ icon: Icon, number, title, description }) => (
//               <article className="about-pillar" key={number}>
//                 <div className="about-pillar-top">
//                   <span className="about-pillar-icon">
//                     <Icon size={23} strokeWidth={1.8} />
//                   </span>
//                   <span className="about-pillar-number">{number}</span>
//                 </div>
//                 <h4>{title}</h4>
//                 <p>{description}</p>
//               </article>
//             ))}
//           </div>
//         </div>

//         {/* Closing chapter */}
//         <div ref={finalRef} className="about-final-message">
//           <span className="about-eyebrow">
//             <span />
//             THE NEXT CHAPTER STARTS WITH YOU
//           </span>

//           <h3>
//             Tradition in Every Bottle.
//             <br />
//             <span>Opportunity in Every Move.</span>
//           </h3>

//           <p>Discover a business model that matches your ambition.</p>

//           {/* <a href="#models" className="about-final-link">
//             Discover Our Business Models
//             <ArrowRight size={19} />
//           </a> */}
//         </div>

//         <a href="#models" className="about-scroll-cue">
//           <span className="about-scroll-mouse">
//             <span />
//           </span>
//           Continue the Journey
//           <ArrowDown size={15} />
//         </a>
//       </div>
//     </section>
//   );
// }



import { useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowDown,
  Factory,
  TrendingUp,
  Handshake,
  Award,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./About.css";
import aboutImage from "../assets/a121.png";
import aboutBg from "../assets/a1234.png";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Award,
    number: "01",
    title: "A Heritage Product",
    description:
      "A familiar taste with a legacy rooted in everyday memories.",
  },
  {
    icon: TrendingUp,
    number: "02",
    title: "Business Potential",
    description:
      "Explore opportunities across an evolving beverage market.",
  },
  {
    icon: Factory,
    number: "03",
    title: "Multiple Business Models",
    description:
      "Manufacturing, distribution, retail and private label.",
  },
  {
    icon: Handshake,
    number: "04",
    title: "Practical Guidance",
    description:
      "Support to plan, establish and grow your business.",
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);

  const openingRef = useRef(null);
  const headingRef = useRef(null);
  const introRef = useRef(null);

  const visualRef = useRef(null);
  const imageRef = useRef(null);

  const storyRef = useRef(null);
  const pillarsRef = useRef(null);
  const finalRef = useRef(null);

  const progressRef = useRef(null);
  const progressLabelRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene) return;

    const mm = gsap.matchMedia();

    const heading = headingRef.current;
    const intro = introRef.current;
    const opening = openingRef.current;

    const visual = visualRef.current;
    const image = imageRef.current;

    const story = storyRef.current;
    const storyCopy = story?.querySelector(".about-story-copy");

    const finalMessage = finalRef.current;
    const progress = progressRef.current;
    const progressLabel = progressLabelRef.current;

    const cards = gsap.utils.toArray(
      ".about-pillar",
      section
    );

    const imageElement = section.querySelector(
      ".about-main-image img"
    );

    if (
      !heading ||
      !intro ||
      !opening ||
      !visual ||
      !image ||
      !story ||
      !storyCopy ||
      !finalMessage ||
      !progress
    ) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ==================================================
       DESKTOP — CINEMATIC PINNED EXPERIENCE
       Original desktop storytelling retained.
    ================================================== */

    mm.add("(min-width: 901px)", () => {
      if (reduceMotion) {
        gsap.set(
          [
            opening,
            heading,
            intro,
            visual,
            image,
            story,
            storyCopy,
            finalMessage,
            ...cards,
          ],
          {
            clearProps: "all",
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
          }
        );

        gsap.set(progress, {
          scaleY: 1,
        });

        return;
      }

      gsap.set(opening, { autoAlpha: 1 });
      gsap.set(heading, { y: 0, scale: 1 });
      gsap.set(intro, { y: 0 });

      gsap.set(visual, {
        autoAlpha: 1,
        scale: 1,
      });

      gsap.set(image, {
        scale: 1,
        yPercent: 0,
        transformOrigin: "center center",
      });

      gsap.set(story, {
        autoAlpha: 0,
        y: 55,
        scale: 0.98,
      });

      gsap.set(cards, {
        autoAlpha: 0,
        y: 24,
      });

      gsap.set(finalMessage, {
        autoAlpha: 0,
        y: 45,
        scale: 0.98,
      });

      gsap.set(progress, {
        scaleY: 0,
        transformOrigin: "top center",
      });

      const tl = gsap.timeline({
        defaults: {
          ease: "none",
        },

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${Math.round(window.innerHeight * 4.8)}`,
          scrub: 0.8,
          pin: scene,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.addLabel("opening", 0);

      // Chapter 01 — Opening heading
      tl.to(
        heading,
        {
          y: -75,
          autoAlpha: 0,
          scale: 0.96,
          duration: 0.75,
        },
        "opening"
      );

      tl.to(
        intro,
        {
          y: -45,
          autoAlpha: 0,
          duration: 0.65,
        },
        "opening+=0.05"
      );

      // Chapter 02 — Product image
      tl.to(
        image,
        {
          scale: 1.12,
          yPercent: -2,
          duration: 1.15,
        },
        "opening"
      );

      tl.to(
        visual,
        {
          autoAlpha: 0,
          scale: 1.035,
          duration: 0.55,
        },
        "opening+=0.82"
      );

      // Chapter 03 — Story
      tl.to(
        story,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
        },
        "opening+=0.92"
      );

      // Reveal all four cards
      if (cards.length) {
        tl.to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.16,
            duration: 0.62,
            ease: "power2.out",
            overwrite: "auto",
          },
          "opening+=1.35"
        );
      }

      // Chapter 04 — Story exit
      tl.to(
        story,
        {
          autoAlpha: 0,
          y: -35,
          scale: 0.985,
          duration: 0.55,
        },
        "opening+=3.05"
      );

      // Chapter 05 — Final message
      tl.to(
        finalMessage,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: "power2.out",
        },
        "opening+=3.68"
      );

      // Scroll progress
      const timelineDuration = tl.duration();

      tl.to(
        progress,
        {
          scaleY: 1,
          duration: timelineDuration,
          ease: "none",
        },
        0
      );

      if (progressLabel) {
        tl.fromTo(
          progressLabel,
          { autoAlpha: 0.45 },
          {
            autoAlpha: 1,
            duration: 0.3,
          },
          0.2
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    /* ==================================================
       TABLET — GSAP SCROLL STORYTELLING
       No desktop pinning. Every chapter animates
       naturally as the user scrolls.
    ================================================== */

    mm.add(
      "(min-width: 601px) and (max-width: 900px)",
      () => {
        if (reduceMotion) {
          gsap.set(
            [
              opening,
              heading,
              intro,
              visual,
              image,
              story,
              storyCopy,
              finalMessage,
              ...cards,
            ],
            {
              clearProps: "all",
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
            }
          );

          return;
        }

        // Opening heading reveal
        gsap.fromTo(
          heading,
          {
            autoAlpha: 0,
            y: 55,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          }
        );

        // Intro content reveal
        gsap.fromTo(
          intro,
          {
            autoAlpha: 0,
            y: 35,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            delay: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: intro,
              start: "top 90%",
              once: true,
            },
          }
        );

        // Product visual reveal
        gsap.fromTo(
          visual,
          {
            autoAlpha: 0,
            y: 65,
            scale: 0.94,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: visual,
              start: "top 88%",
              once: true,
            },
          }
        );

        // Subtle image movement
        gsap.fromTo(
          image,
          {
            scale: 1.12,
          },
          {
            scale: 1,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: visual,
              start: "top 85%",
              once: true,
            },
          }
        );

        // Story heading and copy
        gsap.fromTo(
          storyCopy,
          {
            autoAlpha: 0,
            x: -35,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: storyCopy,
              start: "top 88%",
              once: true,
            },
          }
        );

        // Four pillar cards stagger
        if (cards.length) {
          gsap.fromTo(
            cards,
            {
              autoAlpha: 0,
              y: 40,
            },
            {
              autoAlpha: 1,
              y: 0,
              stagger: 0.14,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: pillarsRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        // Closing chapter
        gsap.fromTo(
          finalMessage,
          {
            autoAlpha: 0,
            y: 55,
            scale: 0.97,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: finalMessage,
              start: "top 88%",
              once: true,
            },
          }
        );

        // Progress follows page scroll
        gsap.fromTo(
          progress,
          {
            scaleY: 0,
          },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );

        return () => {};
      }
    );

    /* ==================================================
       MOBILE — CINEMATIC GSAP REVEALS
       Optimized for smaller screens and touch scrolling.
    ================================================== */

    mm.add("(max-width: 600px)", () => {
      if (reduceMotion) {
        gsap.set(
          [
            opening,
            heading,
            intro,
            visual,
            image,
            story,
            storyCopy,
            finalMessage,
            ...cards,
          ],
          {
            clearProps: "all",
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
          }
        );

        return;
      }

      // 01 — Heading reveal
      gsap.fromTo(
        heading,
        {
          autoAlpha: 0,
          y: 35,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 92%",
            once: true,
          },
        }
      );

      // 02 — Intro text and stats
      gsap.fromTo(
        intro,
        {
          autoAlpha: 0,
          y: 30,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: intro,
            start: "top 92%",
            once: true,
          },
        }
      );

      // 03 — Product image cinematic reveal
      gsap.fromTo(
        visual,
        {
          autoAlpha: 0,
          y: 45,
          scale: 0.96,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: visual,
            start: "top 92%",
            once: true,
          },
        }
      );

      // Subtle image zoom
      gsap.fromTo(
        image,
        {
          scale: 1.1,
        },
        {
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: visual,
            start: "top 90%",
            once: true,
          },
        }
      );

      // 04 — Story copy reveal
      gsap.fromTo(
        storyCopy,
        {
          autoAlpha: 0,
          y: 35,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyCopy,
            start: "top 91%",
            once: true,
          },
        }
      );

      // 05 — Pillar cards stagger
      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            autoAlpha: 0,
            y: 35,
          },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }

      // 06 — Final message
      gsap.fromTo(
        finalMessage,
        {
          autoAlpha: 0,
          y: 40,
          scale: 0.97,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: finalMessage,
            start: "top 92%",
            once: true,
          },
        }
      );

      // Mobile scroll progress
      gsap.fromTo(
        progress,
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        }
      );

      return () => {};
    });

    /* ==================================================
       SAFE REFRESH AFTER IMAGES AND FONTS LOAD
    ================================================== */

    let frameOne;
    let frameTwo;
    let disposed = false;

    const refreshAfterLayout = () => {
      if (disposed) return;

      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);

      frameOne = requestAnimationFrame(() => {
        frameTwo = requestAnimationFrame(() => {
          if (!disposed) {
            ScrollTrigger.refresh();
          }
        });
      });
    };

    const images = Array.from(
      section.querySelectorAll("img")
    );

    const handleImageLoad = () => {
      refreshAfterLayout();
    };

    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", handleImageLoad);
        img.addEventListener("error", handleImageLoad);
      }
    });

    const waitForImages = Promise.all(
      images.map((img) => {
        if (img.decode) {
          return img.decode().catch(() => {});
        }

        return Promise.resolve();
      })
    );

    const waitForFonts = document.fonts?.ready
      ? document.fonts.ready
      : Promise.resolve();

    Promise.all([waitForImages, waitForFonts]).then(() => {
      refreshAfterLayout();
    });

    window.addEventListener("load", refreshAfterLayout);

    refreshAfterLayout();

    /* ==================================================
       CLEANUP
    ================================================== */

    return () => {
      disposed = true;

      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);

      images.forEach((img) => {
        img.removeEventListener("load", handleImageLoad);
        img.removeEventListener("error", handleImageLoad);
      });

      window.removeEventListener("load", refreshAfterLayout);

      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-story-section"
      id="about"
      style={{
        "--about-bg-image": `url("${aboutBg}")`,
      }}
    >
      <div ref={sceneRef} className="about-scene">
        <div className="about-background" aria-hidden="true" />
        <div className="about-background-shade" aria-hidden="true" />
        <div className="about-grain" aria-hidden="true" />

        {/* Scroll progress */}
        <div className="about-progress" aria-hidden="true">
          <span className="about-progress-track" />
          <span
            ref={progressRef}
            className="about-progress-fill"
          />
          <span
            ref={progressLabelRef}
            className="about-progress-label"
          >
            OUR STORY
          </span>
        </div>

        {/* Opening chapter */}
        <div ref={openingRef} className="about-opening">
          <div ref={headingRef} className="about-heading">
            <span className="about-eyebrow">
              <span />
              ABOUT GOLI SODA BUSINESS
            </span>

            <h2>
              A Timeless Drink.
              <br />
              A <span>Modern</span>
              <br />
              Business Opportunity.
            </h2>

            <div className="about-heading-rule" />
          </div>

          <div ref={introRef} className="about-intro">
            <span className="about-intro-line" />

            <p>
              Goli Soda is more than just a beverage. It is part of our
              culture, nostalgia and shared memories. Today, it also opens
              up opportunities across manufacturing, distribution, retail
              and franchising.
            </p>

            <div className="about-intro-stats">
              <div>
                <strong>01</strong>
                <span>Heritage Product</span>
              </div>

              <div>
                <strong>04+</strong>
                <span>Business Avenues</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product visual chapter */}
        <div ref={visualRef} className="about-visual-stage">
          <div className="about-image-frame">
            <div ref={imageRef} className="about-main-image">
              <img
                src={aboutImage}
                alt="Goli Soda heritage and modern beverage experience"
                loading="eager"
              />
            </div>

            <div
              className="about-image-overlay"
              aria-hidden="true"
            />

            <div className="about-image-caption">
              <span>THEN &amp; NOW</span>

              <strong>
                A Legacy That
                <br />
                Moves Forward.
              </strong>
            </div>

            <div className="about-image-number">
              01 / 04
            </div>
          </div>
        </div>

        {/* Story chapter */}
        <div ref={storyRef} className="about-story-content">
          <div className="about-story-copy">
            <span className="about-eyebrow about-dark-eyebrow">
              <span />
              OUR STORY
            </span>

            <h3>
              From Local
              <br />
              Favourite to
              <br />
              <span>Business Opportunity.</span>
            </h3>

            <p>
              Built around a familiar product and an entrepreneurial
              vision, Goli Soda Business Consultancy helps aspiring
              business owners explore the right business model and plan
              their next step.
            </p>

            <a href="#models" className="about-story-link">
              Explore Business Opportunities
              <ArrowRight size={18} />
            </a>
          </div>

          <div ref={pillarsRef} className="about-pillars">
            {pillars.map(
              ({ icon: Icon, number, title, description }) => (
                <article className="about-pillar" key={number}>
                  <div className="about-pillar-top">
                    <span className="about-pillar-icon">
                      <Icon size={23} strokeWidth={1.8} />
                    </span>

                    <span className="about-pillar-number">
                      {number}
                    </span>
                  </div>

                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              )
            )}
          </div>
        </div>

        {/* Closing chapter */}
        <div ref={finalRef} className="about-final-message">
          <span className="about-eyebrow">
            <span />
            THE NEXT CHAPTER STARTS WITH YOU
          </span>

          <h3>
            Tradition in Every Bottle.
            <br />
            <span>Opportunity in Every Move.</span>
          </h3>

          <p>
            Discover a business model that matches your ambition.
          </p>
        </div>

        <a href="#models" className="about-scroll-cue">
          <span className="about-scroll-mouse">
            <span />
          </span>

          Continue the Journey
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}
