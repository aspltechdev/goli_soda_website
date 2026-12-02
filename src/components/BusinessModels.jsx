

// // import { useLayoutEffect, useRef } from "react";
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   Factory,
// //   Truck,
// //   Store,
// //   Handshake,
// //   Package,
// //   ArrowUpRight,
// //   ArrowLeft,
// //   ArrowRight,
// //   CheckCircle2,
// //   Target,
// // } from "lucide-react";

// // import gsap from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";

// // import "./BusinessModels.css";

// // import modelsBg from "../assets/bbb.png";
// // import heroImage from "../assets/heroimage.png";
// // import manufacturingImage from "../assets/ser4.png";
// // import distributionImage from "../assets/ser5.png";
// // import retailImage from "../assets/ser6.png";
// // import franchiseImage from "../assets/ser4.png";
// // import whiteLabelImage from "../assets/businness.png";

// // gsap.registerPlugin(ScrollTrigger);

// // const businessModels = [
// //   {
// //     number: "01",
// //     icon: Factory,
// //     title: "Manufacturing",
// //     subtitle: "BUILD YOUR OWN PRODUCTION UNIT",
// //     description:
// //       "Build your own Goli Soda production unit with equipment, facility planning, production workflow and packaging support.",
// //     image: manufacturingImage,
// //     features: [
// //       "Manufacturing unit setup",
// //       "Equipment and facility planning",
// //       "Production workflow",
// //       "Packaging and quality standards",
// //     ],
// //   },
// //   {
// //     number: "02",
// //     icon: Truck,
// //     title: "Distributor",
// //     subtitle: "BUILD YOUR MARKET NETWORK",
// //     description:
// //       "Become a distributor or agency partner and build a strong supply network across retailers and outlets.",
// //     image: distributionImage,
// //     features: [
// //       "Distributor and agency opportunities",
// //       "Retailer network development",
// //       "Territory and market planning",
// //       "Supply chain coordination",
// //     ],
// //   },
// //   {
// //     number: "03",
// //     icon: Store,
// //     title: "Retail",
// //     subtitle: "CONNECT WITH CUSTOMERS",
// //     description:
// //       "Start a retail outlet and bring the Goli Soda experience directly to customers with the right setup and product range.",
// //     image: retailImage,
// //     features: [
// //       "Retail outlet planning",
// //       "Location selection guidance",
// //       "Product and flavour selection",
// //       "Customer-focused positioning",
// //     ],
// //   },
// //   {
// //     number: "04",
// //     icon: Handshake,
// //     title: "Franchise",
// //     subtitle: "GROW WITH A BUSINESS PARTNER",
// //     description:
// //       "Explore franchise opportunities with guidance for design, equipment, branding, staff training and operations.",
// //     image: franchiseImage,
// //     features: [
// //       "Plant and outlet design",
// //       "Equipment and branding support",
// //       "Initial raw-material supply",
// //       "Staff training and operations",
// //     ],
// //   },
// //   {
// //     number: "05",
// //     icon: Package,
// //     title: "White Label",
// //     subtitle: "BUILD YOUR OWN BRAND",
// //     description:
// //       "Manufacture and package Goli Soda products under another brand's identity with bulk production support.",
// //     image: whiteLabelImage,
// //     features: [
// //       "Private-label manufacturing",
// //       "Partner brand packaging",
// //       "Bulk and case-volume supply",
// //       "Production opportunities",
// //     ],
// //   },
// // ];

// // function BusinessModels() {
// //   const sectionRef = useRef(null);
// //   const sceneRef = useRef(null);
// //   const headingRef = useRef(null);
// //   const cardsRef = useRef([]);
// //   const sidebarRef = useRef(null);
// //   const timelineRef = useRef(null);
// //   const progressRef = useRef(null);
// //   const activeNumberRef = useRef(null);
// //   const reduceMotion = useReducedMotion();

// //   useLayoutEffect(() => {
// //     const section = sectionRef.current;
// //     const scene = sceneRef.current;

// //     if (!section || !scene || reduceMotion) return;

// //     const cards = cardsRef.current.filter(Boolean);
// //     if (!cards.length) return;

// //     const mm = gsap.matchMedia(section);

// //     const setActiveCard = (activeIndex, immediate = false) => {
// //       cards.forEach((card, index) => {
// //         const distance = index - activeIndex;
// //         const absDistance = Math.abs(distance);

// //         const x = distance * 215;
// //         const y = absDistance * 13;
// //         const rotation = distance * -7;
// //         const scale = Math.max(0.72, 1 - absDistance * 0.105);
// //         const opacity = absDistance > 2 ? 0 : 1 - absDistance * 0.12;

// //         gsap.to(card, {
// //           x,
// //           y,
// //           rotationZ: rotation,
// //           rotationY: distance * -5,
// //           scale,
// //           opacity,
// //           zIndex: 20 - absDistance,
// //           duration: immediate ? 0 : 0.55,
// //           ease: "power3.out",
// //           overwrite: true,
// //         });

// //         card.classList.toggle("is-active", index === activeIndex);
// //         card.setAttribute(
// //           "aria-current",
// //           index === activeIndex ? "true" : "false"
// //         );
// //       });

// //       if (activeNumberRef.current) {
// //         activeNumberRef.current.textContent =
// //           `0${activeIndex + 1} / 05`;
// //       }

// //       const dots = timelineRef.current?.querySelectorAll(".models-timeline-step");

// //       dots?.forEach((dot, index) => {
// //         dot.classList.toggle("is-active", index === activeIndex);
// //       });

// //       const sidebarItems = sidebarRef.current?.querySelectorAll(
// //         ".models-sidebar-item"
// //       );

// //       sidebarItems?.forEach((item, index) => {
// //         item.classList.toggle("is-active", index === activeIndex);
// //       });
// //     };

// //     mm.add("(min-width: 901px)", () => {
// //       gsap.set(cards, {
// //         transformPerspective: 1200,
// //         transformOrigin: "center center",
// //       });

// //       gsap.set(headingRef.current, { opacity: 0, y: 40 });
// //       gsap.set(sidebarRef.current, { opacity: 0, x: -35 });

// //       setActiveCard(0, true);

// //       const trigger = ScrollTrigger.create({
// //         trigger: section,
// //         start: "top top",
// //         end: "+=3800",
// //         pin: scene,
// //         scrub: false,
// //         anticipatePin: 1,
// //         onEnter: () => {
// //           gsap.to(headingRef.current, {
// //             opacity: 1,
// //             y: 0,
// //             duration: 0.8,
// //             ease: "power3.out",
// //           });

// //           gsap.to(sidebarRef.current, {
// //             opacity: 1,
// //             x: 0,
// //             duration: 0.8,
// //             delay: 0.15,
// //             ease: "power3.out",
// //           });
// //         },
// //         onUpdate: (self) => {
// //           const index = Math.min(
// //             businessModels.length - 1,
// //             Math.floor(self.progress * businessModels.length)
// //           );

// //           setActiveCard(index);

// //           if (progressRef.current) {
// //             gsap.to(progressRef.current, {
// //               scaleX: self.progress,
// //               duration: 0.2,
// //               overwrite: true,
// //             });
// //           }
// //         },
// //       });

// //       return () => trigger.kill();
// //     });

// //     mm.add("(max-width: 900px)", () => {
// //       gsap.set(cards, {
// //         clearProps: "all",
// //       });

// //       cards.forEach((card) => card.classList.add("is-active"));
// //     });

// //     return () => mm.revert();
// //   }, [reduceMotion]);

// //   const goToContact = () => {
// //     document.querySelector("#contact")?.scrollIntoView({
// //       behavior: "smooth",
// //       block: "start",
// //     });
// //   };

// //   return (
// //     <section
// //       ref={sectionRef}
// //       className="models-section"
// //       id="business-models"
// //       style={{ "--models-bg-image": `url(${modelsBg})` }}
// //     >
// //       <div ref={sceneRef} className="models-scene">
// //         <div className="models-bg" />
// //         <div className="models-bg-overlay" />
// //         <div className="models-bg-glow models-bg-glow-one" />
// //         <div className="models-bg-glow models-bg-glow-two" />
// //         <div className="models-grain" />

// //         {/* Decorative product image */}
// //         <div className="models-product">
// //           <div className="models-product-glow" />
// //           <img src={heroImage} alt="Goli Soda glass bottles" />
// //         </div>

// //         {/* Header */}
// //         <div className="models-header">
// //           <motion.div
// //             ref={headingRef}
// //             className="models-heading"
// //             initial={reduceMotion ? false : { opacity: 0, y: 25 }}
// //             animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <span className="models-eyebrow">
// //               <span className="models-dot" />
// //               EXPLORE BUSINESS OPPORTUNITIES
// //             </span>

// //             <h2>
// //               Business Models for
// //               <br />
// //               <span>the Goli Soda Industry.</span>
// //             </h2>

// //             <div className="models-heading-line" />

// //             <p>
// //               From manufacturing to distribution, retail and franchise
// //               opportunities, choose the right business model to enter,
// //               grow and scale in the Goli Soda business.
// //             </p>
// //           </motion.div>
// //         </div>

// //         {/* Left navigation */}
// //         <aside ref={sidebarRef} className="models-sidebar">
// //           {businessModels.slice(0, 4).map((model, index) => {
// //             const Icon = model.icon;

// //             return (
// //               <div
// //                 className={`models-sidebar-item ${index === 0 ? "is-active" : ""}`}
// //                 key={model.number}
// //               >
// //                 <span className="models-sidebar-icon">
// //                   <Icon size={22} strokeWidth={1.6} />
// //                 </span>

// //                 <span className="models-sidebar-label">
// //                   {[
// //                     <>Setup & Build<br />Your Unit</>,
// //                     <>Distribute &<br />Expand</>,
// //                     <>Retail &<br />Grow Locally</>,
// //                     <>Scale with<br />Franchise</>,
// //                   ][index]}
// //                 </span>
// //               </div>
// //             );
// //           })}
// //         </aside>

// //         {/* 3D card showcase */}
// //         <div className="models-showcase">
// //           <div className="models-card-stage">
// //             {businessModels.map((model, index) => {
// //               const Icon = model.icon;

// //               return (
// //                 <article
// //                   key={model.number}
// //                   ref={(element) => {
// //                     cardsRef.current[index] = element;
// //                   }}
// //                   className={`model-card ${index === 0 ? "is-active" : ""}`}
// //                   aria-current={index === 0 ? "true" : "false"}
// //                 >
// //                   <div className="model-card-image">
// //                     <img
// //                       src={model.image}
// //                       alt={`${model.title} business`}
// //                       loading="lazy"
// //                     />

// //                     <div className="model-card-image-overlay" />

// //                     <span className="model-card-number">
// //                       {model.number}
// //                     </span>

// //                     <span className="model-card-icon">
// //                       <Icon size={21} />
// //                     </span>
// //                   </div>

// //                   <div className="model-card-body">
// //                     <span className="model-card-subtitle">
// //                       {model.subtitle}
// //                     </span>

// //                     <h3>{model.title}</h3>

// //                     <p>{model.description}</p>

// //                     <ul>
// //                       {model.features.map((feature) => (
// //                         <li key={feature}>
// //                           <CheckCircle2 size={13} />
// //                           {feature}
// //                         </li>
// //                       ))}
// //                     </ul>

// //                     <a href="#contact" className="model-card-link">
// //                       Explore Opportunity
// //                       <span>
// //                         <ArrowUpRight size={17} />
// //                       </span>
// //                     </a>
// //                   </div>
// //                 </article>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         {/* Timeline navigation */}
// //         <div className="models-navigation">
// //           <button
// //             type="button"
// //             className="models-nav-arrow"
// //             aria-label="Previous opportunity"
// //             onClick={() => {
// //               const current = Number(
// //                 activeNumberRef.current?.textContent?.slice(0, 2) || 1
// //               );
// //               const next = Math.max(1, current - 1);
// //               setCardFromButton(next - 1);
// //             }}
// //           >
// //             <ArrowLeft size={22} />
// //           </button>

// //           <div className="models-timeline" ref={timelineRef}>
// //             {businessModels.map((model, index) => (
// //               <div
// //                 className={`models-timeline-step ${index === 0 ? "is-active" : ""}`}
// //                 key={model.number}
// //               >
// //                 <span className="models-timeline-dot" />
// //                 <span className="models-timeline-number">
// //                   {model.number}
// //                 </span>
// //                 <span className="models-timeline-label">
// //                   {model.title}
// //                 </span>
// //               </div>
// //             ))}
// //           </div>

// //           <button
// //             type="button"
// //             className="models-nav-arrow"
// //             aria-label="Next opportunity"
// //             onClick={() => {
// //               const current = Number(
// //                 activeNumberRef.current?.textContent?.slice(0, 2) || 1
// //               );
// //               const next = Math.min(5, current + 1);
// //               setCardFromButton(next - 1);
// //             }}
// //           >
// //             <ArrowRight size={22} />
// //           </button>
// //         </div>

// //         {/* Bottom CTA */}
// //         <div className="models-bottom">
// //           <div className="models-bottom-icon">
// //             <Target size={34} strokeWidth={1.5} />
// //           </div>

// //           <div className="models-bottom-copy">
// //             <span>YOUR BUSINESS JOURNEY STARTS HERE</span>
// //             <h3>
// //               Have an idea?
// //               <em> Let's build your opportunity.</em>
// //             </h3>
// //           </div>

// //           <button
// //             type="button"
// //             className="models-cta"
// //             onClick={goToContact}
// //           >
// //             Discuss Your Business Idea
// //             <ArrowUpRight size={19} />
// //           </button>
// //         </div>

// //         {/* Progress */}
// //         <div className="models-progress">
// //           <span className="models-progress-track" />
// //           <span
// //             ref={progressRef}
// //             className="models-progress-fill"
// //           />
// //         </div>

// //         <div className="models-counter">
// //           <span ref={activeNumberRef}>01 / 05</span>
// //           <span>BUSINESS OPPORTUNITIES</span>
// //         </div>
// //       </div>
// //     </section>
// //   );

// //   function setCardFromButton(index) {
// //     const section = sectionRef.current;
// //     if (!section) return;

// //     const trigger = ScrollTrigger.getAll().find(
// //       (item) => item.trigger === section
// //     );

// //     if (!trigger) {
// //       const cards = cardsRef.current.filter(Boolean);
// //       cards.forEach((card, cardIndex) => {
// //         const distance = cardIndex - index;
// //         const absDistance = Math.abs(distance);

// //         gsap.to(card, {
// //           x: distance * 215,
// //           y: absDistance * 13,
// //           rotationZ: distance * -7,
// //           rotationY: distance * -5,
// //           scale: Math.max(0.72, 1 - absDistance * 0.105),
// //           opacity: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
// //           zIndex: 20 - absDistance,
// //           duration: 0.55,
// //           ease: "power3.out",
// //           overwrite: true,
// //         });

// //         card.classList.toggle("is-active", cardIndex === index);
// //       });

// //       if (activeNumberRef.current) {
// //         activeNumberRef.current.textContent = `0${index + 1} / 05`;
// //       }
// //     } else {
// //       const progress = (index + 0.5) / businessModels.length;
// //       const targetY =
// //         trigger.start + (trigger.end - trigger.start) * progress;

// //       window.scrollTo({
// //         top: targetY,
// //         behavior: "smooth",
// //       });
// //     }
// //   }
// // }

// // export default BusinessModels;




// import { useLayoutEffect, useRef } from "react";
// import { useReducedMotion } from "framer-motion";
// import {
//   Factory,
//   Truck,
//   Store,
//   Handshake,
//   Package,
//   ArrowUpRight,
//   ArrowLeft,
//   ArrowRight,
//   CheckCircle2,
//   Target,
// } from "lucide-react";

// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import "./BusinessModels.css";

// import modelsBg from "../assets/bbb.png";
// import heroImage from "../assets/heroimage.png";
// import manufacturingImage from "../assets/ser4.png";
// import distributionImage from "../assets/ser5.png";
// import retailImage from "../assets/ser6.png";
// import franchiseImage from "../assets/ser4.png";
// import whiteLabelImage from "../assets/businness.png";

// gsap.registerPlugin(ScrollTrigger);

// const businessModels = [
//   {
//     number: "01",
//     icon: Factory,
//     title: "Manufacturing",
//     subtitle: "BUILD YOUR OWN PRODUCTION UNIT",
//     description:
//       "Build your own Goli Soda production unit with equipment, facility planning, production workflow and packaging support.",
//     image: manufacturingImage,
//     features: [
//       "Manufacturing unit setup",
//       "Equipment and facility planning",
//       "Production workflow",
//       "Packaging and quality standards",
//     ],
//   },
//   {
//     number: "02",
//     icon: Truck,
//     title: "Distributor",
//     subtitle: "BUILD YOUR MARKET NETWORK",
//     description:
//       "Become a distributor or agency partner and build a strong supply network across retailers and outlets.",
//     image: distributionImage,
//     features: [
//       "Distributor and agency opportunities",
//       "Retailer network development",
//       "Territory and market planning",
//       "Supply chain coordination",
//     ],
//   },
//   {
//     number: "03",
//     icon: Store,
//     title: "Retail",
//     subtitle: "CONNECT WITH CUSTOMERS",
//     description:
//       "Start a retail outlet and bring the Goli Soda experience directly to customers with the right setup and product range.",
//     image: retailImage,
//     features: [
//       "Retail outlet planning",
//       "Location selection guidance",
//       "Product and flavour selection",
//       "Customer-focused positioning",
//     ],
//   },
//   {
//     number: "04",
//     icon: Handshake,
//     title: "Franchise",
//     subtitle: "GROW WITH A BUSINESS PARTNER",
//     description:
//       "Explore franchise opportunities with guidance for design, equipment, branding, staff training and operations.",
//     image: franchiseImage,
//     features: [
//       "Plant and outlet design",
//       "Equipment and branding support",
//       "Initial raw-material supply",
//       "Staff training and operations",
//     ],
//   },
//   {
//     number: "05",
//     icon: Package,
//     title: "White Label",
//     subtitle: "BUILD YOUR OWN BRAND",
//     description:
//       "Manufacture and package Goli Soda products under another brand's identity with bulk production support.",
//     image: whiteLabelImage,
//     features: [
//       "Private-label manufacturing",
//       "Partner brand packaging",
//       "Bulk and case-volume supply",
//       "Production opportunities",
//     ],
//   },
// ];

// function BusinessModels() {
//   const sectionRef = useRef(null);
//   const sceneRef = useRef(null);
//   const headingRef = useRef(null);
//   const cardsRef = useRef([]);
//   const sidebarRef = useRef(null);
//   const timelineRef = useRef(null);
//   const progressRef = useRef(null);
//   const activeNumberRef = useRef(null);
//   const reduceMotion = useReducedMotion();

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const scene = sceneRef.current;

//     if (!section || !scene || reduceMotion) return;

//     const cards = cardsRef.current.filter(Boolean);
//     if (!cards.length) return;

//     const mm = gsap.matchMedia(section);

//     let lastActiveIndex = -1;
//     const getCardShift = () => {
//       const cardWidth = cards[0]?.getBoundingClientRect().width || 470;
//       return Math.min(cardWidth * 0.46, 215);
//     };

//     const setActiveCard = (activeIndex, immediate = false) => {
//       if (!cards.length) return;

//       // Avoid creating fresh GSAP tweens on every ScrollTrigger update.
//       if (!immediate && activeIndex === lastActiveIndex) return;
//       lastActiveIndex = activeIndex;

//       cards.forEach((card, index) => {
//         const distance = index - activeIndex;
//         const absDistance = Math.abs(distance);

//         gsap.to(card, {
//           x: distance * getCardShift(),
//           y: absDistance * 13,
//           rotationZ: distance * -7,
//           rotationY: distance * -5,
//           scale: Math.max(0.72, 1 - absDistance * 0.105),
//           autoAlpha: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
//           zIndex: 20 - absDistance,
//           duration: immediate ? 0 : 0.62,
//           ease: "power3.out",
//           overwrite: "auto",
//         });

//         card.classList.toggle("is-active", index === activeIndex);
//         card.setAttribute("aria-current", index === activeIndex ? "true" : "false");
//       });

//       if (activeNumberRef.current) {
//         activeNumberRef.current.textContent =
//           `0${activeIndex + 1} / 0${businessModels.length}`;
//       }

//       const dots = timelineRef.current?.querySelectorAll(".models-timeline-step");
//       dots?.forEach((dot, index) => {
//         dot.classList.toggle("is-active", index === activeIndex);
//       });

//       const sidebarItems = sidebarRef.current?.querySelectorAll(".models-sidebar-item");
//       sidebarItems?.forEach((item, index) => {
//         item.classList.toggle("is-active", index === activeIndex);
//       });
//     };

//     mm.add("(min-width: 901px)", () => {
//       gsap.set(cards, {
//         transformPerspective: 1200,
//         transformOrigin: "center center",
//       });

//       gsap.set(headingRef.current, { autoAlpha: 0, y: 40 });
//       gsap.set(sidebarRef.current, { autoAlpha: 0, x: -35 });
//       gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });

//       setActiveCard(0, true);

//       const progressSetter = progressRef.current
//         ? gsap.quickTo(progressRef.current, "scaleX", {
//             duration: 0.18,
//             ease: "power2.out",
//           })
//         : null;

//       const revealHeading = () => {
//         gsap.to(headingRef.current, {
//           autoAlpha: 1,
//           y: 0,
//           duration: 0.85,
//           ease: "power3.out",
//           overwrite: "auto",
//         });

//         gsap.to(sidebarRef.current, {
//           autoAlpha: 1,
//           x: 0,
//           duration: 0.85,
//           delay: 0.12,
//           ease: "power3.out",
//           overwrite: "auto",
//         });
//       };

//       const trigger = ScrollTrigger.create({
//         id: "business-models-pinned-sequence",
//         trigger: section,
//         start: "top top",
//         end: () => `+=${Math.max(window.innerHeight * 4.8, 3800)}`,
//         pin: scene,
//         pinSpacing: true,
//         scrub: false,
//         anticipatePin: 1,
//         invalidateOnRefresh: true,
//         onEnter: revealHeading,
//         onEnterBack: revealHeading,
//         onUpdate: (self) => {
//           const index = Math.min(
//             businessModels.length - 1,
//             Math.floor(self.progress * businessModels.length)
//           );

//           setActiveCard(index);
//           progressSetter?.(self.progress);
//         },
//         onRefresh: (self) => {
//           const index = Math.min(
//             businessModels.length - 1,
//             Math.floor(self.progress * businessModels.length)
//           );
//           setActiveCard(index, true);
//           if (progressRef.current) {
//             gsap.set(progressRef.current, { scaleX: self.progress });
//           }
//         },
//       });

//       return () => trigger.kill();
//     });

//     mm.add("(max-width: 900px)", () => {
//       gsap.set(cards, {
//         clearProps: "all",
//       });

//       cards.forEach((card) => card.classList.add("is-active"));
//     });

//     return () => mm.revert();
//   }, [reduceMotion]);

//   const goToContact = () => {
//     document.querySelector("#contact")?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className="models-section"
//       id="business-models"
//       style={{ "--models-bg-image": `url(${modelsBg})` }}
//     >
//       <div ref={sceneRef} className="models-scene">
//         <div className="models-bg" />
//         <div className="models-bg-overlay" />
//         <div className="models-bg-glow models-bg-glow-one" />
//         <div className="models-bg-glow models-bg-glow-two" />
//         <div className="models-grain" />

//         {/* Decorative product image */}
//         <div className="models-product">
//           <div className="models-product-glow" />
//           <img src={heroImage} alt="Goli Soda glass bottles" />
//         </div>

//         {/* Header */}
//         <div className="models-header">
//           <div
//             ref={headingRef}
//             className="models-heading"
//           >
//             <span className="models-eyebrow">
//               <span className="models-dot" />
//               EXPLORE BUSINESS OPPORTUNITIES
//             </span>

//             <h2>
//               Business Models for
//               <br />
//               <span>the Goli Soda Industry.</span>
//             </h2>

//             <div className="models-heading-line" />

//             <p>
//               From manufacturing to distribution, retail and franchise
//               opportunities, choose the right business model to enter,
//               grow and scale in the Goli Soda business.
//             </p>
//           </div>
//         </div>

//         {/* Left navigation */}
//         <aside ref={sidebarRef} className="models-sidebar">
//           {businessModels.slice(0, 4).map((model, index) => {
//             const Icon = model.icon;

//             return (
//               <div
//                 className={`models-sidebar-item ${index === 0 ? "is-active" : ""}`}
//                 key={model.number}
//               >
//                 <span className="models-sidebar-icon">
//                   <Icon size={22} strokeWidth={1.6} />
//                 </span>

//                 <span className="models-sidebar-label">
//                   {[
//                     <>Setup & Build<br />Your Unit</>,
//                     <>Distribute &<br />Expand</>,
//                     <>Retail &<br />Grow Locally</>,
//                     <>Scale with<br />Franchise</>,
//                   ][index]}
//                 </span>
//               </div>
//             );
//           })}
//         </aside>

//         {/* 3D card showcase */}
//         <div className="models-showcase">
//           <div className="models-card-stage">
//             {businessModels.map((model, index) => {
//               const Icon = model.icon;

//               return (
//                 <article
//                   key={model.number}
//                   ref={(element) => {
//                     cardsRef.current[index] = element;
//                   }}
//                   className={`model-card ${index === 0 ? "is-active" : ""}`}
//                   aria-current={index === 0 ? "true" : "false"}
//                 >
//                   <div className="model-card-image">
//                     <img
//                       src={model.image}
//                       alt={`${model.title} business`}
//                       loading="lazy"
//                     />

//                     <div className="model-card-image-overlay" />

//                     <span className="model-card-number">
//                       {model.number}
//                     </span>

//                     <span className="model-card-icon">
//                       <Icon size={21} />
//                     </span>
//                   </div>

//                   <div className="model-card-body">
//                     <span className="model-card-subtitle">
//                       {model.subtitle}
//                     </span>

//                     <h3>{model.title}</h3>

//                     <p>{model.description}</p>

//                     <ul>
//                       {model.features.map((feature) => (
//                         <li key={feature}>
//                           <CheckCircle2 size={13} />
//                           {feature}
//                         </li>
//                       ))}
//                     </ul>

//                     <a href="#contact" className="model-card-link">
//                       Explore Opportunity
//                       <span>
//                         <ArrowUpRight size={17} />
//                       </span>
//                     </a>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         </div>

//         {/* Timeline navigation */}
//         <div className="models-navigation">
//           <button
//             type="button"
//             className="models-nav-arrow"
//             aria-label="Previous opportunity"
//             onClick={() => {
//               const current = Number(
//                 activeNumberRef.current?.textContent?.slice(0, 2) || 1
//               );
//               const next = Math.max(1, current - 1);
//               setCardFromButton(next - 1);
//             }}
//           >
//             <ArrowLeft size={22} />
//           </button>

//           <div className="models-timeline" ref={timelineRef}>
//             {businessModels.map((model, index) => (
//               <div
//                 className={`models-timeline-step ${index === 0 ? "is-active" : ""}`}
//                 key={model.number}
//               >
//                 <span className="models-timeline-dot" />
//                 <span className="models-timeline-number">
//                   {model.number}
//                 </span>
//                 <span className="models-timeline-label">
//                   {model.title}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <button
//             type="button"
//             className="models-nav-arrow"
//             aria-label="Next opportunity"
//             onClick={() => {
//               const current = Number(
//                 activeNumberRef.current?.textContent?.slice(0, 2) || 1
//               );
//               const next = Math.min(5, current + 1);
//               setCardFromButton(next - 1);
//             }}
//           >
//             <ArrowRight size={22} />
//           </button>
//         </div>

//         {/* Bottom CTA */}
//         <div className="models-bottom">
//           <div className="models-bottom-icon">
//             <Target size={34} strokeWidth={1.5} />
//           </div>

//           <div className="models-bottom-copy">
//             <span>YOUR BUSINESS JOURNEY STARTS HERE</span>
//             <h3>
//               Have an idea?
//               <em> Let's build your opportunity.</em>
//             </h3>
//           </div>

//           <button
//             type="button"
//             className="models-cta"
//             onClick={goToContact}
//           >
//             Discuss Your Business Idea
//             <ArrowUpRight size={19} />
//           </button>
//         </div>

//         {/* Progress */}
//         <div className="models-progress">
//           <span className="models-progress-track" />
//           <span
//             ref={progressRef}
//             className="models-progress-fill"
//           />
//         </div>

//         <div className="models-counter">
//           <span ref={activeNumberRef}>01 / 05</span>
//           <span>BUSINESS OPPORTUNITIES</span>
//         </div>
//       </div>
//     </section>
//   );

//   function setCardFromButton(index) {
//     const section = sectionRef.current;
//     if (!section) return;

//     const trigger = ScrollTrigger.getAll().find(
//       (item) => item.trigger === section
//     );

//     if (!trigger) {
//       const cards = cardsRef.current.filter(Boolean);
//       const cardShift = Math.min(
//         (cards[0]?.getBoundingClientRect().width || 470) * 0.46,
//         215
//       );

//       cards.forEach((card, cardIndex) => {
//         const distance = cardIndex - index;
//         const absDistance = Math.abs(distance);

//         gsap.to(card, {
//           x: distance * cardShift,
//           y: absDistance * 13,
//           rotationZ: distance * -7,
//           rotationY: distance * -5,
//           scale: Math.max(0.72, 1 - absDistance * 0.105),
//           opacity: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
//           zIndex: 20 - absDistance,
//           duration: 0.55,
//           ease: "power3.out",
//           overwrite: true,
//         });

//         card.classList.toggle("is-active", cardIndex === index);
//       });

//       if (activeNumberRef.current) {
//         activeNumberRef.current.textContent = `0${index + 1} / 05`;
//       }
//     } else {
//       const progress = (index + 0.5) / businessModels.length;
//       const targetY =
//         trigger.start + (trigger.end - trigger.start) * progress;

//       window.scrollTo({
//         top: targetY,
//         behavior: "smooth",
//       });
//     }
//   }
// }

// export default BusinessModels;




import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Factory,
  Truck,
  Store,
  Handshake,
  Package,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./BusinessModels.css";

import modelsBg from "../assets/audiencebg.png";
import heroImage from "../assets/heroimage.png";
import manufacturingImage from "../assets/b1.png";
import distributionImage from "../assets/b2.png";
import retailImage from "../assets/b3.png";
import franchiseImage from "../assets/b4.png";
import whiteLabelImage from "../assets/b5.png";

gsap.registerPlugin(ScrollTrigger);

const businessModels = [
  {
    number: "01",
    icon: Factory,
    title: "Manufacturing",
    subtitle: "BUILD YOUR OWN PRODUCTION UNIT",
    description:
      "Build your own Goli Soda production unit with equipment, facility planning, production workflow and packaging support.",
    image: manufacturingImage,
    features: [
      "Manufacturing unit setup",
      "Equipment and facility planning",
      "Production workflow",
      "Packaging and quality standards",
    ],
  },
  {
    number: "02",
    icon: Truck,
    title: "Distributor",
    subtitle: "BUILD YOUR MARKET NETWORK",
    description:
      "Become a distributor or agency partner and build a strong supply network across retailers and outlets.",
    image: distributionImage,
    features: [
      "Distributor and agency opportunities",
      "Retailer network development",
      "Territory and market planning",
      "Supply chain coordination",
    ],
  },
  {
    number: "03",
    icon: Store,
    title: "Retail",
    subtitle: "CONNECT WITH CUSTOMERS",
    description:
      "Start a retail outlet and bring the Goli Soda experience directly to customers with the right setup and product range.",
    image: retailImage,
    features: [
      "Retail outlet planning",
      "Location selection guidance",
      "Product and flavour selection",
      "Customer-focused positioning",
    ],
  },
  {
    number: "04",
    icon: Handshake,
    title: "Franchise",
    subtitle: "GROW WITH A BUSINESS PARTNER",
    description:
      "Explore franchise opportunities with guidance for design, equipment, branding, staff training and operations.",
    image: franchiseImage,
    features: [
      "Plant and outlet design",
      "Equipment and branding support",
      "Initial raw-material supply",
      "Staff training and operations",
    ],
  },
  {
    number: "05",
    icon: Package,
    title: "White Label",
    subtitle: "BUILD YOUR OWN BRAND",
    description:
      "Manufacture and package Goli Soda products under another brand's identity with bulk production support.",
    image: whiteLabelImage,
    features: [
      "Private-label manufacturing",
      "Partner brand packaging",
      "Bulk and case-volume supply",
      "Production opportunities",
    ],
  },
];

function BusinessModels() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const sidebarRef = useRef(null);
  const timelineRef = useRef(null);
  const progressRef = useRef(null);
  const activeNumberRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene || reduceMotion) return;

    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    const mm = gsap.matchMedia(section);

    let lastActiveIndex = -1;
    const getCardShift = () => {
      const cardWidth = cards[0]?.getBoundingClientRect().width || 470;
      return Math.min(cardWidth * 0.43, 205);
    };

    const setActiveCard = (activeIndex, immediate = false) => {
      if (!cards.length) return;

      // Avoid creating fresh GSAP tweens on every ScrollTrigger update.
      if (!immediate && activeIndex === lastActiveIndex) return;
      lastActiveIndex = activeIndex;

      cards.forEach((card, index) => {
        const distance = index - activeIndex;
        const absDistance = Math.abs(distance);

        gsap.to(card, {
          x: distance * getCardShift(),
          y: absDistance * 13,
          rotationZ: distance * -7,
          rotationY: distance * -5,
          scale: Math.max(0.72, 1 - absDistance * 0.105),
          autoAlpha: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
          zIndex: 20 - absDistance,
          duration: immediate ? 0 : 0.62,
          ease: "power3.out",
          overwrite: "auto",
        });

        card.classList.toggle("is-active", index === activeIndex);
        card.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      });

      if (activeNumberRef.current) {
        activeNumberRef.current.textContent =
          `0${activeIndex + 1} / 0${businessModels.length}`;
      }

      const dots = timelineRef.current?.querySelectorAll(".models-timeline-step");
      dots?.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === activeIndex);
      });

      const sidebarItems = sidebarRef.current?.querySelectorAll(".models-sidebar-item");
      sidebarItems?.forEach((item, index) => {
        item.classList.toggle("is-active", index === activeIndex);
      });
    };

    mm.add("(min-width: 901px)", () => {
      gsap.set(cards, {
        transformPerspective: 1200,
        transformOrigin: "center center",
      });

      gsap.set(headingRef.current, { autoAlpha: 0, y: 40 });
      gsap.set(sidebarRef.current, { autoAlpha: 0, x: -35 });
      gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });

      gsap.set(cards, { autoAlpha: 1, x: 0, y: 0, rotationZ: 0, rotationY: 0, scale: 1 });
      setActiveCard(0, true);

      const progressSetter = progressRef.current
        ? gsap.quickTo(progressRef.current, "scaleX", {
            duration: 0.18,
            ease: "power2.out",
          })
        : null;

      const revealHeading = () => {
        gsap.to(headingRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(sidebarRef.current, {
          autoAlpha: 1,
          x: 0,
          duration: 0.85,
          delay: 0.12,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const trigger = ScrollTrigger.create({
        id: "business-models-pinned-sequence",
        trigger: section,
        start: "top top",
        end: () => `+=${Math.max(window.innerHeight * 4.8, 3800)}`,
        pin: scene,
        pinSpacing: true,
        scrub: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: revealHeading,
        onEnterBack: revealHeading,
        onUpdate: (self) => {
          const index = Math.min(
            businessModels.length - 1,
            Math.floor(self.progress * businessModels.length)
          );

          setActiveCard(index);
          progressSetter?.(self.progress);
        },
        onRefresh: (self) => {
          const index = Math.min(
            businessModels.length - 1,
            Math.floor(self.progress * businessModels.length)
          );
          setActiveCard(index, true);
          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleX: self.progress });
          }
        },
      });

      return () => trigger.kill();
    });

    mm.add("(max-width: 900px)", () => {
      gsap.set(cards, {
        clearProps: "all",
      });

      cards.forEach((card) => card.classList.add("is-active"));
    });

    return () => mm.revert();
  }, [reduceMotion]);

  const goToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="models-section"
      id="business-models"
      style={{ "--models-bg-image": `url(${modelsBg})` }}
    >
      <div ref={sceneRef} className="models-scene">
        <div className="models-bg" />
        <div className="models-bg-overlay" />
        <div className="models-bg-glow models-bg-glow-one" />
        <div className="models-bg-glow models-bg-glow-two" />
        <div className="models-grain" />

        {/* Decorative product image */}
        <div className="models-product">
          <div className="models-product-glow" />
          <img src={heroImage} alt="Goli Soda glass bottles" />
        </div>

        {/* Header */}
        <div className="models-header">
          <div
            ref={headingRef}
            className="models-heading"
          >
            <span className="models-eyebrow">
              <span className="models-dot" />
              EXPLORE BUSINESS OPPORTUNITIES
            </span>

            <h2>
              Business Models for
              <br />
              <span>the Goli Soda Industry.</span>
            </h2>

            <div className="models-heading-line" />

            <p>
              From manufacturing to distribution, retail and franchise
              opportunities, choose the right business model to enter,
              grow and scale in the Goli Soda business.
            </p>
          </div>
        </div>

        {/* Left navigation */}
        <aside ref={sidebarRef} className="models-sidebar">
          {businessModels.map((model, index) => {
            const Icon = model.icon;

            return (
              <div
                className={`models-sidebar-item ${index === 0 ? "is-active" : ""}`}
                key={model.number}
              >
                <span className="models-sidebar-icon">
                  <Icon size={22} strokeWidth={1.6} />
                </span>

                <span className="models-sidebar-label">
                  {[
                    <>Setup & Build<br />Your Unit</>,
                    <>Distribute &<br />Expand</>,
                    <>Retail &<br />Grow Locally</>,
                    <>Scale with<br />Franchise</>,
                    <>Build Your<br />Own Brand</>,
                  ][index]}
                </span>
              </div>
            );
          })}
        </aside>

        {/* 3D card showcase */}
        <div className="models-showcase">
          <div className="models-card-stage">
            {businessModels.map((model, index) => {
              const Icon = model.icon;

              return (
                <article
                  key={model.number}
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                  className={`model-card ${index === 0 ? "is-active" : ""}`}
                  aria-current={index === 0 ? "true" : "false"}
                >
                  <div className="model-card-image">
                    <img
                      src={model.image}
                      alt={`${model.title} business`}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />

                    <div className="model-card-image-overlay" />

                    <span className="model-card-number">
                      {model.number}
                    </span>

                    <span className="model-card-icon">
                      <Icon size={21} />
                    </span>
                  </div>

                  <div className="model-card-body">
                    <span className="model-card-subtitle">
                      {model.subtitle}
                    </span>

                    <h3>{model.title}</h3>

                    <p>{model.description}</p>

                    <ul>
                      {model.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={13} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a href="#contact" className="model-card-link">
                      Explore Opportunity
                      <span>
                        <ArrowUpRight size={17} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Timeline navigation */}
        <div className="models-navigation">
          <button
            type="button"
            className="models-nav-arrow"
            aria-label="Previous opportunity"
            onClick={() => {
              const current = Number(
                activeNumberRef.current?.textContent?.slice(0, 2) || 1
              );
              const next = Math.max(1, current - 1);
              setCardFromButton(next - 1);
            }}
          >
            <ArrowLeft size={22} />
          </button>

          <div className="models-timeline" ref={timelineRef}>
            {businessModels.map((model, index) => (
              <div
                className={`models-timeline-step ${index === 0 ? "is-active" : ""}`}
                key={model.number}
              >
                <span className="models-timeline-dot" />
                <span className="models-timeline-number">
                  {model.number}
                </span>
                <span className="models-timeline-label">
                  {model.title}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="models-nav-arrow"
            aria-label="Next opportunity"
            onClick={() => {
              const current = Number(
                activeNumberRef.current?.textContent?.slice(0, 2) || 1
              );
              const next = Math.min(5, current + 1);
              setCardFromButton(next - 1);
            }}
          >
            <ArrowRight size={22} />
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="models-bottom">
          <div className="models-bottom-icon">
            <Target size={34} strokeWidth={1.5} />
          </div>

          <div className="models-bottom-copy">
            <span>YOUR BUSINESS JOURNEY STARTS HERE</span>
            <h3>
              Have an idea?
              <em> Let's build your opportunity.</em>
            </h3>
          </div>

          <button
            type="button"
            className="models-cta"
            onClick={goToContact}
          >
            Discuss Your Business Idea
            <ArrowUpRight size={19} />
          </button>
        </div>

        {/* Progress */}
        <div className="models-progress">
          <span className="models-progress-track" />
          <span
            ref={progressRef}
            className="models-progress-fill"
          />
        </div>

        <div className="models-counter">
          <span ref={activeNumberRef}>01 / 05</span>
          <span>BUSINESS OPPORTUNITIES</span>
        </div>
      </div>
    </section>
  );

  function setCardFromButton(index) {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.getAll().find(
      (item) => item.trigger === section
    );

    if (!trigger) {
      const cards = cardsRef.current.filter(Boolean);
      const cardShift = Math.min(
        (cards[0]?.getBoundingClientRect().width || 470) * 0.46,
        215
      );

      cards.forEach((card, cardIndex) => {
        const distance = cardIndex - index;
        const absDistance = Math.abs(distance);

        gsap.to(card, {
          x: distance * cardShift,
          y: absDistance * 13,
          rotationZ: distance * -7,
          rotationY: distance * -5,
          scale: Math.max(0.72, 1 - absDistance * 0.105),
          opacity: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
          zIndex: 20 - absDistance,
          duration: 0.55,
          ease: "power3.out",
          overwrite: true,
        });

        card.classList.toggle("is-active", cardIndex === index);
      });

      if (activeNumberRef.current) {
        activeNumberRef.current.textContent = `0${index + 1} / 05`;
      }
    } else {
      const progress = (index + 0.5) / businessModels.length;
      const targetY =
        trigger.start + (trigger.end - trigger.start) * progress;

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    }
  }
}

export default BusinessModels;
