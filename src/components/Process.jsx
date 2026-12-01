
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   MessageCircle,
// //   Search,
// //   ClipboardList,
// //   Factory,
// //   TrendingUp,
// //   ArrowUpRight,
// //   Rocket,
// // } from "lucide-react";

// // import "./Process.css";

// // const steps = [
// //   {
// //     number: "01",
// //     icon: MessageCircle,
// //     title: "Initial Discussion",
// //     description:
// //       "Share your business idea, goals, budget considerations, and vision for entering the Goli Soda industry.",
// //     image:
// //       "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=85",
// //     label: "SHARE YOUR VISION",
// //   },
// //   {
// //     number: "02",
// //     icon: Search,
// //     title: "Opportunity Assessment",
// //     description:
// //       "Explore suitable business models, target markets, operational requirements, and potential challenges.",
// //     image:
// //       "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85",
// //     label: "EXPLORE THE MARKET",
// //   },
// //   {
// //     number: "03",
// //     icon: ClipboardList,
// //     title: "Business Planning",
// //     description:
// //       "Outline your business structure, resource requirements, distribution approach, and implementation priorities.",
// //     image:
// //       "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=85",
// //     label: "CREATE YOUR ROADMAP",
// //   },
// //   {
// //     number: "04",
// //     icon: Factory,
// //     title: "Setup Guidance",
// //     description:
// //       "Review practical considerations for manufacturing, retail operations, distribution, or franchise development.",
// //     image:
// //       "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=700&q=85",
// //     label: "BUILD YOUR BUSINESS",
// //   },
// //   {
// //     number: "05",
// //     icon: TrendingUp,
// //     title: "Growth Strategy",
// //     description:
// //       "Identify next steps for market development, business improvement, and potential expansion.",
// //     image:
// //       "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=85",
// //     label: "PLAN YOUR NEXT STAGE",
// //   },
// // ];

// // function Process() {
// //   const reduceMotion = useReducedMotion();

// //   return (
// //     <section className="process-section" id="process">
// //       {/* Decorative background */}
// //       <div className="process-background" aria-hidden="true">
// //         <span className="process-bubble process-bubble-one" />
// //         <span className="process-bubble process-bubble-two" />
// //         <span className="process-bubble process-bubble-three" />
// //         <span className="process-background-orb" />
// //       </div>

// //       <div className="process-container">
// //         {/* Section heading */}
// //         <motion.div
// //           className="process-heading"
// //           initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.65 }}
// //         >
// //           <span className="process-eyebrow">
// //             <span className="process-eyebrow-dot" />
// //             OUR CONSULTANCY APPROACH
// //           </span>

// //           <h2>
// //             From Idea to
// //             <br />
// //             <span>Business Roadmap.</span>
// //           </h2>

// //           <div className="process-heading-underline" />

// //           <p>
// //             A structured approach to understanding your goals, evaluating
// //             opportunities, and planning your next steps in the Goli Soda
// //             business.
// //           </p>
// //         </motion.div>

// //         {/* Five-step journey */}
// //         <div className="process-grid">
// //           {steps.map((step, index) => {
// //             const Icon = step.icon;

// //             return (
// //               <motion.article
// //                 className="process-card"
// //                 key={step.number}
// //                 initial={{
// //                   opacity: 0,
// //                   y: reduceMotion ? 0 : 24,
// //                 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true, amount: 0.12 }}
// //                 transition={{
// //                   duration: 0.5,
// //                   delay: reduceMotion ? 0 : index * 0.08,
// //                 }}
// //               >
// //                 <div className="process-card-visual">
// //                   <img
// //                     className="process-card-image"
// //                     src={step.image}
// //                     alt=""
// //                     loading="lazy"
// //                   />

// //                   <div className="process-card-image-overlay" />

// //                   <span className="process-card-number">
// //                     {step.number}
// //                   </span>

// //                   <span className="process-icon">
// //                     <Icon size={24} strokeWidth={1.9} />
// //                   </span>
// //                 </div>

// //                 <div className="process-card-content">
// //                   <span className="process-card-label">
// //                     {step.label}
// //                   </span>

// //                   <h3>{step.title}</h3>

// //                   <p>{step.description}</p>

// //                   <a
// //                     href="#contact"
// //                     className="process-card-link"
// //                     aria-label={`Discuss ${step.title}`}
// //                   >
// //                     Learn More
// //                     <ArrowUpRight size={17} />
// //                   </a>
// //                 </div>

// //                 {index < steps.length - 1 && (
// //                   <span className="process-card-connector">
// //                     <ArrowUpRight size={19} />
// //                   </span>
// //                 )}
// //               </motion.article>
// //             );
// //           })}
// //         </div>

// //         {/* Bottom CTA banner */}
// //         <motion.div
// //           className="process-bottom"
// //           initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.55 }}
// //         >
// //           <div className="process-bottom-icon">
// //             <Rocket size={29} strokeWidth={1.8} />
// //           </div>

// //           <div className="process-bottom-content">
// //             <span>YOUR BUSINESS JOURNEY STARTS HERE</span>
// //             <h3>Have an idea? Let's plan your next move.</h3>
// //           </div>

// //           <a href="#contact" className="process-cta">
// //             Start a Conversation
// //             <ArrowUpRight size={19} />
// //           </a>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Process;


// import { motion, useReducedMotion } from "framer-motion";
// import {
//   MessageCircle,
//   Search,
//   ClipboardList,
//   Factory,
//   TrendingUp,
//   ArrowUpRight,
//   Rocket,
// } from "lucide-react";

// import "./Process.css";

// const steps = [
//   {
//     number: "01",
//     icon: MessageCircle,
//     title: "Connect With Us",
//     description:
//       "Tell us about your business interests, investment expectations, preferred location and vision for entering the Goli Soda industry.",
//     image:
//       "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=85",
//     label: "LET'S START A CONVERSATION",
//     points: ["Understand your goals", "Discuss your expectations"],
//   },
//   {
//     number: "02",
//     icon: Search,
//     title: "Choose Your Business Model",
//     description:
//       "Explore the right opportunity for your goals, whether it is beverage manufacturing, distribution, a retail outlet, franchise or private-label production.",
//     image:
//       "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85",
//     label: "FIND YOUR OPPORTUNITY",
//     points: ["Compare business models", "Identify your direction"],
//   },
//   {
//     number: "03",
//     icon: ClipboardList,
//     title: "Market & Business Planning",
//     description:
//       "Evaluate your target location, customer segments, potential sales channels, resource requirements and the practical considerations of your chosen model.",
//     image:
//       "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=85",
//     label: "PLAN WITH CLARITY",
//     points: ["Location and market assessment", "Business requirements"],
//   },
//   {
//     number: "04",
//     icon: Factory,
//     title: "Setup & Operational Guidance",
//     description:
//       "Understand the requirements for production equipment, bottling, packaging, branding, outlet planning, raw materials and distribution operations.",
//     image:
//       "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=700&q=85",
//     label: "PREPARE FOR EXECUTION",
//     points: ["Setup and resource planning", "Operational guidance"],
//   },
//   {
//     number: "05",
//     icon: TrendingUp,
//     title: "Launch & Growth Planning",
//     description:
//       "Plan your market entry, retailer connections, promotional activities and next steps for developing your Goli Soda business.",
//     image:
//       "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=85",
//     label: "MOVE TOWARDS GROWTH",
//     points: ["Market development", "Expansion opportunities"],
//   },
// ];

// function Process() {
//   const reduceMotion = useReducedMotion();

//   const reveal = {
//     hidden: {
//       opacity: 0,
//       y: reduceMotion ? 0 : 30,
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

//   return (
//     <section className="process-section" id="process">
//       {/* Cinematic background */}
//       <div className="process-background" aria-hidden="true">
//         <span className="process-bubble process-bubble-one" />
//         <span className="process-bubble process-bubble-two" />
//         <span className="process-bubble process-bubble-three" />
//         <span className="process-background-orb" />
//       </div>

//       <div className="process-container">

//         {/* Section heading */}
//         <motion.div
//           className="process-heading"
//           variants={{
//             hidden: {},
//             visible: {
//               transition: {
//                 staggerChildren: reduceMotion ? 0 : 0.12,
//               },
//             },
//           }}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <motion.span
//             className="process-eyebrow"
//             variants={reveal}
//           >
//             <span className="process-eyebrow-dot" />
//             YOUR BUSINESS JOURNEY
//           </motion.span>

//           <motion.h2 variants={reveal}>
//             From First Conversation
//             <br />
//             <span>To Business Growth.</span>
//           </motion.h2>

//           <motion.div
//             className="process-heading-underline"
//             variants={reveal}
//           />

//           <motion.p variants={reveal}>
//             Building a business starts with the right decisions.
//             Discover how we help you explore opportunities, understand
//             requirements and plan your journey in the Goli Soda industry.
//           </motion.p>
//         </motion.div>

//         {/* Five-step business journey */}
//         <motion.div
//           className="process-grid"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.1 }}
//           variants={{
//             hidden: {},
//             visible: {
//               transition: {
//                 staggerChildren: reduceMotion ? 0 : 0.13,
//               },
//             },
//           }}
//         >
//           {steps.map((step, index) => {
//             const Icon = step.icon;

//             return (
//               <motion.article
//                 className="process-card"
//                 key={step.number}
//                 variants={reveal}
//                 whileHover={
//                   reduceMotion
//                     ? {}
//                     : {
//                         y: -8,
//                         transition: {
//                           duration: 0.3,
//                           ease: "easeOut",
//                         },
//                       }
//                 }
//               >
//                 <div className="process-card-visual">
//                   <img
//                     className="process-card-image"
//                     src={step.image}
//                     alt={step.title}
//                     loading="lazy"
//                   />

//                   <div className="process-card-image-overlay" />

//                   <span className="process-card-number">
//                     {step.number}
//                   </span>

//                   <span className="process-icon">
//                     <Icon size={24} strokeWidth={1.9} />
//                   </span>
//                 </div>

//                 <div className="process-card-content">
//                   <span className="process-card-label">
//                     {step.label}
//                   </span>

//                   <h3>{step.title}</h3>

//                   <p>{step.description}</p>

//                   <div className="process-card-points">
//                     {step.points.map((point) => (
//                       <span
//                         className="process-card-point"
//                         key={point}
//                       >
//                         <span className="process-point-dot" />
//                         {point}
//                       </span>
//                     ))}
//                   </div>

//                   <a
//                     href="#contact"
//                     className="process-card-link"
//                     aria-label={`Enquire about ${step.title}`}
//                   >
//                     Discuss This Step
//                     <ArrowUpRight size={17} />
//                   </a>
//                 </div>

//                 {index < steps.length - 1 && (
//                   <span className="process-card-connector">
//                     <ArrowUpRight size={19} />
//                   </span>
//                 )}
//               </motion.article>
//             );
//           })}
//         </motion.div>

//         {/* Bottom CTA */}
//         <motion.div
//           className="process-bottom"
//           initial={{
//             opacity: 0,
//             y: reduceMotion ? 0 : 22,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{
//             duration: 0.7,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         >
//           <div className="process-bottom-icon">
//             <Rocket size={29} strokeWidth={1.8} />
//           </div>

//           <div className="process-bottom-content">
//             <span>HAVE A BUSINESS IDEA?</span>
//             <h3>
//               Let's explore how you can be part of the Goli Soda journey.
//             </h3>
//           </div>

//           <a href="#contact" className="process-cta">
//             Talk to Our Team
//             <ArrowUpRight size={19} />
//           </a>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default Process;


import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  MessageCircle,
  Search,
  ClipboardList,
  Factory,
  TrendingUp,
  ArrowUpRight,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Process.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Connect With Us",
    description:
      "Tell us about your business interests, investment expectations, preferred location and vision for entering the Goli Soda industry.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    label: "LET'S START A CONVERSATION",
    points: ["Understand your goals", "Discuss your expectations"],
  },
  {
    number: "02",
    icon: Search,
    title: "Choose Your Business Model",
    description:
      "Explore the right opportunity for your goals, whether it is beverage manufacturing, distribution, a retail outlet, franchise or private-label production.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    label: "FIND YOUR OPPORTUNITY",
    points: ["Compare business models", "Identify your direction"],
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Market & Business Planning",
    description:
      "Evaluate your target location, customer segments, potential sales channels, resource requirements and the practical considerations of your chosen model.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
    label: "PLAN WITH CLARITY",
    points: ["Location and market assessment", "Business requirements"],
  },
  {
    number: "04",
    icon: Factory,
    title: "Setup & Operational Guidance",
    description:
      "Understand the requirements for production equipment, bottling, packaging, branding, outlet planning, raw materials and distribution operations.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85",
    label: "PREPARE FOR EXECUTION",
    points: ["Setup and resource planning", "Operational guidance"],
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Launch & Growth Planning",
    description:
      "Plan your market entry, retailer connections, promotional activities and next steps for developing your Goli Soda business.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
    label: "MOVE TOWARDS GROWTH",
    points: ["Market development", "Expansion opportunities"],
  },
];

function Process() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const headingRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const ctaRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const track = trackRef.current;

    if (!section || !scene || !track || reduceMotion) return;

    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    const mm = gsap.matchMedia(section);

    mm.add("(min-width: 901px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

      gsap.set(headingRef.current, {
        autoAlpha: 0,
        y: 35,
      });

      gsap.set(cards, {
        autoAlpha: 0.55,
        y: 35,
        scale: 0.94,
      });

      gsap.set(cards[0], {
        autoAlpha: 1,
        y: 0,
        scale: 1,
      });

      gsap.set(ctaRef.current, {
        autoAlpha: 0,
        y: 30,
      });

      const updateActive = (index) => {
        cards.forEach((card, cardIndex) => {
          card.classList.toggle("is-active", cardIndex === index);
        });

        if (counterRef.current) {
          counterRef.current.textContent = `0${index + 1} / 05`;
        }
      };

      updateActive(0);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(2800, getDistance() * 1.5 + 1800)}`,
          pin: scene,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length)
            );

            updateActive(index);

            if (progressRef.current) {
              gsap.set(progressRef.current, {
                scaleX: self.progress,
              });
            }
          },
        },
      });

      timeline
        .to(headingRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        })
        .to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.25
        )
        .to(
          track,
          {
            x: () => -getDistance(),
            duration: 3.5,
            ease: "none",
          },
          1.1
        )
        .to(
          ctaRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          4.2
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    mm.add("(max-width: 900px)", () => {
      gsap.set([headingRef.current, ctaRef.current, track], {
        clearProps: "all",
      });

      gsap.set(cards, {
        clearProps: "all",
      });

      cards.forEach((card) => card.classList.add("is-active"));

      const revealTargets = [
        headingRef.current,
        ...cards,
        ctaRef.current,
      ].filter(Boolean);

      gsap.fromTo(
        revealTargets,
        { autoAlpha: 0, y: 35 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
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
    <section ref={sectionRef} className="process-section" id="process">
      <div ref={sceneRef} className="process-scene">
        {/* Cinematic background */}
        <div className="process-background" aria-hidden="true">
          <span className="process-bubble process-bubble-one" />
          <span className="process-bubble process-bubble-two" />
          <span className="process-bubble process-bubble-three" />
          <span className="process-background-orb" />
        </div>

        <div className="process-background-overlay" />
        <div className="process-grain" />

        {/* Heading */}
        <div ref={headingRef} className="process-heading">
          <span className="process-eyebrow">
            <span className="process-eyebrow-dot" />
            YOUR BUSINESS JOURNEY
          </span>

          <h2>
            From First Conversation
            <br />
            <span>To Business Growth.</span>
          </h2>

          <div className="process-heading-underline" />

          <p>
            Building a business starts with the right decisions.
            Discover how we help you explore opportunities, understand
            requirements and plan your journey in the Goli Soda industry.
          </p>

          <span className="process-scroll-hint">
            FOLLOW THE FIVE STEPS
            <ArrowUpRight size={15} />
          </span>
        </div>

        {/* Journey stage */}
        <div className="process-journey">
          <div className="process-journey-topline">
            <span>THE CONSULTANCY JOURNEY</span>
            <span ref={counterRef}>01 / 05</span>
          </div>

          <div className="process-track-window">
            <div ref={trackRef} className="process-grid">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <article
                    className={`process-card ${index === 0 ? "is-active" : ""}`}
                    key={step.number}
                    ref={(element) => {
                      cardsRef.current[index] = element;
                    }}
                  >
                    <div className="process-card-visual">
                      <img
                        className="process-card-image"
                        src={step.image}
                        alt={step.title}
                        loading="lazy"
                      />

                      <div className="process-card-image-overlay" />

                      <span className="process-card-number">
                        {step.number}
                      </span>

                      <span className="process-icon">
                        <Icon size={24} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="process-card-content">
                      <span className="process-card-label">
                        {step.label}
                      </span>

                      <h3>{step.title}</h3>

                      <p>{step.description}</p>

                      <div className="process-card-points">
                        {step.points.map((point) => (
                          <span
                            className="process-card-point"
                            key={point}
                          >
                            <CheckCircle2 size={14} />
                            {point}
                          </span>
                        ))}
                      </div>

                      <a
                        href="#contact"
                        className="process-card-link"
                        aria-label={`Enquire about ${step.title}`}
                      >
                        Discuss This Step
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div ref={ctaRef} className="process-bottom">
          <div className="process-bottom-icon">
            <Rocket size={29} strokeWidth={1.8} />
          </div>

          <div className="process-bottom-content">
            <span>HAVE A BUSINESS IDEA?</span>
            <h3>
              Let's explore how you can be part of the Goli Soda journey.
            </h3>
          </div>

          <a href="#contact" className="process-cta">
            Talk to Our Team
            <ArrowUpRight size={19} />
          </a>
        </div>

        {/* Scroll progress */}
        <div className="process-progress">
          <span className="process-progress-track" />
          <span
            ref={progressRef}
            className="process-progress-fill"
          />
        </div>
      </div>
    </section>
  );
}

export default Process;
