
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   Lightbulb,
// //   Factory,
// //   Truck,
// //   Store,
// //   Handshake,
// //   ArrowUpRight,
// //   Target,
// // } from "lucide-react";

// // import "./Audience.css";
// // import audienceBg from "../assets/audiencebg.png";

// // // Business opportunities
// // const opportunities = [
// //   {
// //     number: "01",
// //     icon: Lightbulb,
// //     title: "Aspiring Entrepreneurs",
// //     label: "START YOUR JOURNEY",
// //     description:
// //       "Turn your business idea into a practical plan and explore opportunities in the traditional beverage industry.",
// //     image:
// //       "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=85",
// //   },
// //   {
// //     number: "02",
// //     icon: Factory,
// //     title: "Manufacturing Investors",
// //     label: "BUILD YOUR FOUNDATION",
// //     description:
// //       "Explore production facilities, bottling equipment, packaging, and manufacturing operations.",
// //     image:
// //       "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=800&q=85",
// //   },
// //   {
// //     number: "03",
// //     icon: Truck,
// //     title: "Distributors & Stockists",
// //     label: "REACH MORE MARKETS",
// //     description:
// //       "Develop retailer relationships, plan territories, and explore new distribution markets.",
// //     image:
// //       "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=85",
// //   },
// //   {
// //     number: "04",
// //     icon: Store,
// //     title: "Retail Business Owners",
// //     label: "CONNECT WITH CUSTOMERS",
// //     description:
// //       "Explore product availability, stock planning, and business opportunities in your local market.",
// //     image:
// //       "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=800&q=85",
// //   },
// //   {
// //     number: "05",
// //     icon: Handshake,
// //     title: "Existing Business Owners",
// //     label: "EXPLORE EXPANSION",
// //     description:
// //       "Evaluate partnerships, private-label possibilities, beverage brands, and business expansion.",
// //     image:
// //       "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85",
// //   },
// // ];

// // function Audience() {
// //   const reduceMotion = useReducedMotion();

// //   const reveal = {
// //     hidden: {
// //       opacity: 0,
// //       y: reduceMotion ? 0 : 22,
// //     },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //     },
// //   };

// //   return (
// //     <section
// //       className="audience-section"
// //       id="audience"
// //       style={{
// //         "--audience-bg-image": `url("${audienceBg}")`,
// //       }}
// //     >
// //       {/* Decorative section background */}
// //       <div className="audience-background" aria-hidden="true" />
// //       <div className="audience-background-overlay" aria-hidden="true" />

// //       <div className="audience-container">
// //         {/* Hero heading and floating bottle artwork */}
// //         <div className="audience-hero">
// //           <motion.div
// //             className="audience-heading"
// //             initial="hidden"
// //             whileInView="visible"
// //             viewport={{ once: true, amount: 0.2 }}
// //             variants={{
// //               hidden: {},
// //               visible: {
// //                 transition: {
// //                   staggerChildren: reduceMotion ? 0 : 0.12,
// //                 },
// //               },
// //             }}
// //           >
// //             <motion.span
// //               className="audience-eyebrow"
// //               variants={reveal}
// //             >
// //               <span className="audience-eyebrow-dot" />
// //               WHO CAN BENEFIT
// //             </motion.span>

// //             <motion.h2 variants={reveal}>
// //               One Industry.
// //               <br />
// //               <span>Five Ways to Grow.</span>
// //             </motion.h2>

// //             <motion.div
// //               className="audience-underline"
// //               variants={reveal}
// //             />

// //             <motion.p variants={reveal}>
// //               From starting your first venture to expanding an established
// //               business, discover the opportunities waiting across the
// //               Goli Soda industry.
// //             </motion.p>

// //             <motion.a
// //               href="#contact"
// //               className="audience-hero-cta"
// //               variants={reveal}
// //             >
// //               Find Your Business Opportunity
// //               <ArrowUpRight size={19} />
// //             </motion.a>
// //           </motion.div>

// //           {/* Floating product artwork — no rectangular image card */}
// //           <motion.div
// //             className="audience-product-scene"
// //             aria-hidden="true"
// //             initial={{
// //               opacity: 0,
// //               x: reduceMotion ? 0 : 25,
// //             }}
// //             animate={{
// //               opacity: 1,
// //               x: 0,
// //             }}
// //             transition={{
// //               duration: 0.9,
// //               ease: "easeOut",
// //             }}
// //           >
// //             <div className="audience-scene-glow" />

// //             {/* <img
// //               className="audience-bottles"
// //               src={audienceBg}
// //               alt=""
// //             /> */}
// //           </motion.div>
// //         </div>

// //         {/* Business opportunity cards */}
// //         <div className="audience-grid">
// //           {opportunities.map((item, index) => {
// //             const Icon = item.icon;

// //             return (
// //               <motion.article
// //                 className="audience-card"
// //                 key={item.number}
// //                 initial="hidden"
// //                 whileInView="visible"
// //                 viewport={{ once: true, amount: 0.12 }}
// //                 variants={reveal}
// //                 transition={{
// //                   duration: 0.5,
// //                   delay: reduceMotion ? 0 : index * 0.08,
// //                   ease: "easeOut",
// //                 }}
// //               >
// //                 <div className="audience-card-image">
// //                   <img
// //                     src={item.image}
// //                     alt=""
// //                     loading="lazy"
// //                   />

// //                   <span className="audience-card-number">
// //                     {item.number}
// //                   </span>

// //                   <span className="audience-card-icon">
// //                     <Icon size={24} strokeWidth={1.9} />
// //                   </span>
// //                 </div>

// //                 <div className="audience-card-content">
// //                   <span className="audience-card-label">
// //                     {item.label}
// //                   </span>

// //                   <h3>{item.title}</h3>

// //                   <p>{item.description}</p>

// //                   <a
// //                     href="#contact"
// //                     className="audience-card-link"
// //                     aria-label={`Discuss opportunities for ${item.title}`}
// //                   >
// //                     Discuss This Opportunity
// //                     <ArrowUpRight size={17} />
// //                   </a>
// //                 </div>
// //               </motion.article>
// //             );
// //           })}
// //         </div>

// //         {/* Bottom enquiry banner */}
// //         <motion.div
// //           className="audience-bottom-cta"
// //           initial={{
// //             opacity: 0,
// //             y: reduceMotion ? 0 : 15,
// //           }}
// //           whileInView={{
// //             opacity: 1,
// //             y: 0,
// //           }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.5 }}
// //         >
// //           <div className="audience-cta-icon">
// //             <Target size={27} />
// //           </div>

// //           <div className="audience-cta-copy">
// //             <span>READY TO TAKE THE NEXT STEP?</span>

// //             <h3>
// //               Let's build your Goli Soda business journey.
// //             </h3>
// //           </div>

// //           <a
// //             href="#contact"
// //             className="audience-bottom-button"
// //           >
// //             Talk to Mr. Pandurangan
// //             <ArrowUpRight size={19} />
// //           </a>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Audience;



// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Lightbulb,
//   Factory,
//   Truck,
//   Store,
//   Handshake,
//   ArrowUpRight,
//   Target,
// } from "lucide-react";

// import "./Audience.css";
// import audienceBg from "../assets/audiencebg.png";

// const opportunities = [
//   {
//     number: "01",
//     icon: Lightbulb,
//     title: "Aspiring Entrepreneurs",
//     label: "START YOUR BUSINESS",
//     description:
//       "Looking to start your own venture? Explore Goli Soda business models and understand the opportunities involved in entering the beverage industry.",
//     image:
//       "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=85",
//     features: ["Business model guidance", "Setup planning"],
//   },
//   {
//     number: "02",
//     icon: Factory,
//     title: "Manufacturing Partners",
//     label: "BUILD YOUR PRODUCTION",
//     description:
//       "Explore beverage manufacturing opportunities, including production facilities, bottling equipment, packaging and own-brand or white-label production.",
//     image:
//       "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=800&q=85",
//     features: ["Production setup", "Manufacturing support"],
//   },
//   {
//     number: "03",
//     icon: Truck,
//     title: "Distributors & Stockists",
//     label: "EXPAND YOUR TERRITORY",
//     description:
//       "Build a local distribution network by connecting with tea shops, bakeries, restaurants, supermarkets and other retail outlets.",
//     image:
//       "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=85",
//     features: ["Territory development", "Retailer connections"],
//   },
//   {
//     number: "04",
//     icon: Store,
//     title: "Retail & Outlet Owners",
//     label: "SERVE YOUR MARKET",
//     description:
//       "Explore a Goli Soda retail outlet opportunity with product selection, location planning, branding and customer-focused business operations.",
//     image:
//       "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=800&q=85",
//     features: ["Outlet planning", "Product availability"],
//   },
//   {
//     number: "05",
//     icon: Handshake,
//     title: "Existing Business Owners",
//     label: "GROW THROUGH PARTNERSHIPS",
//     description:
//       "Already running a business? Explore beverage distribution, private-label manufacturing and opportunities to expand your existing product portfolio.",
//     image:
//       "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85",
//     features: ["Business partnerships", "Brand expansion"],
//   },
// ];

// function Audience() {
//   const reduceMotion = useReducedMotion();

//   const revealUp = {
//     hidden: {
//       opacity: 0,
//       y: reduceMotion ? 0 : 35,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.65,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   const headingReveal = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: reduceMotion ? 0 : 0.12,
//       },
//     },
//   };

//   return (
//     <section
//       className="audience-section"
//       id="audience"
//       style={{
//         "--audience-bg-image": `url("${audienceBg}")`,
//       }}
//     >
//       <div className="audience-background" aria-hidden="true" />
//       <div className="audience-background-overlay" aria-hidden="true" />

//       <div className="audience-container">

//         {/* Section introduction */}
//         <div className="audience-hero">
//           <motion.div
//             className="audience-heading"
//             variants={headingReveal}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//           >
//             <motion.span
//               className="audience-eyebrow"
//               variants={revealUp}
//             >
//               <span className="audience-eyebrow-dot" />
//               WHO CAN PARTNER WITH US
//             </motion.span>

//             <motion.h2 variants={revealUp}>
//               Your Ambition.
//               <br />
//               <span>Our Business Opportunities.</span>
//             </motion.h2>

//             <motion.div
//               className="audience-underline"
//               variants={revealUp}
//             />

//             <motion.p variants={revealUp}>
//               Whether you want to start a new venture, establish a
//               manufacturing unit, build a distribution network or
//               expand your existing business, discover where you fit
//               into the Goli Soda business ecosystem.
//             </motion.p>

//             <motion.a
//               href="#contact"
//               className="audience-hero-cta"
//               variants={revealUp}
//             >
//               Explore Partnership Opportunities
//               <ArrowUpRight size={19} />
//             </motion.a>
//           </motion.div>

//           {/* Decorative visual */}
//           <motion.div
//             className="audience-product-scene"
//             aria-hidden="true"
//             initial={{
//               opacity: 0,
//               x: reduceMotion ? 0 : 40,
//               scale: reduceMotion ? 1 : 0.94,
//             }}
//             whileInView={{
//               opacity: 1,
//               x: 0,
//               scale: 1,
//             }}
//             viewport={{ once: true }}
//             transition={{
//               duration: 1,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           >
//             <div className="audience-scene-glow" />
//             <div className="audience-scene-ring" />
//             <span className="audience-scene-number">05</span>
//             <span className="audience-scene-caption">
//               PATHS TO BUSINESS GROWTH
//             </span>
//           </motion.div>
//         </div>

//         {/* Audience cards */}
//         <motion.div
//           className="audience-grid"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.1 }}
//           variants={{
//             hidden: {},
//             visible: {
//               transition: {
//                 staggerChildren: reduceMotion ? 0 : 0.12,
//               },
//             },
//           }}
//         >
//           {opportunities.map((item) => {
//             const Icon = item.icon;

//             return (
//               <motion.article
//                 className="audience-card"
//                 key={item.number}
//                 variants={revealUp}
//                 whileHover={
//                   reduceMotion
//                     ? {}
//                     : {
//                         y: -9,
//                         transition: {
//                           duration: 0.3,
//                           ease: "easeOut",
//                         },
//                       }
//                 }
//               >
//                 <div className="audience-card-image">
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     loading="lazy"
//                   />

//                   <div className="audience-card-image-shade" />

//                   <span className="audience-card-number">
//                     {item.number}
//                   </span>

//                   <span className="audience-card-icon">
//                     <Icon size={24} strokeWidth={1.8} />
//                   </span>
//                 </div>

//                 <div className="audience-card-content">
//                   <span className="audience-card-label">
//                     {item.label}
//                   </span>

//                   <h3>{item.title}</h3>

//                   <p>{item.description}</p>

//                   <div className="audience-card-features">
//                     {item.features.map((feature) => (
//                       <span
//                         className="audience-card-feature"
//                         key={feature}
//                       >
//                         <span className="audience-feature-dot" />
//                         {feature}
//                       </span>
//                     ))}
//                   </div>

//                   <a
//                     href="#contact"
//                     className="audience-card-link"
//                     aria-label={`Discuss ${item.title} opportunities`}
//                   >
//                     Discuss This Opportunity
//                     <ArrowUpRight size={17} />
//                   </a>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </motion.div>

//         {/* Bottom CTA */}
//         <motion.div
//           className="audience-bottom-cta"
//           initial={{
//             opacity: 0,
//             y: reduceMotion ? 0 : 25,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{
//             duration: 0.7,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         >
//           <div className="audience-cta-icon">
//             <Target size={27} />
//           </div>

//           <div className="audience-cta-copy">
//             <span>YOUR NEXT BUSINESS MOVE STARTS HERE</span>

//             <h3>
//               Let's explore the right Goli Soda opportunity for you.
//             </h3>
//           </div>

//           <a
//             href="#contact"
//             className="audience-bottom-button"
//           >
//             Talk to Mr. Pandurangan
//             <ArrowUpRight size={19} />
//           </a>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default Audience;



import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Lightbulb,
  Factory,
  Truck,
  Store,
  Handshake,
  ArrowUpRight,
  Target,
  CheckCircle2,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Audience.css";
import audienceBg from "../assets/audiencebg.png";

gsap.registerPlugin(ScrollTrigger);

const opportunities = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Aspiring",
    highlight: "Entrepreneurs",
    label: "START YOUR BUSINESS",
    description:
      "Looking to start your own venture? Explore Goli Soda business models and understand the opportunities involved in entering the beverage industry.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    features: ["Business model guidance", "Setup planning"],
  },
  {
    number: "02",
    icon: Factory,
    title: "Manufacturing",
    highlight: "Partners",
    label: "BUILD YOUR PRODUCTION",
    description:
      "Explore beverage manufacturing opportunities, including production facilities, bottling equipment, packaging and own-brand or white-label production.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85",
    features: ["Production setup", "Manufacturing support"],
  },
  {
    number: "03",
    icon: Truck,
    title: "Distributors &",
    highlight: "Stockists",
    label: "EXPAND YOUR TERRITORY",
    description:
      "Build a local distribution network by connecting with tea shops, bakeries, restaurants, supermarkets and other retail outlets.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    features: ["Territory development", "Retailer connections"],
  },
  {
    number: "04",
    icon: Store,
    title: "Retail & Outlet",
    highlight: "Owners",
    label: "SERVE YOUR MARKET",
    description:
      "Explore a Goli Soda retail outlet opportunity with product selection, location planning, branding and customer-focused business operations.",
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1200&q=85",
    features: ["Outlet planning", "Product availability"],
  },
  {
    number: "05",
    icon: Handshake,
    title: "Existing Business",
    highlight: "Owners",
    label: "GROW THROUGH PARTNERSHIPS",
    description:
      "Already running a business? Explore beverage distribution, private-label manufacturing and opportunities to expand your existing product portfolio.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    features: ["Business partnerships", "Brand expansion"],
  },
];

function Audience() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const headingRef = useRef(null);
  const panelsRef = useRef([]);
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const ctaRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene || reduceMotion) return;

    const panels = panelsRef.current.filter(Boolean);
    if (!panels.length) return;

    const mm = gsap.matchMedia(section);

    mm.add("(min-width: 901px)", () => {
      const navItems = navRef.current?.querySelectorAll(
        ".audience-nav-item"
      );

      gsap.set(panels, {
        autoAlpha: 0,
        y: 65,
        scale: 0.96,
        rotateX: 3,
        transformOrigin: "center center",
      });

      gsap.set(panels[0], {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
      });

      gsap.set(headingRef.current, {
        autoAlpha: 0,
        x: -35,
      });

      gsap.set(navRef.current, {
        autoAlpha: 0,
        x: -25,
      });

      gsap.set(ctaRef.current, {
        autoAlpha: 0,
        y: 35,
      });

      const setActive = (index) => {
        navItems?.forEach((item, itemIndex) => {
          item.classList.toggle("is-active", itemIndex === index);
        });

        if (counterRef.current) {
          counterRef.current.textContent = `0${index + 1} / 05`;
        }
      };

      setActive(0);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${opportunities.length * 850}`,
          pin: scene,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              opportunities.length - 1,
              Math.floor(self.progress * opportunities.length)
            );

            setActive(index);

            if (progressRef.current) {
              gsap.set(progressRef.current, {
                scaleY: self.progress,
              });
            }
          },
        },
      });

      timeline
        .to(headingRef.current, {
          autoAlpha: 1,
          x: 0,
          duration: 0.65,
          ease: "power3.out",
        })
        .to(
          navRef.current,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          0.15
        );

      opportunities.forEach((item, index) => {
        if (index === 0) {
          timeline.to(
            panels[0],
            {
              y: -28,
              scale: 0.96,
              autoAlpha: 0.35,
              duration: 0.8,
            },
            1.1
          );
          return;
        }

        const previousPanel = panels[index - 1];
        const currentPanel = panels[index];
        const position = 1.1 + (index - 1) * 1.5;

        timeline
          .to(
            previousPanel,
            {
              y: -65,
              scale: 0.93,
              autoAlpha: 0,
              rotateX: -3,
              duration: 0.75,
              ease: "power2.inOut",
            },
            position
          )
          .to(
            currentPanel,
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              rotateX: 0,
              duration: 0.9,
              ease: "power3.out",
            },
            position + 0.15
          );
      });

      timeline.to(
        ctaRef.current,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        1.1 + (opportunities.length - 1) * 1.5 + 0.5
      );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    mm.add("(max-width: 900px)", () => {
      gsap.set(panels, {
        clearProps: "all",
      });

      gsap.set(
        [headingRef.current, navRef.current, ctaRef.current],
        { clearProps: "all" }
      );

      const cards = gsap.utils.toArray(".audience-profile", section);

      gsap.fromTo(
        cards,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="audience-section"
      id="audience"
      style={{
        "--audience-bg-image": `url("${audienceBg}")`,
      }}
    >
      <div ref={sceneRef} className="audience-scene">
        <div className="audience-background" />
        <div className="audience-background-overlay" />
        <div className="audience-background-glow" />
        <div className="audience-grain" />

        <div className="audience-watermark" aria-hidden="true">
          GOLI
          <br />
          SODA
        </div>

        {/* Left editorial column */}
        <div className="audience-left">
          <div ref={headingRef} className="audience-heading">
            <span className="audience-eyebrow">
              <span className="audience-eyebrow-dot" />
              WHO CAN PARTNER WITH US
            </span>

            <h2>
              Your Ambition.
              <br />
              <span>Our Opportunities.</span>
            </h2>

            <div className="audience-underline" />

            <p>
              Every business journey starts somewhere. Discover how
              your experience, ambition and ideas can become part of
              the Goli Soda business ecosystem.
            </p>

            <span className="audience-scroll-hint">
              SCROLL TO MEET YOUR OPPORTUNITY
              <span className="audience-scroll-line" />
            </span>
          </div>

          {/* Vertical navigation */}
          <div ref={navRef} className="audience-nav">
            {opportunities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  className={`audience-nav-item ${index === 0 ? "is-active" : ""}`}
                  key={item.number}
                >
                  <span className="audience-nav-number">
                    {item.number}
                  </span>

                  <span className="audience-nav-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>

                  <span className="audience-nav-title">
                    {item.title} {item.highlight}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right profile story stage */}
        <div className="audience-right">
          <div className="audience-stage-label">
            <span>THE PEOPLE BEHIND THE OPPORTUNITY</span>
            <span ref={counterRef}>01 / 05</span>
          </div>

          <div className="audience-profile-stage">
            {opportunities.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className={`audience-profile ${index === 0 ? "is-active" : ""}`}
                  key={item.number}
                  ref={(element) => {
                    panelsRef.current[index] = element;
                  }}
                >
                  <div className="audience-profile-image">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <div className="audience-profile-image-shade" />

                    <span className="audience-profile-number">
                      {item.number}
                    </span>

                    <span className="audience-profile-image-label">
                      GOLI SODA BUSINESS ECOSYSTEM
                    </span>
                  </div>

                  <div className="audience-profile-content">
                    <span className="audience-profile-label">
                      {item.label}
                    </span>

                    <div className="audience-profile-title-row">
                      <div>
                        <h3>{item.title}</h3>
                        <h3 className="audience-profile-highlight">
                          {item.highlight}
                        </h3>
                      </div>

                      <span className="audience-profile-icon">
                        <Icon size={27} strokeWidth={1.6} />
                      </span>
                    </div>

                    <p>{item.description}</p>

                    <div className="audience-profile-features">
                      {item.features.map((feature) => (
                        <span key={feature}>
                          <CheckCircle2 size={15} />
                          {feature}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="audience-profile-link"
                    >
                      Discuss This Opportunity
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div ref={ctaRef} className="audience-bottom-cta">
          <div className="audience-cta-icon">
            <Target size={30} strokeWidth={1.6} />
          </div>

          <div className="audience-cta-copy">
            <span>YOUR NEXT BUSINESS MOVE STARTS HERE</span>
            <h3>
              Let's build your Goli Soda business journey.
            </h3>
          </div>

          <a href="#contact" className="audience-bottom-button">
            Talk to Mr. Pandurangan
            <ArrowUpRight size={19} />
          </a>
        </div>

        {/* Vertical scroll progress */}
        <div className="audience-progress">
          <span className="audience-progress-track" />
          <span
            ref={progressRef}
            className="audience-progress-fill"
          />
        </div>
      </div>
    </section>
  );
}

export default Audience;
