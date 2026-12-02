
// // // // import { motion } from "framer-motion";
// // // // import {
// // // //   ArrowRight,
// // // //   ArrowUpRight,
// // // //   MessageCircle,
// // // //   CheckCircle2,
// // // //   Sparkles,
// // // // } from "lucide-react";

// // // // import "./CTASection.css";

// // // // const benefits = [
// // // //   "Discuss your business goals",
// // // //   "Explore suitable business models",
// // // //   "Plan your next steps",
// // // // ];

// // // // function CTASection() {
// // // //   return (
// // // //     <section className="cta-section" id="business-enquiry">
// // // //       {/* Background Effects */}
// // // //       <div className="cta-orb cta-orb-one" />
// // // //       <div className="cta-orb cta-orb-two" />
// // // //       <div className="cta-grid" />

// // // //       <div className="cta-container">
// // // //         <motion.div
// // // //           className="cta-content"
// // // //           initial={{ opacity: 0, y: 30 }}
// // // //           whileInView={{ opacity: 1, y: 0 }}
// // // //           viewport={{ once: true }}
// // // //           transition={{ duration: 0.7 }}
// // // //         >
// // // //           <span className="cta-eyebrow">
// // // //             <Sparkles size={15} />
// // // //             YOUR BUSINESS JOURNEY STARTS HERE
// // // //           </span>

// // // //           <h2>
// // // //             Have a Vision?
// // // //             <br />
// // // //             <span>Let's Build Your Business.</span>
// // // //           </h2>

// // // //           <p className="cta-description">
// // // //             Whether you want to start manufacturing, develop a distribution
// // // //             network, explore a franchise, or launch a beverage brand,
// // // //             let's discuss your goals and identify the right next steps.
// // // //           </p>

// // // //           <div className="cta-benefits">
// // // //             {benefits.map((benefit) => (
// // // //               <div className="cta-benefit" key={benefit}>
// // // //                 <CheckCircle2 size={18} />
// // // //                 <span>{benefit}</span>
// // // //               </div>
// // // //             ))}
// // // //           </div>

// // // //           <div className="cta-actions">
// // // //             <a href="#contact" className="cta-primary">
// // // //               Discuss Your Opportunity
// // // //               <ArrowRight size={19} />
// // // //             </a>

// // // //             <a href="#contact" className="cta-secondary">
// // // //               <MessageCircle size={18} />
// // // //               Get in Touch
// // // //               <ArrowUpRight size={16} />
// // // //             </a>
// // // //           </div>

// // // //           <div className="cta-note">
// // // //             <span className="cta-note-dot" />
// // // //             Every business journey begins with a conversation.
// // // //           </div>
// // // //         </motion.div>

// // // //         {/* Right Visual Card */}
// // // //         <motion.div
// // // //           className="cta-visual"
// // // //           initial={{ opacity: 0, x: 30 }}
// // // //           whileInView={{ opacity: 1, x: 0 }}
// // // //           viewport={{ once: true }}
// // // //           transition={{ duration: 0.7, delay: 0.15 }}
// // // //         >
// // // //           <div className="cta-visual-card">
// // // //             <div className="cta-visual-top">
// // // //               <span className="cta-visual-icon">
// // // //                 <MessageCircle size={24} />
// // // //               </span>

// // // //               <span className="cta-visual-status">
// // // //                 BUSINESS CONSULTANCY
// // // //               </span>
// // // //             </div>

// // // //             <span className="cta-visual-label">LET'S TALK BUSINESS</span>

// // // //             <h3>
// // // //               Your Idea.
// // // //               <br />
// // // //               Your Market.
// // // //               <br />
// // // //               <span>Your Next Chapter.</span>
// // // //             </h3>

// // // //             <div className="cta-visual-divider" />

// // // //             <div className="cta-visual-footer">
// // // //               <div>
// // // //                 <span>CONSULTANCY FOCUS</span>
// // // //                 <strong>Plan. Build. Grow.</strong>
// // // //               </div>

// // // //               <ArrowUpRight size={25} />
// // // //             </div>
// // // //           </div>

// // // //           <span className="cta-decoration cta-decoration-one" />
// // // //           <span className="cta-decoration cta-decoration-two" />
// // // //         </motion.div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // // export default CTASection;



// // // import { motion, useReducedMotion } from "framer-motion";
// // // import {
// // //   ArrowUpRight,
// // //   MessageCircle,
// // //   CheckCircle2,
// // //   Sparkles,
// // // } from "lucide-react";

// // // import "./CTASection.css";
// // // import ctaBg from "../assets/herobg.png";

// // // const benefits = [
// // //   "Discuss your business goals",
// // //   "Explore suitable business models",
// // //   "Plan your next steps",
// // // ];

// // // function CTASection() {
// // //   const reduceMotion = useReducedMotion();

// // //   return (
// // //     <section
// // //       className="cta-section"
// // //       id="business-enquiry"
// // //       style={{
// // //         "--cta-bg-image": `url("${ctaBg}")`,
// // //       }}
// // //     >
// // //       {/* Background layers */}
// // //       <div className="cta-background" aria-hidden="true" />
// // //       <div className="cta-background-overlay" aria-hidden="true" />

// // //       <div className="cta-container">
// // //         {/* Left content */}
// // //         <motion.div
// // //           className="cta-content"
// // //           initial={{
// // //             opacity: 0,
// // //             x: reduceMotion ? 0 : -30,
// // //           }}
// // //           whileInView={{ opacity: 1, x: 0 }}
// // //           viewport={{ once: true, amount: 0.2 }}
// // //           transition={{ duration: 0.7, ease: "easeOut" }}
// // //         >
// // //           <span className="cta-eyebrow">
// // //             <span className="cta-eyebrow-icon">
// // //               <Sparkles size={15} />
// // //             </span>
// // //             YOUR BUSINESS JOURNEY STARTS HERE
// // //           </span>

// // //           <h2>
// // //             Have a Vision?
// // //             <br />
// // //             <span>Let's Build Your Business.</span>
// // //           </h2>

// // //           <div className="cta-heading-underline" />

// // //           <p className="cta-description">
// // //             Whether you want to start manufacturing, develop a distribution
// // //             network, explore a franchise, or launch a beverage brand,
// // //             let's discuss your goals and identify the right next steps.
// // //           </p>

// // //           <div className="cta-benefits">
// // //             {benefits.map((benefit, index) => (
// // //               <motion.div
// // //                 className="cta-benefit"
// // //                 key={benefit}
// // //                 initial={{
// // //                   opacity: 0,
// // //                   y: reduceMotion ? 0 : 12,
// // //                 }}
// // //                 whileInView={{ opacity: 1, y: 0 }}
// // //                 viewport={{ once: true }}
// // //                 transition={{
// // //                   duration: 0.4,
// // //                   delay: reduceMotion ? 0 : index * 0.1,
// // //                 }}
// // //               >
// // //                 <span className="cta-benefit-icon">
// // //                   <CheckCircle2 size={17} />
// // //                 </span>
// // //                 <span>{benefit}</span>
// // //               </motion.div>
// // //             ))}
// // //           </div>

// // //           <div className="cta-actions">
// // //             <a href="#contact" className="cta-primary">
// // //               Discuss Your Opportunity
// // //               <ArrowUpRight size={19} />
// // //             </a>

// // //             <a href="#contact" className="cta-secondary">
// // //               <MessageCircle size={18} />
// // //               Get in Touch
// // //               <ArrowUpRight size={16} />
// // //             </a>
// // //           </div>

// // //           <div className="cta-note">
// // //             <span className="cta-note-dot" />
// // //             Every business journey begins with a conversation.
// // //           </div>
// // //         </motion.div>

// // //         {/* Right-side cinematic product visual */}
// // //         <motion.div
// // //           className="cta-visual"
// // //           initial={{
// // //             opacity: 0,
// // //             x: reduceMotion ? 0 : 30,
// // //             scale: reduceMotion ? 1 : 0.96,
// // //           }}
// // //           whileInView={{ opacity: 1, x: 0, scale: 1 }}
// // //           viewport={{ once: true, amount: 0.15 }}
// // //           transition={{ duration: 0.8, delay: 0.1 }}
// // //         >
// // //           <div className="cta-visual-glow" />

// // //           <motion.div
// // //             className="cta-product-art"
// // //             animate={
// // //               reduceMotion
// // //                 ? {}
// // //                 : { y: [0, -9, 0], rotate: [0, 0.5, 0] }
// // //             }
// // //             transition={{
// // //               duration: 5,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //             }}
// // //           >
// // //             <img src={ctaBg} alt="" />
// // //           </motion.div>

// // //           {/* Glass consultancy card */}
// // //           <motion.div
// // //             className="cta-visual-card"
// // //             initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
// // //             whileInView={{ opacity: 1, y: 0 }}
// // //             viewport={{ once: true }}
// // //             transition={{ duration: 0.6, delay: 0.35 }}
// // //           >
// // //             <div className="cta-visual-top">
// // //               <span className="cta-visual-icon">
// // //                 <MessageCircle size={23} />
// // //               </span>

// // //               <span className="cta-visual-status">
// // //                 BUSINESS CONSULTANCY
// // //               </span>
// // //             </div>

// // //             <span className="cta-visual-label">
// // //               LET'S TALK BUSINESS
// // //             </span>

// // //             <h3>
// // //               Your Idea.
// // //               <br />
// // //               Your Market.
// // //               <br />
// // //               <span>Your Next Chapter.</span>
// // //             </h3>

// // //             <div className="cta-visual-divider" />

// // //             <div className="cta-visual-footer">
// // //               <div>
// // //                 <span>CONSULTANCY FOCUS</span>
// // //                 <strong>Plan. Build. Grow.</strong>
// // //               </div>

// // //               <span className="cta-visual-arrow">
// // //                 <ArrowUpRight size={24} />
// // //               </span>
// // //             </div>
// // //           </motion.div>

// // //           <span className="cta-decoration cta-decoration-one" />
// // //           <span className="cta-decoration cta-decoration-two" />
// // //         </motion.div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default CTASection;



// // // import { motion, useReducedMotion } from "framer-motion";
// // // import {
// // //   ArrowUpRight,
// // //   MessageCircle,
// // //   CheckCircle2,
// // //   Sparkles,
// // //   Factory,
// // //   Truck,
// // //   Store,
// // // } from "lucide-react";

// // // import "./CTASection.css";
// // // import ctaBg from "../assets/herobg.png";

// // // const benefits = [
// // //   "Explore manufacturing and production opportunities",
// // //   "Understand distribution and retail business models",
// // //   "Discuss setup requirements and growth possibilities",
// // // ];

// // // function CTASection() {
// // //   const reduceMotion = useReducedMotion();

// // //   const reveal = {
// // //     hidden: {
// // //       opacity: 0,
// // //       y: reduceMotion ? 0 : 22,
// // //     },
// // //     visible: {
// // //       opacity: 1,
// // //       y: 0,
// // //       transition: {
// // //         duration: 0.65,
// // //         ease: [0.22, 1, 0.36, 1],
// // //       },
// // //     },
// // //   };

// // //   return (
// // //     <section
// // //       className="cta-section"
// // //       id="business-enquiry"
// // //       style={{
// // //         "--cta-bg-image": `url("${ctaBg}")`,
// // //       }}
// // //     >
// // //       {/* Cinematic background */}
// // //       <div className="cta-background" aria-hidden="true" />
// // //       <div className="cta-background-overlay" aria-hidden="true" />

// // //       <div className="cta-container">

// // //         {/* Left content */}
// // //         <motion.div
// // //           className="cta-content"
// // //           initial="hidden"
// // //           whileInView="visible"
// // //           viewport={{ once: true, amount: 0.2 }}
// // //           variants={{
// // //             hidden: {},
// // //             visible: {
// // //               transition: {
// // //                 staggerChildren: reduceMotion ? 0 : 0.12,
// // //               },
// // //             },
// // //           }}
// // //         >
// // //           <motion.span
// // //             className="cta-eyebrow"
// // //             variants={reveal}
// // //           >
// // //             <span className="cta-eyebrow-icon">
// // //               <Sparkles size={15} />
// // //             </span>
// // //             LET'S BUILD SOMETHING REFRESHING
// // //           </motion.span>

// // //           <motion.h2 variants={reveal}>
// // //             Ready to Start
// // //             <br />
// // //             <span>Your Goli Soda Business?</span>
// // //           </motion.h2>

// // //           <motion.div
// // //             className="cta-heading-underline"
// // //             variants={reveal}
// // //           />

// // //           <motion.p
// // //             className="cta-description"
// // //             variants={reveal}
// // //           >
// // //             Whether you're planning a manufacturing unit, looking
// // //             to become a distributor, opening a retail outlet or
// // //             exploring a franchise opportunity, let's discuss your
// // //             vision and find the right business direction.
// // //           </motion.p>

// // //           {/* Business opportunity highlights */}
// // //           <motion.div
// // //             className="cta-benefits"
// // //             variants={{
// // //               hidden: {},
// // //               visible: {
// // //                 transition: {
// // //                   staggerChildren: reduceMotion ? 0 : 0.09,
// // //                 },
// // //               },
// // //             }}
// // //           >
// // //             {benefits.map((benefit) => (
// // //               <motion.div
// // //                 className="cta-benefit"
// // //                 key={benefit}
// // //                 variants={reveal}
// // //               >
// // //                 <span className="cta-benefit-icon">
// // //                   <CheckCircle2 size={17} />
// // //                 </span>
// // //                 <span>{benefit}</span>
// // //               </motion.div>
// // //             ))}
// // //           </motion.div>

// // //           {/* Business model indicators */}
// // //           <motion.div
// // //             className="cta-models"
// // //             variants={reveal}
// // //           >
// // //             <span className="cta-model">
// // //               <Factory size={15} />
// // //               Manufacturing
// // //             </span>

// // //             <span className="cta-model">
// // //               <Truck size={15} />
// // //               Distribution
// // //             </span>

// // //             <span className="cta-model">
// // //               <Store size={15} />
// // //               Retail
// // //             </span>
// // //           </motion.div>

// // //           {/* CTA buttons */}
// // //           <motion.div
// // //             className="cta-actions"
// // //             variants={reveal}
// // //           >
// // //             <a href="#contact" className="cta-primary">
// // //               Explore Business Opportunities
// // //               <ArrowUpRight size={19} />
// // //             </a>

// // //             <a href="#contact" className="cta-secondary">
// // //               <MessageCircle size={18} />
// // //               Talk to Our Team
// // //               <ArrowUpRight size={16} />
// // //             </a>
// // //           </motion.div>

// // //           <motion.div
// // //             className="cta-note"
// // //             variants={reveal}
// // //           >
// // //             <span className="cta-note-dot" />
// // //             Your next business opportunity starts with a conversation.
// // //           </motion.div>
// // //         </motion.div>

// // //         {/* Right cinematic visual */}
// // //         <motion.div
// // //           className="cta-visual"
// // //           initial={{
// // //             opacity: 0,
// // //             x: reduceMotion ? 0 : 45,
// // //             scale: reduceMotion ? 1 : 0.94,
// // //           }}
// // //           whileInView={{
// // //             opacity: 1,
// // //             x: 0,
// // //             scale: 1,
// // //           }}
// // //           viewport={{ once: true, amount: 0.15 }}
// // //           transition={{
// // //             duration: 0.9,
// // //             ease: [0.22, 1, 0.36, 1],
// // //           }}
// // //         >
// // //           <div className="cta-visual-glow" />

// // //           {/* Product artwork */}
// // //           <motion.div
// // //             className="cta-product-art"
// // //             animate={
// // //               reduceMotion
// // //                 ? {}
// // //                 : {
// // //                     y: [0, -12, 0],
// // //                     rotate: [0, 1, 0],
// // //                   }
// // //             }
// // //             transition={{
// // //               duration: 5,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //             }}
// // //           >
// // //             <img
// // //               src={ctaBg}
// // //               alt=""
// // //               aria-hidden="true"
// // //             />
// // //           </motion.div>

// // //           {/* Glass consultancy card */}
// // //           <motion.div
// // //             className="cta-visual-card"
// // //             initial={{
// // //               opacity: 0,
// // //               y: reduceMotion ? 0 : 25,
// // //             }}
// // //             whileInView={{
// // //               opacity: 1,
// // //               y: 0,
// // //             }}
// // //             viewport={{ once: true }}
// // //             transition={{
// // //               duration: 0.7,
// // //               delay: 0.25,
// // //             }}
// // //           >
// // //             <div className="cta-visual-top">
// // //               <span className="cta-visual-icon">
// // //                 <MessageCircle size={23} />
// // //               </span>

// // //               <span className="cta-visual-status">
// // //                 BUSINESS CONSULTANCY
// // //               </span>
// // //             </div>

// // //             <span className="cta-visual-label">
// // //               YOUR NEXT CHAPTER
// // //             </span>

// // //             <h3>
// // //               Your Vision.
// // //               <br />
// // //               Your Business.
// // //               <br />
// // //               <span>Your Goli Soda Journey.</span>
// // //             </h3>

// // //             <div className="cta-visual-divider" />

// // //             <div className="cta-visual-footer">
// // //               <div>
// // //                 <span>LET'S BUILD TOGETHER</span>
// // //                 <strong>Explore. Plan. Grow.</strong>
// // //               </div>

// // //               <span className="cta-visual-arrow">
// // //                 <ArrowUpRight size={24} />
// // //               </span>
// // //             </div>
// // //           </motion.div>

// // //           {/* Decorative elements */}
// // //           <motion.span
// // //             className="cta-decoration cta-decoration-one"
// // //             animate={
// // //               reduceMotion
// // //                 ? {}
// // //                 : { y: [0, -12, 0], rotate: [0, 12, 0] }
// // //             }
// // //             transition={{
// // //               duration: 4,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //             }}
// // //           />

// // //           <motion.span
// // //             className="cta-decoration cta-decoration-two"
// // //             animate={
// // //               reduceMotion
// // //                 ? {}
// // //                 : { y: [0, 12, 0], rotate: [0, -10, 0] }
// // //             }
// // //             transition={{
// // //               duration: 5,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //             }}
// // //           />
// // //         </motion.div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default CTASection;

// // import { useLayoutEffect, useRef } from "react";
// // import { useReducedMotion } from "framer-motion";
// // import {
// //   ArrowUpRight,
// //   MessageCircle,
// //   CheckCircle2,
// //   Sparkles,
// //   Factory,
// //   Truck,
// //   Store,
// // } from "lucide-react";

// // import gsap from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";

// // import "./CTASection.css";
// // import ctaBg from "../assets/herobg.png";

// // gsap.registerPlugin(ScrollTrigger);

// // const benefits = [
// //   "Explore manufacturing and production opportunities",
// //   "Understand distribution and retail business models",
// //   "Discuss setup requirements and growth possibilities",
// // ];

// // const businessModels = [
// //   { label: "Manufacturing", icon: Factory },
// //   { label: "Distribution", icon: Truck },
// //   { label: "Retail", icon: Store },
// // ];

// // function CTASection() {
// //   const sectionRef = useRef(null);
// //   const sceneRef = useRef(null);
// //   const contentRef = useRef(null);
// //   const visualRef = useRef(null);
// //   const bottleRef = useRef(null);
// //   const cardRef = useRef(null);
// //   const headingRef = useRef(null);
// //   const benefitsRef = useRef(null);
// //   const modelsRef = useRef(null);
// //   const actionsRef = useRef(null);
// //   const noteRef = useRef(null);
// //   const progressRef = useRef(null);

// //   const reduceMotion = useReducedMotion();

// //   useLayoutEffect(() => {
// //     const section = sectionRef.current;
// //     const scene = sceneRef.current;

// //     if (!section || !scene || reduceMotion) return;

// //     const mm = gsap.matchMedia();

// //     // DESKTOP CINEMATIC SCROLL STORY
// //     mm.add("(min-width: 901px)", () => {
// //       const ctx = gsap.context(() => {
// //         const headingItems =
// //           headingRef.current.querySelectorAll(
// //             ".cta-eyebrow, h2, .cta-heading-underline, .cta-description"
// //           );

// //         const benefitItems =
// //           benefitsRef.current.querySelectorAll(".cta-benefit");

// //         const modelItems =
// //           modelsRef.current.querySelectorAll(".cta-model");

// //         const buttons =
// //           actionsRef.current.querySelectorAll("a");

// //         gsap.set(headingItems, {
// //           autoAlpha: 0,
// //           y: 45,
// //         });

// //         gsap.set(benefitItems, {
// //           autoAlpha: 0,
// //           x: -35,
// //         });

// //         gsap.set(modelItems, {
// //           autoAlpha: 0,
// //           y: 25,
// //         });

// //         gsap.set(buttons, {
// //           autoAlpha: 0,
// //           y: 30,
// //           scale: 0.94,
// //         });

// //         gsap.set(noteRef.current, {
// //           autoAlpha: 0,
// //           y: 20,
// //         });

// //         gsap.set(visualRef.current, {
// //           autoAlpha: 0,
// //           x: 100,
// //           scale: 0.85,
// //           rotateY: -12,
// //           transformPerspective: 1200,
// //         });

// //         gsap.set(bottleRef.current, {
// //           scale: 1.35,
// //           y: 80,
// //           rotate: -8,
// //         });

// //         gsap.set(cardRef.current, {
// //           autoAlpha: 0,
// //           x: 90,
// //           y: 50,
// //           rotateY: -15,
// //           scale: 0.85,
// //           transformPerspective: 1000,
// //         });

// //         const timeline = gsap.timeline({
// //           scrollTrigger: {
// //             trigger: section,
// //             start: "top top",
// //             end: "+=2200",
// //             scrub: 1,
// //             pin: scene,
// //             anticipatePin: 1,
// //             invalidateOnRefresh: true,
// //           },
// //         });

// //         // 01 — Headline introduction
// //         timeline.to(headingItems, {
// //           autoAlpha: 1,
// //           y: 0,
// //           stagger: 0.16,
// //           duration: 1,
// //           ease: "power3.out",
// //         });

// //         // 02 — Product artwork enters
// //         timeline.to(
// //           visualRef.current,
// //           {
// //             autoAlpha: 1,
// //             x: 0,
// //             scale: 1,
// //             rotateY: 0,
// //             duration: 1.2,
// //             ease: "power3.out",
// //           },
// //           0.25
// //         );

// //         timeline.to(
// //           bottleRef.current,
// //           {
// //             scale: 1,
// //             y: 0,
// //             rotate: 0,
// //             duration: 1.4,
// //             ease: "power2.out",
// //           },
// //           0.35
// //         );

// //         // 03 — Floating consultancy card
// //         timeline.to(
// //           cardRef.current,
// //           {
// //             autoAlpha: 1,
// //             x: 0,
// //             y: 0,
// //             rotateY: 0,
// //             scale: 1,
// //             duration: 1,
// //             ease: "back.out(1.2)",
// //           },
// //           1
// //         );

// //         // 04 — Business benefits
// //         timeline.to(
// //           benefitItems,
// //           {
// //             autoAlpha: 1,
// //             x: 0,
// //             stagger: 0.16,
// //             duration: 0.65,
// //             ease: "power3.out",
// //           },
// //           1.5
// //         );

// //         // 05 — Business model chips
// //         timeline.to(
// //           modelItems,
// //           {
// //             autoAlpha: 1,
// //             y: 0,
// //             stagger: 0.12,
// //             duration: 0.55,
// //             ease: "power2.out",
// //           },
// //           2.2
// //         );

// //         // 06 — Final CTA buttons
// //         timeline.to(
// //           buttons,
// //           {
// //             autoAlpha: 1,
// //             y: 0,
// //             scale: 1,
// //             stagger: 0.15,
// //             duration: 0.7,
// //             ease: "back.out(1.3)",
// //           },
// //           2.8
// //         );

// //         // 07 — Closing message
// //         timeline.to(
// //           noteRef.current,
// //           {
// //             autoAlpha: 1,
// //             y: 0,
// //             duration: 0.6,
// //             ease: "power2.out",
// //           },
// //           3.5
// //         );

// //         // Scroll progress
// //         timeline.to(
// //           progressRef.current,
// //           {
// //             scaleX: 1,
// //             duration: 4.1,
// //             ease: "none",
// //           },
// //           0
// //         );

// //         // Subtle cinematic background parallax
// //         gsap.to(".cta-background", {
// //           scale: 1.18,
// //           yPercent: 4,
// //           ease: "none",
// //           scrollTrigger: {
// //             trigger: section,
// //             start: "top top",
// //             end: "+=2200",
// //             scrub: 1,
// //           },
// //         });

// //         // Decorative orbit movement
// //         gsap.to(".cta-orbit-one", {
// //           rotate: 35,
// //           scale: 1.18,
// //           ease: "none",
// //           scrollTrigger: {
// //             trigger: section,
// //             start: "top top",
// //             end: "+=2200",
// //             scrub: 1,
// //           },
// //         });

// //       }, section);

// //       return () => ctx.revert();
// //     });

// //     // MOBILE — NATURAL SCROLL REVEALS
// //     mm.add("(max-width: 900px)", () => {
// //       const ctx = gsap.context(() => {
// //         const revealItems = section.querySelectorAll(
// //           ".cta-eyebrow, .cta-content h2, .cta-heading-underline, .cta-description, .cta-benefit, .cta-model, .cta-actions, .cta-note, .cta-visual"
// //         );

// //         gsap.fromTo(
// //           revealItems,
// //           {
// //             autoAlpha: 0,
// //             y: 30,
// //           },
// //           {
// //             autoAlpha: 1,
// //             y: 0,
// //             duration: 0.75,
// //             stagger: 0.09,
// //             ease: "power3.out",
// //             scrollTrigger: {
// //               trigger: section,
// //               start: "top 80%",
// //               once: true,
// //             },
// //           }
// //         );
// //       }, section);

// //       return () => ctx.revert();
// //     });

// //     return () => mm.revert();
// //   }, [reduceMotion]);

// //   return (
// //     <section
// //       ref={sectionRef}
// //       className="cta-section"
// //       id="business-enquiry"
// //       style={{
// //         "--cta-bg-image": `url("${ctaBg}")`,
// //       }}
// //     >
// //       <div ref={sceneRef} className="cta-scene">

// //         {/* BACKGROUND */}
// //         <div className="cta-background" aria-hidden="true" />
// //         <div className="cta-background-overlay" aria-hidden="true" />
// //         <div className="cta-grain" aria-hidden="true" />

// //         {/* TOP PROGRESS */}
// //         <div className="cta-progress">
// //           <span ref={progressRef} />
// //         </div>

// //         {/* MAIN CONTENT */}
// //         <div className="cta-container">

// //           {/* LEFT SIDE */}
// //           <div ref={contentRef} className="cta-content">

// //             <div ref={headingRef} className="cta-heading-group">

// //               <span className="cta-eyebrow">
// //                 <span className="cta-eyebrow-icon">
// //                   <Sparkles size={16} />
// //                 </span>
// //                 LET'S BUILD SOMETHING REFRESHING
// //               </span>

// //               <h2>
// //                 Ready to Start
// //                 <br />
// //                 <span>
// //                   Your Goli Soda
// //                   <br />
// //                   Business?
// //                 </span>
// //               </h2>

// //               <div className="cta-heading-underline" />

// //               <p className="cta-description">
// //                 Whether you're planning a manufacturing unit,
// //                 looking to become a distributor, opening a retail
// //                 outlet or exploring a franchise opportunity,
// //                 let's discuss your vision and find the right
// //                 business direction.
// //               </p>

// //             </div>

// //             {/* BENEFITS */}
// //             <div
// //               ref={benefitsRef}
// //               className="cta-benefits"
// //             >
// //               {benefits.map((benefit, index) => (
// //                 <div
// //                   className="cta-benefit"
// //                   key={benefit}
// //                 >
// //                   <span className="cta-benefit-icon">
// //                     <CheckCircle2 size={17} />
// //                   </span>

// //                   <span>{benefit}</span>
// //                 </div>
// //               ))}
// //             </div>

// //             {/* BUSINESS MODELS */}
// //             <div
// //               ref={modelsRef}
// //               className="cta-models"
// //             >
// //               {businessModels.map(({ label, icon: Icon }) => (
// //                 <span className="cta-model" key={label}>
// //                   <Icon size={16} />
// //                   {label}
// //                 </span>
// //               ))}
// //             </div>

// //             {/* ACTION BUTTONS */}
// //             <div
// //               ref={actionsRef}
// //               className="cta-actions"
// //             >
// //               <a href="#contact" className="cta-primary">
// //                 Explore Business Opportunities
// //                 <ArrowUpRight size={19} />
// //               </a>

// //               <a href="#contact" className="cta-secondary">
// //                 <MessageCircle size={18} />
// //                 Talk to Our Team
// //                 <ArrowUpRight size={16} />
// //               </a>
// //             </div>

// //             {/* CLOSING NOTE */}
// //             <div
// //               ref={noteRef}
// //               className="cta-note"
// //             >
// //               <span className="cta-note-dot" />
// //               Your next business opportunity starts with a conversation.
// //             </div>

// //           </div>

// //           {/* RIGHT CINEMATIC VISUAL */}
// //           <div
// //             ref={visualRef}
// //             className="cta-visual"
// //           >

// //             <div className="cta-visual-glow" />

// //             {/* PRODUCT ARTWORK */}
// //             <div
// //               ref={bottleRef}
// //               className="cta-product-art"
// //             >
// //               <img
// //                 src={ctaBg}
// //                 alt=""
// //                 aria-hidden="true"
// //               />
// //             </div>

// //             {/* DECORATIVE ORBITS */}
// //             <span className="cta-orbit cta-orbit-one" />
// //             <span className="cta-orbit cta-orbit-two" />

// //             {/* FLOATING CONSULTANCY CARD */}
// //             <div
// //               ref={cardRef}
// //               className="cta-visual-card"
// //             >

// //               <div className="cta-visual-top">
// //                 <span className="cta-visual-icon">
// //                   <MessageCircle size={23} />
// //                 </span>

// //                 <span className="cta-visual-status">
// //                   BUSINESS CONSULTANCY
// //                 </span>
// //               </div>

// //               <span className="cta-visual-label">
// //                 YOUR NEXT CHAPTER
// //               </span>

// //               <h3>
// //                 Your Vision.
// //                 <br />
// //                 Your Business.
// //                 <br />
// //                 <span>
// //                   Your Goli Soda Journey.
// //                 </span>
// //               </h3>

// //               <div className="cta-visual-divider" />

// //               <div className="cta-visual-footer">
// //                 <div>
// //                   <span>LET'S BUILD TOGETHER</span>
// //                   <strong>Explore. Plan. Grow.</strong>
// //                 </div>

// //                 <span className="cta-visual-arrow">
// //                   <ArrowUpRight size={24} />
// //                 </span>
// //               </div>

// //             </div>

// //             {/* DECORATIVE ELEMENTS */}
// //             <span className="cta-decoration cta-decoration-one" />
// //             <span className="cta-decoration cta-decoration-two" />

// //           </div>
// //         </div>

// //         {/* BOTTOM BRAND FOOTER */}
// //         <div className="cta-scene-footer">
// //           <span>GOLI SODA BUSINESS CONSULTANCY</span>
// //           <span className="cta-footer-line" />
// //           <span>THE NEXT CHAPTER STARTS HERE</span>
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }

// // export default CTASection;




// import { useLayoutEffect, useRef } from "react";
// import { useReducedMotion } from "framer-motion";
// import {
//   ArrowUpRight,
//   MessageCircle,
//   CheckCircle2,
//   Sparkles,
//   Factory,
//   Truck,
//   Store,
// } from "lucide-react";

// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import "./CTASection.css";
// import ctaBg from "../assets/herobg.png";

// gsap.registerPlugin(ScrollTrigger);

// const benefits = [
//   "Explore manufacturing and production opportunities",
//   "Understand distribution and retail business models",
//   "Discuss setup requirements and growth possibilities",
// ];

// const businessModels = [
//   { label: "Manufacturing", icon: Factory },
//   { label: "Distribution", icon: Truck },
//   { label: "Retail", icon: Store },
// ];

// function CTASection() {
//   const sectionRef = useRef(null);
//   const sceneRef = useRef(null);
//   const contentRef = useRef(null);
//   const visualRef = useRef(null);
//   const bottleRef = useRef(null);
//   const cardRef = useRef(null);
//   const headingRef = useRef(null);
//   const benefitsRef = useRef(null);
//   const modelsRef = useRef(null);
//   const actionsRef = useRef(null);
//   const noteRef = useRef(null);
//   const progressRef = useRef(null);

//   const reduceMotion = useReducedMotion();

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const scene = sceneRef.current;

//     if (!section || !scene || reduceMotion) return;

//     const mm = gsap.matchMedia();

//     // DESKTOP CINEMATIC SCROLL STORY
//     mm.add("(min-width: 901px)", () => {
//       const ctx = gsap.context(() => {
//         const headingItems =
//           headingRef.current.querySelectorAll(
//             ".cta-eyebrow, h2, .cta-heading-underline, .cta-description"
//           );

//         const benefitItems =
//           benefitsRef.current.querySelectorAll(".cta-benefit");

//         const modelItems =
//           modelsRef.current.querySelectorAll(".cta-model");

//         const buttons =
//           actionsRef.current.querySelectorAll("a");

//         gsap.set(headingItems, {
//           autoAlpha: 0,
//           y: 45,
//         });

//         gsap.set(benefitItems, {
//           autoAlpha: 0,
//           x: -35,
//         });

//         gsap.set(modelItems, {
//           autoAlpha: 0,
//           y: 25,
//         });

//         gsap.set(buttons, {
//           autoAlpha: 0,
//           y: 30,
//           scale: 0.94,
//         });

//         gsap.set(noteRef.current, {
//           autoAlpha: 0,
//           y: 20,
//         });

//         gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
//         gsap.set(".cta-background", { scale: 1, yPercent: 0, transformOrigin: "center center" });
//         gsap.set(".cta-orbit-one", { rotate: 0, scale: 1, transformOrigin: "center center" });

//         gsap.set(visualRef.current, {
//           autoAlpha: 0,
//           x: 100,
//           scale: 0.85,
//           rotateY: -12,
//           transformPerspective: 1200,
//         });

//         gsap.set(bottleRef.current, {
//           scale: 1.35,
//           y: 80,
//           rotate: -8,
//         });

//         gsap.set(cardRef.current, {
//           autoAlpha: 0,
//           x: 90,
//           y: 50,
//           rotateY: -15,
//           scale: 0.85,
//           transformPerspective: 1000,
//         });

//         // One pinned timeline controls the entire CTA scene. Keeping the
//         // background and orbit inside this timeline avoids competing triggers
//         // when this section follows the pinned Process section.
//         const timeline = gsap.timeline({
//           defaults: { overwrite: "auto" },
//           scrollTrigger: {
//             trigger: section,
//             pin: scene,
//             start: "top top",
//             end: () => `+=${Math.round(window.innerHeight * 2.55)}`,
//             scrub: 0.8,
//             pinSpacing: true,
//             anticipatePin: 1,
//             invalidateOnRefresh: true,
//             refreshPriority: -1,
//             fastScrollEnd: true,
//           },
//         });

//         // 01 — Headline introduction
//         timeline.to(headingItems, {
//           autoAlpha: 1,
//           y: 0,
//           stagger: 0.16,
//           duration: 1,
//           ease: "power3.out",
//         });

//         // 02 — Product artwork enters
//         timeline.to(
//           visualRef.current,
//           {
//             autoAlpha: 1,
//             x: 0,
//             scale: 1,
//             rotateY: 0,
//             duration: 1.2,
//             ease: "power3.out",
//           },
//           0.25
//         );

//         timeline.to(
//           bottleRef.current,
//           {
//             scale: 1,
//             y: 0,
//             rotate: 0,
//             duration: 1.4,
//             ease: "power2.out",
//           },
//           0.35
//         );

//         // 03 — Floating consultancy card
//         timeline.to(
//           cardRef.current,
//           {
//             autoAlpha: 1,
//             x: 0,
//             y: 0,
//             rotateY: 0,
//             scale: 1,
//             duration: 1,
//             ease: "back.out(1.2)",
//           },
//           1
//         );

//         // 04 — Business benefits
//         timeline.to(
//           benefitItems,
//           {
//             autoAlpha: 1,
//             x: 0,
//             stagger: 0.16,
//             duration: 0.65,
//             ease: "power3.out",
//           },
//           1.5
//         );

//         // 05 — Business model chips
//         timeline.to(
//           modelItems,
//           {
//             autoAlpha: 1,
//             y: 0,
//             stagger: 0.12,
//             duration: 0.55,
//             ease: "power2.out",
//           },
//           2.2
//         );

//         // 06 — Final CTA buttons
//         timeline.to(
//           buttons,
//           {
//             autoAlpha: 1,
//             y: 0,
//             scale: 1,
//             stagger: 0.15,
//             duration: 0.7,
//             ease: "back.out(1.3)",
//           },
//           2.8
//         );

//         // 07 — Closing message
//         timeline.to(
//           noteRef.current,
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.6,
//             ease: "power2.out",
//           },
//           3.5
//         );

//         // Scroll progress and decorative movement share the same playhead.
//         timeline.to(
//           progressRef.current,
//           {
//             scaleX: 1,
//             duration: 4.1,
//             ease: "none",
//           },
//           0
//         );

//         timeline.to(
//           ".cta-background",
//           {
//             scale: 1.12,
//             yPercent: 3,
//             duration: 4.1,
//             ease: "none",
//           },
//           0
//         );

//         timeline.to(
//           ".cta-orbit-one",
//           {
//             rotate: 35,
//             scale: 1.18,
//             duration: 4.1,
//             ease: "none",
//           },
//           0
//         );

//       }, section);

//       return () => ctx.revert();
//     });

//     // MOBILE — NATURAL SCROLL REVEALS
//     mm.add("(max-width: 900px)", () => {
//       const ctx = gsap.context(() => {
//         const revealItems = section.querySelectorAll(
//           ".cta-eyebrow, .cta-content h2, .cta-heading-underline, .cta-description, .cta-benefit, .cta-model, .cta-actions, .cta-note, .cta-visual"
//         );

//         gsap.fromTo(
//           revealItems,
//           {
//             autoAlpha: 0,
//             y: 30,
//           },
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.75,
//             stagger: 0.09,
//             ease: "power3.out",
//             scrollTrigger: {
//               trigger: section,
//               start: "top 80%",
//               once: true,
//             },
//           }
//         );
//       }, section);

//       return () => ctx.revert();
//     });

//     // Recalculate downstream pin positions after the previous section and
//     // this scene have completed layout. This is important for consecutive pins.
//     const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

//     return () => {
//       cancelAnimationFrame(refreshId);
//       mm.revert();
//     };
//   }, [reduceMotion]);

//   return (
//     <section
//       ref={sectionRef}
//       className="cta-section"
//       id="business-enquiry"
//       style={{
//         "--cta-bg-image": `url("${ctaBg}")`,
//       }}
//     >
//       <div ref={sceneRef} className="cta-scene">

//         {/* BACKGROUND */}
//         <div className="cta-background" aria-hidden="true" />
//         <div className="cta-background-overlay" aria-hidden="true" />
//         <div className="cta-grain" aria-hidden="true" />

//         {/* TOP PROGRESS */}
//         <div className="cta-progress">
//           <span ref={progressRef} />
//         </div>

//         {/* MAIN CONTENT */}
//         <div className="cta-container">

//           {/* LEFT SIDE */}
//           <div ref={contentRef} className="cta-content">

//             <div ref={headingRef} className="cta-heading-group">

//               <span className="cta-eyebrow">
//                 <span className="cta-eyebrow-icon">
//                   <Sparkles size={16} />
//                 </span>
//                 BUSINESS CONSULTANCY
//               </span>

//               <h2>
//                 Ready to Start
//                 <br />
//                 Your <span>Goli Soda</span>
//                 <br />
//                 Business?
//               </h2>

//               <div className="cta-heading-underline" />

//               <p className="cta-description">
//                 Get expert guidance to plan, setup and grow your
//                 Goli Soda business — from manufacturing to retail.
//               </p>

//             </div>

//             {/* BENEFITS */}
//             <div ref={benefitsRef} className="cta-benefits">
//               {benefits.map((benefit) => (
//                 <div className="cta-benefit" key={benefit}>
//                   <span className="cta-benefit-icon">
//                     <CheckCircle2 size={17} />
//                   </span>
//                   <span>{benefit}</span>
//                 </div>
//               ))}
//             </div>

//             {/* BUSINESS MODELS */}
//             <div className="cta-models-group">
//               <h3 className="cta-models-title">Choose Your Business Model</h3>
//               <div ref={modelsRef} className="cta-models">
//               {businessModels.map(({ label, icon: Icon }) => (
//                 <span className="cta-model" key={label}>
//                   <Icon size={16} />
//                   {label}
//                 </span>
//               ))}
//               </div>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div
//               ref={actionsRef}
//               className="cta-actions"
//             >
//               <a href="#contact" className="cta-primary">
//                 <MessageCircle size={20} />
//                 Let's Discuss Your Plan
//                 <ArrowUpRight size={19} />
//               </a>

//               <a href="#contact" className="cta-secondary">
//                 <span className="cta-secondary-icon">▦</span>
//                 Book a Consultation
//               </a>
//             </div>

//             {/* CLOSING NOTE */}
//             <div
//               ref={noteRef}
//               className="cta-note"
//             >
//               <span className="cta-note-dot" />
//               Your next business opportunity starts with one conversation.
//             </div>

//           </div>

//           {/* RIGHT CINEMATIC VISUAL */}
//           <div
//             ref={visualRef}
//             className="cta-visual"
//           >

//             <div className="cta-visual-glow" />

//             {/* PRODUCT ARTWORK */}
//             <div
//               ref={bottleRef}
//               className="cta-product-art"
//             >
//               <img
//                 src={ctaBg}
//                 alt=""
//                 aria-hidden="true"
//               />
//             </div>

//             {/* DECORATIVE ORBITS */}
//             <span className="cta-orbit cta-orbit-one" />
//             <span className="cta-orbit cta-orbit-two" />

//             {/* FLOATING CONSULTANCY CARD */}
//             <div
//               ref={cardRef}
//               className="cta-visual-card"
//             >

//               <div className="cta-visual-top">
//                 <span className="cta-visual-icon">
//                   <MessageCircle size={23} />
//                 </span>

//                 <span className="cta-visual-status">
//                   BUSINESS CONSULTANCY
//                 </span>
//               </div>

//               <span className="cta-visual-label">
//                 END-TO-END
//               </span>

//               <h3>
//                 Business
//                 <br />
//                 Support
//               </h3>

//               <ul className="cta-support-list">
//                 <li><CheckCircle2 size={17} />Business Planning</li>
//                 <li><CheckCircle2 size={17} />Setup &amp; Operations</li>
//                 <li><CheckCircle2 size={17} />Market &amp; Growth Strategy</li>
//               </ul>

//               <div className="cta-visual-divider" />

//               <div className="cta-visual-footer">
//                 <div>
//                   <span>OUR SUPPORT INCLUDES</span>
//                   <strong>Plan. Setup. Grow.</strong>
//                 </div>

//                 <span className="cta-visual-arrow">
//                   <ArrowUpRight size={24} />
//                 </span>
//               </div>

//             </div>

//             {/* DECORATIVE ELEMENTS */}
//             <span className="cta-decoration cta-decoration-one" />
//             <span className="cta-decoration cta-decoration-two" />

//           </div>
//         </div>

//         {/* BOTTOM BRAND FOOTER */}
//         <div className="cta-scene-footer">
//           <span>GOLI SODA BUSINESS CONSULTANCY</span>
//           <span className="cta-footer-line" />
//           <span>PLAN · SETUP · GROW</span>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default CTASection;

import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Factory,
  Truck,
  Store,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./CTASection.css";
import ctaBg from "../assets/herobg.png";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  "Explore manufacturing and production opportunities",
  "Understand distribution and retail business models",
  "Discuss setup requirements and growth possibilities",
];

const businessModels = [
  { label: "Manufacturing", icon: Factory },
  { label: "Distribution", icon: Truck },
  { label: "Retail", icon: Store },
];

function CTASection() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);
  const bottleRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const benefitsRef = useRef(null);
  const modelsRef = useRef(null);
  const actionsRef = useRef(null);
  const noteRef = useRef(null);
  const progressRef = useRef(null);

  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene || reduceMotion) return;

    const mm = gsap.matchMedia();

    // DESKTOP CINEMATIC SCROLL STORY
    mm.add("(min-width: 901px)", () => {
      const ctx = gsap.context(() => {
        const headingItems =
          headingRef.current.querySelectorAll(
            ".cta-eyebrow, h2, .cta-heading-underline, .cta-description"
          );

        const benefitItems =
          benefitsRef.current.querySelectorAll(".cta-benefit");

        const modelItems =
          modelsRef.current.querySelectorAll(".cta-model");

        const buttons =
          actionsRef.current.querySelectorAll("a");

        gsap.set(headingItems, {
          autoAlpha: 0,
          y: 45,
        });

        gsap.set(benefitItems, {
          autoAlpha: 0,
          x: -35,
        });

        gsap.set(modelItems, {
          autoAlpha: 0,
          y: 25,
        });

        gsap.set(buttons, {
          autoAlpha: 0,
          y: 30,
          scale: 0.94,
        });

        gsap.set(noteRef.current, {
          autoAlpha: 0,
          y: 20,
        });

        gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(".cta-background", { scale: 1, yPercent: 0, transformOrigin: "center center" });
        gsap.set(".cta-orbit-one", { rotate: 0, scale: 1, transformOrigin: "center center" });

        gsap.set(visualRef.current, {
          autoAlpha: 0,
          x: 100,
          scale: 0.85,
          rotateY: -12,
          transformPerspective: 1200,
        });

        gsap.set(bottleRef.current, {
          scale: 1.35,
          y: 80,
          rotate: -8,
        });

        gsap.set(cardRef.current, {
          autoAlpha: 0,
          x: 90,
          y: 50,
          rotateY: -15,
          scale: 0.85,
          transformPerspective: 1000,
        });

        // One pinned timeline controls the entire CTA scene. Keeping the
        // background and orbit inside this timeline avoids competing triggers
        // when this section follows the pinned Process section.
        const timeline = gsap.timeline({
          defaults: { overwrite: "auto" },
          scrollTrigger: {
            trigger: section,
            pin: scene,
            // Keep the pinned scene below the fixed site navbar.
            start: "top top+=56",
            end: () => `+=${Math.round(window.innerHeight * 2.35)}`,
            scrub: 0.8,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: -1,
            fastScrollEnd: true,
          },
        });

        // 01 — Headline introduction
        timeline.to(headingItems, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.16,
          duration: 1,
          ease: "power3.out",
        });

        // 02 — Product artwork enters
        timeline.to(
          visualRef.current,
          {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            rotateY: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          0.25
        );

        timeline.to(
          bottleRef.current,
          {
            scale: 1,
            y: 0,
            rotate: 0,
            duration: 1.4,
            ease: "power2.out",
          },
          0.35
        );

        // 03 — Floating consultancy card
        timeline.to(
          cardRef.current,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            duration: 1,
            ease: "back.out(1.2)",
          },
          1
        );

        // 04 — Business benefits
        timeline.to(
          benefitItems,
          {
            autoAlpha: 1,
            x: 0,
            stagger: 0.16,
            duration: 0.65,
            ease: "power3.out",
          },
          1.5
        );

        // 05 — Business model chips
        timeline.to(
          modelItems,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.55,
            ease: "power2.out",
          },
          2.2
        );

        // 06 — Final CTA buttons
        timeline.to(
          buttons,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            stagger: 0.15,
            duration: 0.7,
            ease: "back.out(1.3)",
          },
          2.8
        );

        // 07 — Closing message
        timeline.to(
          noteRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          3.5
        );

        // Scroll progress and decorative movement share the same playhead.
        timeline.to(
          progressRef.current,
          {
            scaleX: 1,
            duration: 4.1,
            ease: "none",
          },
          0
        );

        timeline.to(
          ".cta-background",
          {
            scale: 1.12,
            yPercent: 3,
            duration: 4.1,
            ease: "none",
          },
          0
        );

        timeline.to(
          ".cta-orbit-one",
          {
            rotate: 35,
            scale: 1.18,
            duration: 4.1,
            ease: "none",
          },
          0
        );

      }, section);

      return () => ctx.revert();
    });

    // MOBILE — NATURAL SCROLL REVEALS
    mm.add("(max-width: 900px)", () => {
      const ctx = gsap.context(() => {
        const revealItems = section.querySelectorAll(
          ".cta-eyebrow, .cta-content h2, .cta-heading-underline, .cta-description, .cta-benefit, .cta-model, .cta-actions, .cta-note, .cta-visual"
        );

        gsap.fromTo(
          revealItems,
          {
            autoAlpha: 0,
            y: 30,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, section);

      return () => ctx.revert();
    });

    // Recalculate downstream pin positions after the previous section and
    // this scene have completed layout. This is important for consecutive pins.
    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="cta-section"
      id="business-enquiry"
      style={{
        "--cta-bg-image": `url("${ctaBg}")`,
      }}
    >
      <div ref={sceneRef} className="cta-scene">

        {/* BACKGROUND */}
        <div className="cta-background" aria-hidden="true" />
        <div className="cta-background-overlay" aria-hidden="true" />
        <div className="cta-grain" aria-hidden="true" />

        {/* TOP PROGRESS */}
        <div className="cta-progress">
          <span ref={progressRef} />
        </div>

        {/* MAIN CONTENT */}
        <div className="cta-container">

          {/* LEFT SIDE */}
          <div ref={contentRef} className="cta-content">

            <div ref={headingRef} className="cta-heading-group">

              <span className="cta-eyebrow">
                <span className="cta-eyebrow-icon">
                  <Sparkles size={16} />
                </span>
                BUSINESS CONSULTANCY
              </span>

              <h2>
                Ready to Start
                <br />
                Your <span>Goli Soda</span>
                <br />
                Business?
              </h2>

              <div className="cta-heading-underline" />

              <p className="cta-description">
                Get expert guidance to plan, setup and grow your
                Goli Soda business — from manufacturing to retail.
              </p>

            </div>

            {/* BENEFITS */}
            <div ref={benefitsRef} className="cta-benefits">
              {benefits.map((benefit) => (
                <div className="cta-benefit" key={benefit}>
                  <span className="cta-benefit-icon">
                    <CheckCircle2 size={17} />
                  </span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* BUSINESS MODELS */}
            <div className="cta-models-group">
              <h3 className="cta-models-title">Choose Your Business Model</h3>
              <div ref={modelsRef} className="cta-models">
              {businessModels.map(({ label, icon: Icon }) => (
                <span className="cta-model" key={label}>
                  <Icon size={16} />
                  {label}
                </span>
              ))}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div
              ref={actionsRef}
              className="cta-actions"
            >
              <a href="#contact" className="cta-primary">
                <MessageCircle size={20} />
                Let's Discuss Your Plan
                <ArrowUpRight size={19} />
              </a>

              <a href="#contact" className="cta-secondary">
                <span className="cta-secondary-icon">▦</span>
                Book a Consultation
              </a>
            </div>

            {/* CLOSING NOTE */}
            <div
              ref={noteRef}
              className="cta-note"
            >
              <span className="cta-note-dot" />
              Your next business opportunity starts with one conversation.
            </div>

          </div>

          {/* RIGHT CINEMATIC VISUAL */}
          <div
            ref={visualRef}
            className="cta-visual"
          >

            <div className="cta-visual-glow" />

            {/* PRODUCT ARTWORK */}
            <div
              ref={bottleRef}
              className="cta-product-art"
            >
              <img
                src={ctaBg}
                alt=""
                aria-hidden="true"
              />
            </div>

            {/* DECORATIVE ORBITS */}
            <span className="cta-orbit cta-orbit-one" />
            <span className="cta-orbit cta-orbit-two" />

            {/* FLOATING CONSULTANCY CARD */}
            <div
              ref={cardRef}
              className="cta-visual-card"
            >

              <div className="cta-visual-top">
                <span className="cta-visual-icon">
                  <MessageCircle size={23} />
                </span>

                <span className="cta-visual-status">
                  BUSINESS CONSULTANCY
                </span>
              </div>

              <span className="cta-visual-label">
                END-TO-END
              </span>

              <h3>
                Business
                <br />
                Support
              </h3>

              <ul className="cta-support-list">
                <li><CheckCircle2 size={17} />Business Planning</li>
                <li><CheckCircle2 size={17} />Setup &amp; Operations</li>
                <li><CheckCircle2 size={17} />Market &amp; Growth Strategy</li>
              </ul>

              <div className="cta-visual-divider" />

              <div className="cta-visual-footer">
                <div>
                  <span>OUR SUPPORT INCLUDES</span>
                  <strong>Plan. Setup. Grow.</strong>
                </div>

                <span className="cta-visual-arrow">
                  <ArrowUpRight size={24} />
                </span>
              </div>

            </div>

            {/* DECORATIVE ELEMENTS */}
            <span className="cta-decoration cta-decoration-one" />
            <span className="cta-decoration cta-decoration-two" />

          </div>
        </div>

        {/* BOTTOM BRAND FOOTER */}
        <div className="cta-scene-footer">
          <span>GOLI SODA BUSINESS CONSULTANCY</span>
          <span className="cta-footer-line" />
          <span>PLAN · SETUP · GROW</span>
        </div>

      </div>
    </section>
  );
}

export default CTASection;
