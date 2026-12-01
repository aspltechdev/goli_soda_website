
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   ArrowRight,
//   CheckCircle2,
//   Factory,
//   TrendingUp,
//   Store,
//   Truck,
// } from "lucide-react";

// import "./Hero.css";
// import heroimg from "../assets/heroimage.png";
// import heroBg from "../assets/herobg.png";

// const benefits = [
//   { icon: Factory, label: "Manufacturing Opportunities" },
//   { icon: Truck, label: "Distributor Network" },
//   { icon: Store, label: "Franchise & Retail Support" },
// ];

// function Hero() {
//   const reduceMotion = useReducedMotion();

//   const reveal = {
//     hidden: {
//       opacity: 0,
//       y: reduceMotion ? 0 : 24,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.7,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       className="hero"
//       id="home"
//       style={{ "--hero-bg-image": `url(${heroBg})` }}
//     >
//       <div className="hero-background" aria-hidden="true" />
//       <div className="hero-background-tint" aria-hidden="true" />

//       <div className="hero-container">
//         {/* LEFT: HERO CONTENT */}
//         <motion.div
//           className="hero-copy"
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: {},
//             visible: {
//               transition: {
//                 staggerChildren: reduceMotion ? 0 : 0.13,
//               },
//             },
//           }}
//         >
//           <motion.div className="hero-eyebrow" variants={reveal}>
//             <span className="hero-eyebrow-dot" />
//             YOUR PARTNER IN THE GOLI SODA BUSINESS
//           </motion.div>

//           <motion.h1 variants={reveal}>
//             Build Your
//             <br />
//             <span className="hero-red-text">Goli Soda</span> Business.
//             <br />
//             From Your First
//             <br />
//             <span className="hero-red-text hero-underline">
//               Bottle to Growth.
//             </span>
//           </motion.h1>

//           <motion.p
//             className="hero-description"
//             variants={reveal}
//           >
//             Turn the timeless taste of Goli Soda into a business
//             opportunity. Explore manufacturing, distribution and
//             franchise models with guidance on setup, raw materials,
//             branding, operations and market growth.
//           </motion.p>

//           {/* CTA BUTTONS */}
//           <motion.div className="hero-actions" variants={reveal}>
//             <a href="#models" className="hero-btn hero-btn-primary">
//               Explore Business Models
//               <ArrowRight size={19} />
//             </a>

//             <a href="#contact" className="hero-btn hero-btn-secondary">
//               Become a Business Partner
//             </a>
//           </motion.div>

//           {/* BUSINESS OPPORTUNITIES */}
//           <motion.div
//             className="hero-benefits"
//             variants={reveal}
//           >
//             {benefits.map(({ icon: Icon, label }) => (
//               <div className="hero-benefit" key={label}>
//                 <span className="hero-benefit-icon">
//                   <Icon size={20} strokeWidth={1.9} />
//                 </span>
//                 <span>{label}</span>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>

//         {/* RIGHT: CINEMATIC PRODUCT VISUAL */}
//         <motion.div
//           className="hero-visual"
//           initial={{
//             opacity: 0,
//             x: reduceMotion ? 0 : 35,
//             scale: reduceMotion ? 1 : 0.96,
//           }}
//           animate={{
//             opacity: 1,
//             x: 0,
//             scale: 1,
//           }}
//           transition={{
//             duration: 0.9,
//             ease: "easeOut",
//             delay: 0.2,
//           }}
//         >
//           <div className="hero-red-orbit" aria-hidden="true" />
//           <div className="hero-image-halo" aria-hidden="true" />

//           {/* FLOATING GOLI SODA BOTTLE */}
//           <motion.div
//             className="hero-product-image"
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     y: [0, -12, 0],
//                     rotate: [0, 1.2, 0],
//                   }
//             }
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <img
//               src={heroimg}
//               alt="Goli Soda glass bottle"
//               fetchPriority="high"
//             />
//           </motion.div>

//           {/* FLOATING BUBBLES */}
//           <span className="hero-bubble hero-bubble-one" aria-hidden="true" />
//           <span className="hero-bubble hero-bubble-two" aria-hidden="true" />
//           <span className="hero-bubble hero-bubble-three" aria-hidden="true" />
//           <span className="hero-bubble hero-bubble-four" aria-hidden="true" />

//           {/* MANUFACTURING CARD */}
//           <motion.div
//             className="hero-floating-card hero-card-manufacturing"
//             animate={reduceMotion ? {} : { y: [0, -7, 0] }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <span className="hero-card-icon">
//               <Factory size={22} />
//             </span>

//             <span>
//               <small>START YOUR OWN</small>
//               <strong>Manufacturing Unit</strong>
//             </span>
//           </motion.div>

//           {/* DISTRIBUTION / GROWTH CARD */}
//           <motion.div
//             className="hero-floating-card hero-card-growth"
//             animate={reduceMotion ? {} : { y: [0, 7, 0] }}
//             transition={{
//               duration: 4.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 0.3,
//             }}
//           >
//             <span className="hero-card-icon">
//               <TrendingUp size={22} />
//             </span>

//             <span>
//               <small>EXPAND YOUR</small>
//               <strong>Business Network</strong>
//             </span>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* SCROLL INDICATOR */}
//       <a href="#about" className="hero-scroll">
//         <span className="hero-scroll-line" />
//         Discover Our Business
//         <ArrowRight size={15} />
//       </a>
//     </section>
//   );
// }

// export default Hero;


import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Factory,
  TrendingUp,
  Store,
  Truck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Hero.css";
import heroimg from "../assets/h1234.png";
import heroBg from "../assets/h123.png";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Factory, label: "Manufacturing" },
  { icon: Truck, label: "Distribution" },
  { icon: Store, label: "Retail & Franchise" },
];

function Hero() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const copyRef = useRef(null);
  const visualRef = useRef(null);
  const bottleRef = useRef(null);
  const backgroundRef = useRef(null);
  const progressRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=170%",
          scrub: 1,
          pin: sceneRef.current,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Scene opening: headline moves out of focus.
      timeline.to(
        copyRef.current,
        {
          yPercent: -30,
          opacity: 0,
          scale: 0.94,
          ease: "none",
          duration: 1,
        },
        0
      );

      // Product bottle becomes the visual centre.
      timeline.to(
        bottleRef.current,
        {
          scale: 1.42,
          xPercent: -12,
          yPercent: -5,
          rotate: -4,
          ease: "none",
          duration: 1.4,
        },
        0
      );

      // Background parallax.
      timeline.to(
        backgroundRef.current,
        {
          scale: 1.2,
          yPercent: 8,
          ease: "none",
          duration: 1.4,
        },
        0
      );

      // Opportunity cards disappear as the scene evolves.
      timeline.to(
        ".hero-floating-card",
        {
          y: -45,
          opacity: 0,
          scale: 0.85,
          stagger: 0.08,
          ease: "none",
          duration: 0.65,
        },
        0.15
      );

      // Bubbles move upward.
      timeline.to(
        ".hero-bubble",
        {
          y: -110,
          opacity: 0,
          stagger: 0.08,
          ease: "none",
          duration: 1,
        },
        0
      );

      // Closing message enters.
      timeline.fromTo(
        ".hero-scroll-story",
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "none",
          duration: 0.7,
        },
        0.85
      );

      // Vertical scroll progress.
      gsap.to(progressRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=170%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="hero-story-section"
      id="home"
      style={{
        "--hero-bg-image": `url("${heroBg}")`,
      }}
    >
      <div ref={sceneRef} className="hero">

        {/* Background layers */}
        <div
          ref={backgroundRef}
          className="hero-background"
          aria-hidden="true"
        />
        <div className="hero-background-tint" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        {/* Vertical storytelling progress */}
        <div className="hero-story-progress" aria-hidden="true">
          <span className="hero-progress-track" />
          <span
            ref={progressRef}
            className="hero-progress-fill"
          />
          <span className="hero-progress-label">SCROLL TO EXPLORE</span>
        </div>

        <div className="hero-container">

          {/* Left: editorial content */}
          <motion.div
            ref={copyRef}
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.14,
                  delayChildren: 0.2,
                },
              },
            }}
          >
            <motion.div
              className="hero-eyebrow"
              variants={reveal}
            >
              <span className="hero-eyebrow-dot" />
              YOUR PARTNER IN THE GOLI SODA BUSINESS
            </motion.div>

            <motion.h1 variants={reveal}>
              Build Your
              <br />
              <span className="hero-red-text">Goli Soda</span> Business.
              <br />
              From Your First
              <br />
              <span className="hero-red-text hero-underline">
                Bottle to Growth.
              </span>
            </motion.h1>

            <motion.p
              className="hero-description"
              variants={reveal}
            >
              Turn the timeless taste of Goli Soda into a business
              opportunity. Explore manufacturing, distribution,
              retail, franchise and private-label opportunities
              with practical business guidance.
            </motion.p>

            <motion.div
              className="hero-actions"
              variants={reveal}
            >
              <a href="#models" className="hero-btn hero-btn-primary">
                Explore Business Models
                <ArrowRight size={19} />
              </a>

              <a href="#contact" className="hero-btn hero-btn-secondary">
                Become a Business Partner
              </a>
            </motion.div>

            <motion.div
              className="hero-benefits"
              variants={reveal}
            >
              {benefits.map(({ icon: Icon, label }) => (
                <div className="hero-benefit" key={label}>
                  <span className="hero-benefit-icon">
                    <Icon size={19} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: cinematic bottle */}
          <div ref={visualRef} className="hero-visual">

            <div className="hero-red-orbit" />
            <div className="hero-image-halo" />

            <div
              ref={bottleRef}
              className="hero-product-image"
            >
              <img
                src={heroimg}
                alt="Goli Soda glass bottle"
                fetchPriority="high"
              />
            </div>

            {/* Bubbles */}
            <span className="hero-bubble hero-bubble-one" />
            <span className="hero-bubble hero-bubble-two" />
            <span className="hero-bubble hero-bubble-three" />
            <span className="hero-bubble hero-bubble-four" />

            {/* Floating business cards */}
            <motion.div
              className="hero-floating-card hero-card-manufacturing"
              animate={
                reduceMotion ? {} : { y: [0, -9, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="hero-card-icon">
                <Factory size={22} />
              </span>
              <span>
                <small>BUILD YOUR OWN</small>
                <strong>Manufacturing Unit</strong>
              </span>
            </motion.div>

            <motion.div
              className="hero-floating-card hero-card-growth"
              animate={
                reduceMotion ? {} : { y: [0, 9, 0] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="hero-card-icon">
                <TrendingUp size={22} />
              </span>
              <span>
                <small>EXPAND YOUR</small>
                <strong>Business Network</strong>
              </span>
            </motion.div>
          </div>
        </div>

        {/* Scroll-controlled closing message */}
        <div className="hero-scroll-story">
          <span className="hero-story-eyebrow">
            A TRADITIONAL DRINK. A MODERN BUSINESS.
          </span>

          <h2>
            Your Next Business
            <br />
            <span>Begins Here.</span>
          </h2>

          <p>
            Manufacturing. Distribution. Retail. Multiple ways
            to explore the Goli Soda business.
          </p>

          <a href="#models" className="hero-story-link">
            Discover the Opportunities
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Scroll cue */}
        <a href="#about" className="hero-scroll">
          <span className="hero-scroll-mouse">
            <span />
          </span>
          Scroll to Discover
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
