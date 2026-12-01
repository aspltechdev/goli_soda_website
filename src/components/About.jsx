
// // // // import { motion } from "framer-motion";
// // // // import {
// // // //   ArrowUpRight,
// // // //   CheckCircle2,
// // // //   Factory,
// // // //   Target,
// // // //   TrendingUp,
// // // // } from "lucide-react";

// // // // import "./About.css";

// // // // function About() {
// // // //   const highlights = [
// // // //     "Business planning and strategic direction",
// // // //     "Manufacturing setup and operational guidance",
// // // //     "Distribution, franchise, and business expansion",
// // // //   ];

// // // //   return (
// // // //     <section className="about-section" id="about">
// // // //       <div className="about-container">
// // // //         {/* Visual */}
// // // //         <motion.div
// // // //           className="about-visual"
// // // //           initial={{ opacity: 0, x: -35 }}
// // // //           whileInView={{ opacity: 1, x: 0 }}
// // // //           viewport={{ once: true, amount: 0.2 }}
// // // //           transition={{ duration: 0.7 }}
// // // //         >
// // // //           <div className="about-image-frame">
// // // //             <img
// // // //               src="https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=1000&q=85"
// // // //               alt="Refreshing beverages and business opportunities"
// // // //               className="about-image"
// // // //               loading="lazy"
// // // //             />

// // // //             <div className="about-image-overlay" />

// // // //             <div className="about-image-caption">
// // // //               <Factory size={23} />
// // // //               <div>
// // // //                 <strong>Tradition Meets Opportunity</strong>
// // // //                 <span>Building the next generation of beverage businesses</span>
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           <div className="about-floating-card">
// // // //             <Target size={24} />
// // // //             <div>
// // // //               <strong>Strategy to Execution</strong>
// // // //               <span>Practical business guidance</span>
// // // //             </div>
// // // //           </div>

// // // //           <div className="about-accent-shape" />
// // // //         </motion.div>

// // // //         {/* Content */}
// // // //         <motion.div
// // // //           className="about-copy"
// // // //           initial={{ opacity: 0, x: 35 }}
// // // //           whileInView={{ opacity: 1, x: 0 }}
// // // //           viewport={{ once: true, amount: 0.2 }}
// // // //           transition={{ duration: 0.7 }}
// // // //         >
// // // //           <span className="about-section-tag">
// // // //             <span />
// // // //             ABOUT THE CONSULTANCY
// // // //           </span>

// // // //           <h2>
// // // //             From Business
// // // //             <span> Vision to </span>
// // // //             Market Reality.
// // // //           </h2>

// // // //           <p className="about-intro">
// // // //             The Goli Soda industry offers opportunities for entrepreneurs
// // // //             looking to build beverage brands, establish manufacturing
// // // //             operations, and develop strong distribution networks.
// // // //           </p>

// // // //           <p className="about-description">
// // // //             Led by Mr. Pandurangan, associated with Asoka Ice Creams, this
// // // //             consultancy focuses on helping aspiring entrepreneurs understand
// // // //             business models, plan operations, and explore structured growth
// // // //             opportunities in the beverage industry.
// // // //           </p>

// // // //           <div className="about-highlights">
// // // //             {highlights.map((item) => (
// // // //               <div className="about-highlight" key={item}>
// // // //                 <CheckCircle2 size={19} />
// // // //                 <span>{item}</span>
// // // //               </div>
// // // //             ))}
// // // //           </div>

// // // //           <div className="about-values">
// // // //             <div className="about-value">
// // // //               <span className="about-value-icon">
// // // //                 <Factory size={21} />
// // // //               </span>
// // // //               <div>
// // // //                 <strong>Build</strong>
// // // //                 <span>Plan your business foundation</span>
// // // //               </div>
// // // //             </div>

// // // //             <div className="about-value">
// // // //               <span className="about-value-icon">
// // // //                 <TrendingUp size={21} />
// // // //               </span>
// // // //               <div>
// // // //                 <strong>Grow</strong>
// // // //                 <span>Develop a scalable model</span>
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           <a href="#services" className="about-link">
// // // //             Explore Our Services
// // // //             <ArrowUpRight size={18} />
// // // //           </a>
// // // //         </motion.div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // // export default About;



// // // import { motion, useReducedMotion } from "framer-motion";
// // // import {
// // //   ArrowUpRight,
// // //   CheckCircle2,
// // //   Factory,
// // //   Target,
// // //   TrendingUp,
// // //   Sparkles,
// // // } from "lucide-react";

// // // import "./About.css";
// // // import aboutImage from "../assets/aboutimage.png";

// // // const highlights = [
// // //   "Business planning and strategic direction",
// // //   "Manufacturing setup and operational guidance",
// // //   "Distribution, franchise, and business expansion",
// // // ];

// // // function About() {
// // //   const reduceMotion = useReducedMotion();

// // //   const revealLeft = {
// // //     hidden: { opacity: 0, x: reduceMotion ? 0 : -35 },
// // //     visible: { opacity: 1, x: 0 },
// // //   };

// // //   const revealRight = {
// // //     hidden: { opacity: 0, x: reduceMotion ? 0 : 35 },
// // //     visible: { opacity: 1, x: 0 },
// // //   };

// // //   return (
// // //     <section className="about-section" id="about">
// // //       {/* Decorative background */}
// // //       <div className="about-bg-glow" aria-hidden="true" />
// // //       <div className="about-bg-watermark" aria-hidden="true">
// // //         ASOKA
// // //       </div>

// // //       <div className="about-container">
// // //         {/* Left: Product collage */}
// // //         <motion.div
// // //           className="about-visual"
// // //           variants={revealLeft}
// // //           initial="hidden"
// // //           whileInView="visible"
// // //           viewport={{ once: true, amount: 0.2 }}
// // //           transition={{ duration: 0.75, ease: "easeOut" }}
// // //         >
// // //           <div className="about-red-orbit" />

// // //           <div className="about-image-frame">
// // //             <img
// // //               src={aboutImage}
// // //               alt="Traditional Goli Soda bottles with refreshing splashes"
// // //               className="about-image"
// // //               loading="lazy"
// // //             />
// // //             <div className="about-image-shade" />
// // //           </div>

// // //           {/* Floating strategy card */}
// // //           <motion.div
// // //             className="about-floating-card about-card-top"
// // //             animate={reduceMotion ? {} : { y: [0, -7, 0] }}
// // //             transition={{
// // //               duration: 4,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //             }}
// // //           >
// // //             <span className="about-card-icon">
// // //               <Target size={22} />
// // //             </span>
// // //             <span className="about-card-copy">
// // //               <small>STRATEGY TO EXECUTION</small>
// // //               <strong>Practical Business Guidance</strong>
// // //             </span>
// // //           </motion.div>

// // //           {/* Floating opportunity card */}
// // //           <motion.div
// // //             className="about-floating-card about-card-bottom"
// // //             animate={reduceMotion ? {} : { y: [0, 7, 0] }}
// // //             transition={{
// // //               duration: 4.5,
// // //               repeat: Infinity,
// // //               ease: "easeInOut",
// // //               delay: 0.3,
// // //             }}
// // //           >
// // //             <span className="about-card-icon about-card-icon-large">
// // //               <Factory size={27} />
// // //             </span>
// // //             <span className="about-card-copy">
// // //               <strong>Tradition Meets Opportunity</strong>
// // //               <small>Building the next generation of beverage businesses</small>
// // //             </span>
// // //           </motion.div>

// // //           {/* Decorative bubbles */}
// // //           <span className="about-bubble about-bubble-one" />
// // //           <span className="about-bubble about-bubble-two" />
// // //           <span className="about-bubble about-bubble-three" />
// // //           <span className="about-bubble about-bubble-four" />

// // //           <span className="about-sparkle about-sparkle-one">
// // //             <Sparkles size={20} />
// // //           </span>
// // //         </motion.div>

// // //         {/* Right: Consultancy content */}
// // //         <motion.div
// // //           className="about-copy"
// // //           variants={revealRight}
// // //           initial="hidden"
// // //           whileInView="visible"
// // //           viewport={{ once: true, amount: 0.2 }}
// // //           transition={{ duration: 0.75, ease: "easeOut" }}
// // //         >
// // //           <div className="about-section-tag">
// // //             <span className="about-tag-dot" />
// // //             ABOUT THE CONSULTANCY
// // //           </div>

// // //           <h2>
// // //             From Business
// // //             <br />
// // //             <span>Vision to</span>
// // //             <br />
// // //             Market Reality.
// // //           </h2>

// // //           <div className="about-title-underline" />

// // //           <p className="about-intro">
// // //             The Goli Soda industry offers opportunities for entrepreneurs
// // //             looking to build beverage brands, establish manufacturing
// // //             operations, and develop strong distribution networks.
// // //           </p>

// // //           <p className="about-description">
// // //             Led by Mr. Pandurangan, associated with Asoka Ice Creams,
// // //             this consultancy helps aspiring entrepreneurs understand
// // //             business models, plan operations, and explore structured
// // //             growth opportunities in the beverage industry.
// // //           </p>

// // //           {/* Highlights */}
// // //           <div className="about-highlights">
// // //             {highlights.map((item, index) => (
// // //               <motion.div
// // //                 className="about-highlight"
// // //                 key={item}
// // //                 initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
// // //                 whileInView={{ opacity: 1, x: 0 }}
// // //                 viewport={{ once: true }}
// // //                 transition={{
// // //                   duration: 0.4,
// // //                   delay: reduceMotion ? 0 : index * 0.12,
// // //                 }}
// // //               >
// // //                 <span className="about-check-icon">
// // //                   <CheckCircle2 size={15} strokeWidth={2.5} />
// // //                 </span>
// // //                 <span>{item}</span>
// // //               </motion.div>
// // //             ))}
// // //           </div>

// // //           {/* Build and grow */}
// // //           <div className="about-values">
// // //             <div className="about-value">
// // //               <span className="about-value-icon">
// // //                 <Factory size={23} />
// // //               </span>
// // //               <div>
// // //                 <strong>Build</strong>
// // //                 <span>Plan your business foundation</span>
// // //               </div>
// // //             </div>

// // //             <div className="about-value-divider" />

// // //             <div className="about-value">
// // //               <span className="about-value-icon">
// // //                 <TrendingUp size={23} />
// // //               </span>
// // //               <div>
// // //                 <strong>Grow</strong>
// // //                 <span>Develop a scalable model</span>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <a href="#services" className="about-link">
// // //             Explore Our Services
// // //             <span className="about-link-icon">
// // //               <ArrowUpRight size={19} />
// // //             </span>
// // //           </a>
// // //         </motion.div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default About;


// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   ArrowUpRight,
// //   CheckCircle2,
// //   Factory,
// //   Target,
// //   TrendingUp,
// //   Sparkles,
// // } from "lucide-react";

// // import "./About.css";
// // import aboutImage from "../assets/aboutimage.png";
// // import aboutBg from "../assets/aboutbg.png";

// // function About() {
// //   const reduceMotion = useReducedMotion();

// //   const highlights = [
// //     "Business planning and strategic direction",
// //     "Manufacturing setup and operational guidance",
// //     "Distribution, franchise, and business expansion",
// //   ];

// //   return (
// //     <section
// //       className="about-section"
// //       id="about"
// //       style={{ "--about-bg-image": `url(${aboutBg})` }}
// //     >
// //       {/* Separate background image */}
// //       <div className="about-background" aria-hidden="true" />
// //       <div className="about-background-overlay" aria-hidden="true" />

// //       <div className="about-container">
// //         {/* Left: Product visual */}
// //         <motion.div
// //           className="about-visual"
// //           initial={{ opacity: 0, x: reduceMotion ? 0 : -35 }}
// //           whileInView={{ opacity: 1, x: 0 }}
// //           viewport={{ once: true, amount: 0.2 }}
// //           transition={{ duration: 0.7 }}
// //         >
// //           <div className="about-red-orbit" />

// //           <div className="about-image-frame">
// //             <img
// //               src={aboutImage}
// //               alt="Traditional Goli Soda bottles and refreshing splashes"
// //               className="about-image"
// //               loading="lazy"
// //             />
// //             <div className="about-image-shade" />
// //           </div>

// //           <motion.div
// //             className="about-floating-card about-card-top"
// //             animate={reduceMotion ? {} : { y: [0, -7, 0] }}
// //             transition={{
// //               duration: 4,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //             }}
// //           >
// //             <span className="about-card-icon">
// //               <Target size={22} />
// //             </span>
// //             <span className="about-card-copy">
// //               <small>STRATEGY TO EXECUTION</small>
// //               <strong>Practical Business Guidance</strong>
// //             </span>
// //           </motion.div>

// //           <motion.div
// //             className="about-floating-card about-card-bottom"
// //             animate={reduceMotion ? {} : { y: [0, 7, 0] }}
// //             transition={{
// //               duration: 4.5,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //               delay: 0.3,
// //             }}
// //           >
// //             <span className="about-card-icon about-card-icon-large">
// //               <Factory size={27} />
// //             </span>
// //             <span className="about-card-copy">
// //               <strong>Tradition Meets Opportunity</strong>
// //               <small>
// //                 Building the next generation of beverage businesses
// //               </small>
// //             </span>
// //           </motion.div>

// //           {/* Decorative bubbles */}
// //           <span className="about-bubble about-bubble-one" />
// //           <span className="about-bubble about-bubble-two" />
// //           <span className="about-bubble about-bubble-three" />
// //           <span className="about-bubble about-bubble-four" />

// //           <span className="about-sparkle about-sparkle-one">
// //             <Sparkles size={20} />
// //           </span>
// //         </motion.div>

// //         {/* Right: Consultancy content */}
// //         <motion.div
// //           className="about-copy"
// //           initial={{ opacity: 0, x: reduceMotion ? 0 : 35 }}
// //           whileInView={{ opacity: 1, x: 0 }}
// //           viewport={{ once: true, amount: 0.2 }}
// //           transition={{ duration: 0.7 }}
// //         >
// //           <div className="about-section-tag">
// //             <span className="about-tag-dot" />
// //             ABOUT THE CONSULTANCY
// //           </div>

// //           <h2>
// //             From Business
// //             <br />
// //             <span>Vision to</span>
// //             <br />
// //             Market Reality.
// //           </h2>

// //           <div className="about-title-underline" />

// //           <p className="about-intro">
// //             The Goli Soda industry offers opportunities for entrepreneurs
// //             looking to build beverage brands, establish manufacturing
// //             operations, and develop strong distribution networks.
// //           </p>

// //           <p className="about-description">
// //             Led by Mr. Pandurangan, associated with Asoka Ice Creams,
// //             this consultancy helps aspiring entrepreneurs understand
// //             business models, plan operations, and explore structured
// //             growth opportunities in the beverage industry.
// //           </p>

// //           <div className="about-highlights">
// //             {highlights.map((item) => (
// //               <div className="about-highlight" key={item}>
// //                 <span className="about-check-icon">
// //                   <CheckCircle2 size={15} strokeWidth={2.5} />
// //                 </span>
// //                 <span>{item}</span>
// //               </div>
// //             ))}
// //           </div>

// //           <div className="about-values">
// //             <div className="about-value">
// //               <span className="about-value-icon">
// //                 <Factory size={23} />
// //               </span>
// //               <div>
// //                 <strong>Build</strong>
// //                 <span>Plan your business foundation</span>
// //               </div>
// //             </div>

// //             <div className="about-value-divider" />

// //             <div className="about-value">
// //               <span className="about-value-icon">
// //                 <TrendingUp size={23} />
// //               </span>
// //               <div>
// //                 <strong>Grow</strong>
// //                 <span>Develop a scalable model</span>
// //               </div>
// //             </div>
// //           </div>

// //           <a href="#services" className="about-link">
// //             Explore Our Services
// //             <span className="about-link-icon">
// //               <ArrowUpRight size={19} />
// //             </span>
// //           </a>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default About;



// import { motion, useReducedMotion } from "framer-motion";
// import {
//   ArrowUpRight,
//   CheckCircle2,
//   Factory,
//   Target,
//   TrendingUp,
//   Sparkles,
//   Store,
//   Truck,
// } from "lucide-react";

// import "./About.css";
// import aboutImage from "../assets/aboutimage.png";
// import aboutBg from "../assets/aboutbg.png";

// const highlights = [
//   "Explore manufacturing and production opportunities",
//   "Build distributor and retailer networks",
//   "Develop retail outlets and franchise businesses",
// ];

// const pillars = [
//   {
//     icon: Factory,
//     title: "Manufacturing",
//     description: "Build your own beverage production business.",
//   },
//   {
//     icon: Truck,
//     title: "Distribution",
//     description: "Connect with retailers and expand your network.",
//   },
//   {
//     icon: Store,
//     title: "Retail & Franchise",
//     description: "Bring the Goli Soda experience to customers.",
//   },
// ];

// function About() {
//   const reduceMotion = useReducedMotion();

//   const revealLeft = {
//     hidden: {
//       opacity: 0,
//       x: reduceMotion ? 0 : -45,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const revealRight = {
//     hidden: {
//       opacity: 0,
//       x: reduceMotion ? 0 : 45,
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       className="about-section"
//       id="about"
//       style={{ "--about-bg-image": `url(${aboutBg})` }}
//     >
//       {/* Background */}
//       <div className="about-background" aria-hidden="true" />
//       <div className="about-background-overlay" aria-hidden="true" />

//       <div className="about-container">

//         {/* LEFT: GOLI SODA VISUAL */}
//         <motion.div
//           className="about-visual"
//           variants={revealLeft}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <div className="about-red-orbit" />

//           <div className="about-image-frame">
//             <img
//               src={aboutImage}
//               alt="Traditional Goli Soda bottles and refreshing beverage"
//               className="about-image"
//               loading="lazy"
//             />
//             <div className="about-image-shade" />

//             <div className="about-image-caption">
//               <span className="about-caption-icon">
//                 <Sparkles size={20} />
//               </span>
//               <div>
//                 <small>THE GOLI SODA EXPERIENCE</small>
//                 <strong>A Taste That Connects Generations</strong>
//               </div>
//             </div>
//           </div>

//           {/* Floating legacy card */}
//           <motion.div
//             className="about-floating-card about-card-top"
//             animate={reduceMotion ? {} : { y: [0, -8, 0] }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <span className="about-card-icon">
//               <Target size={22} />
//             </span>
//             <span className="about-card-copy">
//               <small>ROOTED IN TRADITION</small>
//               <strong>Built Around Heritage</strong>
//             </span>
//           </motion.div>

//           {/* Floating business opportunity card */}
//           <motion.div
//             className="about-floating-card about-card-bottom"
//             animate={reduceMotion ? {} : { y: [0, 8, 0] }}
//             transition={{
//               duration: 4.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 0.3,
//             }}
//           >
//             <span className="about-card-icon about-card-icon-large">
//               <TrendingUp size={26} />
//             </span>
//             <span className="about-card-copy">
//               <small>BUILT FOR OPPORTUNITY</small>
//               <strong>From Tradition to Business Growth</strong>
//             </span>
//           </motion.div>

//           {/* Decorative bubbles */}
//           <span className="about-bubble about-bubble-one" />
//           <span className="about-bubble about-bubble-two" />
//           <span className="about-bubble about-bubble-three" />
//           <span className="about-bubble about-bubble-four" />

//           <span className="about-sparkle about-sparkle-one">
//             <Sparkles size={20} />
//           </span>
//         </motion.div>

//         {/* RIGHT: ABOUT CONTENT */}
//         <motion.div
//           className="about-copy"
//           variants={revealRight}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {/* Section label */}
//           <div className="about-section-tag">
//             <span className="about-tag-dot" />
//             ABOUT THE GOLI SODA BUSINESS
//           </div>

//           {/* Heading */}
//           <h2>
//             A Timeless Taste.
//             <br />
//             <span>A New Generation</span>
//             <br />
//             of Business.
//           </h2>

//           <div className="about-title-underline" />

//           {/* Intro */}
//           <p className="about-intro">
//             Goli Soda is more than a refreshing drink. It represents
//             nostalgia, tradition and a unique beverage experience
//             that connects generations.
//           </p>

//           <p className="about-description">
//             Today, this familiar experience creates opportunities
//             for entrepreneurs to explore the beverage business
//             through manufacturing, distribution and retail models.
//             With the right setup, product quality, business network
//             and operational processes, you can build your own
//             presence in this market.
//           </p>

//           {/* Business highlights */}
//           <div className="about-highlights">
//             {highlights.map((item, index) => (
//               <motion.div
//                 className="about-highlight"
//                 key={item}
//                 initial={{
//                   opacity: 0,
//                   x: reduceMotion ? 0 : 15,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   x: 0,
//                 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.5,
//                   delay: reduceMotion ? 0 : index * 0.12,
//                 }}
//               >
//                 <span className="about-check-icon">
//                   <CheckCircle2 size={16} strokeWidth={2.5} />
//                 </span>
//                 <span>{item}</span>
//               </motion.div>
//             ))}
//           </div>

//           {/* Business pillars */}
//           <div className="about-values">
//             {pillars.map(({ icon: Icon, title, description }) => (
//               <div className="about-value" key={title}>
//                 <span className="about-value-icon">
//                   <Icon size={22} />
//                 </span>

//                 <div>
//                   <strong>{title}</strong>
//                   <span>{description}</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* CTA */}
//           <a href="#models" className="about-link">
//             Explore Business Opportunities
//             <span className="about-link-icon">
//               <ArrowUpRight size={19} />
//             </span>
//           </a>
//         </motion.div>
//       </div>

//       {/* Bottom brand statement */}
//       <div className="about-bottom-line">
//         <span />
//         TRADITION. OPPORTUNITY. GROWTH.
//         <span />
//       </div>
//     </section>
//   );
// }

// export default About;



import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
import aboutImage from "../assets/a123.png";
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

function About() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);

  const headingRef = useRef(null);
  const introRef = useRef(null);
  const imageRef = useRef(null);
  const imageOverlayRef = useRef(null);
  const storyRef = useRef(null);
  const pillarsRef = useRef(null);
  const finalRef = useRef(null);
  const progressRef = useRef(null);

  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene || reduceMotion) return;

    // Scope all selector-based GSAP animations to this About section.
    const mm = gsap.matchMedia(section);

    // ----------------------------------------
    // DESKTOP: PINNED CINEMATIC STORYTELLING
    // ----------------------------------------
    mm.add("(min-width: 901px)", () => {
      const heading = headingRef.current;
      const intro = introRef.current;
      const image = imageRef.current;
      const overlay = imageOverlayRef.current;
      const story = storyRef.current;
      const finalMessage = finalRef.current;
      const progress = progressRef.current;

      if (
        !heading ||
        !intro ||
        !image ||
        !overlay ||
        !story ||
        !finalMessage ||
        !progress
      ) {
        return;
      }

      const pillarElements = gsap.utils.toArray(
        ".about-pillar",
        section
      );

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=230%",
          scrub: 1,
          pin: scene,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Chapter 1: Opening headline exits.
      timeline.to(
        heading,
        {
          yPercent: -55,
          opacity: 0,
          scale: 0.92,
          ease: "none",
        },
        0
      );

      timeline.to(
        intro,
        {
          y: -45,
          opacity: 0,
          ease: "none",
        },
        0.08
      );

      // Chapter 2: Product visual expands.
      timeline.to(
        image,
        {
          scale: 1.18,
          yPercent: -5,
          ease: "none",
        },
        0
      );

      timeline.to(
        overlay,
        {
          opacity: 0.35,
          ease: "none",
        },
        0.3
      );

      // Chapter 3: Our story enters.
      timeline.fromTo(
        story,
        {
          y: 100,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "none",
        },
        0.55
      );

      // Business pillars reveal in sequence.
      if (pillarElements.length > 0) {
        timeline.fromTo(
          pillarElements,
          {
            y: 45,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            ease: "none",
          },
          0.85
        );
      }

      // Story exits before the closing message.
      timeline.to(
        story,
        {
          y: -45,
          opacity: 0,
          scale: 0.96,
          ease: "none",
        },
        1.55
      );

      // Final chapter.
      timeline.fromTo(
        finalMessage,
        {
          y: 70,
          opacity: 0,
          scale: 0.94,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "none",
        },
        1.72
      );

      // Scroll progress indicator.
      gsap.to(progress, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=230%",
          scrub: true,
        },
      });
    });

    // ----------------------------------------
    // MOBILE: NATURAL SCROLL REVEALS
    // ----------------------------------------
    mm.add("(max-width: 900px)", () => {
      const story = storyRef.current;
      const pillarsContainer = pillarsRef.current;

      if (story) {
        gsap.fromTo(
          story,
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: story,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      const pillarElements = gsap.utils.toArray(
        ".about-pillar",
        section
      );

      if (pillarsContainer && pillarElements.length > 0) {
        gsap.fromTo(
          pillarElements,
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pillarsContainer,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, [reduceMotion]);

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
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
      className="about-story-section"
      id="about"
      style={{
        "--about-bg-image": `url("${aboutBg}")`,
      }}
    >
      <div ref={sceneRef} className="about-scene">
        {/* Background layers */}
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
          <span className="about-progress-label">
            OUR STORY
          </span>
        </div>

        {/* Opening chapter */}
        <div className="about-opening">
          <motion.div
            ref={headingRef}
            className="about-heading"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.13,
                },
              },
            }}
          >
            <motion.span
              className="about-eyebrow"
              variants={reveal}
            >
              <span />
              ABOUT GOLI SODA BUSINESS
            </motion.span>

            <motion.h2 variants={reveal}>
              A Timeless Drink.
              <br />
              A <span>Modern</span>
              <br />
              Business Opportunity.
            </motion.h2>
          </motion.div>

          <motion.div
            ref={introRef}
            className="about-intro"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <span className="about-intro-line" />

            <p>
              Goli Soda is more than just a beverage. It is part
              of our culture, nostalgia and shared memories.
              Today, it also opens up opportunities across
              manufacturing, distribution, retail and franchising.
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
          </motion.div>
        </div>

        {/* Cinematic visual chapter */}
        <div className="about-visual-stage">
          <div className="about-image-frame">
            <div
              ref={imageRef}
              className="about-main-image"
            >
              <img
                src={aboutImage}
                alt="Goli Soda heritage and modern beverage experience"
                loading="lazy"
              />
            </div>

            <div
              ref={imageOverlayRef}
              className="about-image-overlay"
            />

            <div className="about-image-caption">
              <span>THEN & NOW</span>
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
        <div
          ref={storyRef}
          className="about-story-content"
        >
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
              Built around a familiar product and an
              entrepreneurial vision, Goli Soda Business
              Consultancy helps aspiring business owners
              explore the right business model and plan
              their next step.
            </p>

            <a
              href="#models"
              className="about-story-link"
            >
              Explore Business Opportunities
              <ArrowRight size={18} />
            </a>
          </div>

          <div
            ref={pillarsRef}
            className="about-pillars"
          >
            {pillars.map(
              ({ icon: Icon, number, title, description }) => (
                <div className="about-pillar" key={number}>
                  <div className="about-pillar-top">
                    <span className="about-pillar-icon">
                      <Icon size={25} />
                    </span>

                    <span className="about-pillar-number">
                      {number}
                    </span>
                  </div>

                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Final cinematic chapter */}
        <div
          ref={finalRef}
          className="about-final-message"
        >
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

          <a
            href="#models"
            className="about-final-link"
          >
            Discover Our Business Models
            <ArrowRight size={19} />
          </a>
        </div>

        {/* Scroll cue */}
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

export default About;
