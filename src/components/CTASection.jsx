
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
//             // Keep the pinned scene below the fixed site navbar.
//             start: "top top+=56",
//             end: () => `+=${Math.round(window.innerHeight * 2.35)}`,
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
  CalendarDays,
  TrendingUp,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./CTASection.css";
import bottleArtwork from "../assets/c123.png";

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
  const copyRef = useRef(null);
  const visualRef = useRef(null);
  const bottleRef = useRef(null);
  const supportCardRef = useRef(null);
  const progressRef = useRef(null);

  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    if (!section || !scene) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1100px)",
        compact: "(max-width: 1099px)",
      },
      (context) => {
        const { desktop } = context.conditions;

        const copyParts = copyRef.current.querySelectorAll(
          ".cta-eyebrow, .cta-content h2, .cta-heading-underline, .cta-description, .cta-benefit, .cta-models-group, .cta-actions, .cta-note"
        );

        const visualParts = [
          visualRef.current,
          bottleRef.current,
          supportCardRef.current,
        ];

        gsap.set(progressRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });

        if (reduceMotion || !desktop) {
          gsap.set(copyParts, { autoAlpha: 1, clearProps: "transform" });
          gsap.set(visualParts, { autoAlpha: 1, clearProps: "transform" });
          return;
        }

        gsap.set(copyParts, { autoAlpha: 0, y: 26 });
        gsap.set(visualRef.current, {
          autoAlpha: 0,
          x: 90,
          scale: 0.94,
        });
        gsap.set(bottleRef.current, {
          y: 70,
          scale: 0.88,
          rotate: -5,
          transformOrigin: "50% 80%",
        });
        gsap.set(supportCardRef.current, {
          autoAlpha: 0,
          x: 70,
          y: 35,
          rotate: 5,
        });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            pin: scene,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.85)}`,
            scrub: 0.85,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 0,
          },
        });

        timeline
          .to(copyRef.current.querySelector(".cta-eyebrow"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
          }, 0)
          .to(copyRef.current.querySelector("h2"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
          }, 0.12)
          .to(copyRef.current.querySelector(".cta-heading-underline"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
          }, 0.32)
          .to(copyRef.current.querySelector(".cta-description"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
          }, 0.42)
          .to(visualRef.current, {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            duration: 0.9,
          }, 0.18)
          .to(bottleRef.current, {
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 1.15,
            ease: "power2.out",
          }, 0.35)
          .to(supportCardRef.current, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotate: 0,
            duration: 0.75,
            ease: "back.out(1.15)",
          }, 0.9)
          .to(copyRef.current.querySelectorAll(".cta-benefit"), {
            autoAlpha: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.45,
          }, 0.95)
          .to(copyRef.current.querySelector(".cta-models-group"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
          }, 1.55)
          .to(copyRef.current.querySelector(".cta-actions"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
          }, 1.9)
          .to(copyRef.current.querySelector(".cta-note"), {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
          }, 2.25)
          .to(progressRef.current, {
            scaleX: 1,
            duration: 2.7,
            ease: "none",
          }, 0);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      }
    );

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshFrame);
      mm.revert();
    };
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className="cta-section" id="business-enquiry">
      <div ref={sceneRef} className="cta-scene">
        <div className="cta-background" aria-hidden="true" />
        <div className="cta-background-glow" aria-hidden="true" />
        <div className="cta-red-corner cta-red-corner-top" aria-hidden="true" />
        <div className="cta-red-wave" aria-hidden="true" />
        <div className="cta-bubbles" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>

        <div className="cta-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>

        <div className="cta-container">
          <div ref={copyRef} className="cta-content">
            <span className="cta-eyebrow">
              <span className="cta-eyebrow-spark"><Sparkles size={15} /></span>
              BUSINESS CONSULTANCY
              <span className="cta-eyebrow-rule" />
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
              Get expert guidance to plan, setup and grow your Goli Soda
              business — from manufacturing to retail.
            </p>

            <div className="cta-benefits">
              {benefits.map((benefit) => (
                <div className="cta-benefit" key={benefit}>
                  <span className="cta-benefit-icon"><CheckCircle2 size={17} /></span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="cta-models-group">
              <h3>Choose Your Business Model</h3>
              <div className="cta-models">
                {businessModels.map(({ label, icon: Icon }) => (
                  <span className="cta-model" key={label}>
                    <Icon size={19} />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="cta-actions">
              <a href="#contact" className="cta-primary">
                <MessageCircle size={20} />
                Let&apos;s Discuss Your Plan
                <ArrowUpRight size={20} />
              </a>
              <a href="#contact" className="cta-secondary">
                <CalendarDays size={19} />
                Book a Consultation
              </a>
            </div>

            {/* <p className="cta-note">
              <span />
              Your next business opportunity starts with one conversation.
            </p> */}
          </div>

          <div ref={visualRef} className="cta-visual">
            <div className="cta-visual-halo" />
            <div className="cta-visual-orbit cta-visual-orbit-one" />
            <div className="cta-visual-orbit cta-visual-orbit-two" />

            <div ref={bottleRef} className="cta-product-art">
              <img src={bottleArtwork} alt="Three colourful Goli Soda glass bottles with ice and water splashes" />
            </div>

            <div ref={supportCardRef} className="cta-visual-card">
              <div className="cta-visual-card-head">
                <span className="cta-visual-icon"><TrendingUp size={27} /></span>
                <span>END-TO-END</span>
              </div>
              <h3>Business<br />Support</h3>
              <ul>
                <li><CheckCircle2 size={18} />Business Planning</li>
                <li><CheckCircle2 size={18} />Setup &amp; Operations</li>
                <li><CheckCircle2 size={18} />Market &amp; Growth Strategy</li>
              </ul>
              <div className="cta-visual-card-foot">
                <span>OUR SUPPORT INCLUDES</span>
                <strong>Plan. Setup. Grow.</strong>
              </div>
              <span className="cta-card-arrow"><ArrowUpRight size={24} /></span>
            </div>
          </div>
        </div>

        {/* <div className="cta-scene-footer">
          <span>GOLI SODA BUSINESS CONSULTANCY</span>
          <i />
          <span>PLAN · SETUP · GROW</span>
        </div> */}
      </div>
    </section>
  );
}

export default CTASection;
