

// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Factory,
//   Truck,
//   Store,
//   Handshake,
//   ArrowUpRight,
//   CheckCircle2,
//   Target,
//   Package,
// } from "lucide-react";

// import "./BusinessModels.css";

// import modelsBg from "../assets/bbb.png";
// import manufacturingImage from "../assets/ser4.png";
// import distributionImage from "../assets/ser5.png";
// import retailImage from "../assets/ser6.png";
// import franchiseImage from "../assets/ser4.png";

// const businessModels = [
//   {
//     number: "01",
//     icon: Factory,
//     title: "Manufacturing",
//     highlight: "Business",
//     subtitle: "BUILD YOUR OWN PRODUCTION UNIT",
//     description:
//       "Start your own Goli Soda manufacturing operation. Explore production facilities, equipment, flavoured syrup preparation, carbonated beverages, bottling and packaging.",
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
//     highlight: "Business",
//     subtitle: "BUILD YOUR MARKET NETWORK",
//     description:
//       "Become a distributor or agency partner. Source products and develop a supply network connecting local retailers, bakeries, tea shops, restaurants and supermarkets.",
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
//     highlight: "Business",
//     subtitle: "CONNECT PRODUCTS WITH CUSTOMERS",
//     description:
//       "Start a retail outlet and bring the Goli Soda experience directly to customers. Select the right location, product range, bottle types and flavours.",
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
//     highlight: "Opportunity",
//     subtitle: "GROW WITH A BUSINESS PARTNER",
//     description:
//       "Explore franchise opportunities with guidance on plant or outlet design, equipment, branding, raw materials, staff training and operational support.",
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
//     highlight: "Manufacturing",
//     subtitle: "MANUFACTURE UNDER OTHER BRANDS",
//     description:
//       "Explore opportunities to manufacture and package Goli Soda products under another brand's identity, creating additional production and bulk supply opportunities.",
//     image: manufacturingImage,
//     features: [
//       "Private-label manufacturing",
//       "Partner brand packaging",
//       "Bulk and case-volume supply",
//       "Production opportunities",
//     ],
//   },
// ];

// function BusinessModels() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section
//       className="models-section"
//       id="models"
//       style={{ "--models-bg-image": `url(${modelsBg})` }}
//     >
//       {/* Background */}
//       <div className="models-background" aria-hidden="true" />
//       <div className="models-background-overlay" aria-hidden="true" />

//       {/* Decorative elements */}
//       <div className="models-background-glow" aria-hidden="true" />
//       <div className="models-watermark" aria-hidden="true">
//         GOLI
//       </div>

//       <div className="models-container">

//         {/* Section heading */}
//         <motion.div
//           className="models-heading"
//           initial={{
//             opacity: 0,
//             y: reduceMotion ? 0 : 30,
//           }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.7, ease: "easeOut" }}
//         >
//           <span className="models-eyebrow">
//             <span className="models-eyebrow-dot" />
//             EXPLORE BUSINESS OPPORTUNITIES
//           </span>

//           <h2>
//             One Industry.
//             <br />
//             <span>Multiple Opportunities.</span>
//           </h2>

//           <div className="models-heading-underline" />

//           <p>
//             From setting up your own manufacturing unit to building
//             a distribution network or starting a retail outlet,
//             discover different ways to enter and grow in the Goli
//             Soda business.
//           </p>
//         </motion.div>

//         {/* Primary business models label */}
//         <motion.div
//           className="models-group-heading"
//           initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//         >
//           <span>01 — 03</span>
//           <h3>Choose Your Business Model</h3>
//           <p>Three core ways to participate in the Goli Soda industry.</p>
//         </motion.div>

//         {/* Business model cards */}
//         <div className="models-grid">
//           {businessModels.slice(0, 3).map((model, index) => {
//             const Icon = model.icon;

//             return (
//               <motion.article
//                 className="model-card"
//                 key={model.number}
//                 initial={{
//                   opacity: 0,
//                   y: reduceMotion ? 0 : 35,
//                 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.12 }}
//                 transition={{
//                   duration: 0.6,
//                   delay: reduceMotion ? 0 : index * 0.1,
//                   ease: "easeOut",
//                 }}
//               >
//                 <div className="model-image">
//                   <img
//                     src={model.image}
//                     alt={`${model.title} ${model.highlight} opportunity`}
//                     loading="lazy"
//                   />

//                   <div className="model-image-overlay" />

//                   <span className="model-image-number">
//                     {model.number}
//                   </span>

//                   <span className="model-image-icon">
//                     <Icon size={25} strokeWidth={1.9} />
//                   </span>
//                 </div>

//                 <div className="model-content">
//                   <span className="model-subtitle">
//                     {model.subtitle}
//                   </span>

//                   <h3>
//                     {model.title}
//                     <br />
//                     <span>{model.highlight}</span>
//                   </h3>

//                   <p className="model-description">
//                     {model.description}
//                   </p>

//                   <div className="model-divider" />

//                   <ul className="model-features">
//                     {model.features.map((feature) => (
//                       <li key={feature}>
//                         <span className="model-feature-check">
//                           <CheckCircle2
//                             size={14}
//                             strokeWidth={2.5}
//                           />
//                         </span>
//                         <span>{feature}</span>
//                       </li>
//                     ))}
//                   </ul>

//                   <a
//                     href="#contact"
//                     className="model-link"
//                     aria-label={`Discuss ${model.title} ${model.highlight}`}
//                   >
//                     <span>Explore Opportunity</span>
//                     <span className="model-link-icon">
//                       <ArrowUpRight size={18} />
//                     </span>
//                   </a>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>

//         {/* Additional opportunities */}
//         <motion.div
//           className="models-group-heading models-secondary-heading"
//           initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//         >
//           <span>04 — 05</span>
//           <h3>Expand Your Business Possibilities</h3>
//           <p>Additional partnership and manufacturing opportunities.</p>
//         </motion.div>

//         <div className="models-grid models-secondary-grid">
//           {businessModels.slice(3).map((model, index) => {
//             const Icon = model.icon;

//             return (
//               <motion.article
//                 className="model-card"
//                 key={model.number}
//                 initial={{
//                   opacity: 0,
//                   y: reduceMotion ? 0 : 30,
//                 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.12 }}
//                 transition={{
//                   duration: 0.55,
//                   delay: reduceMotion ? 0 : index * 0.12,
//                 }}
//               >
//                 <div className="model-image">
//                   <img
//                     src={model.image}
//                     alt={`${model.title} ${model.highlight} opportunity`}
//                     loading="lazy"
//                   />

//                   <div className="model-image-overlay" />

//                   <span className="model-image-number">
//                     {model.number}
//                   </span>

//                   <span className="model-image-icon">
//                     <Icon size={25} strokeWidth={1.9} />
//                   </span>
//                 </div>

//                 <div className="model-content">
//                   <span className="model-subtitle">
//                     {model.subtitle}
//                   </span>

//                   <h3>
//                     {model.title}
//                     <br />
//                     <span>{model.highlight}</span>
//                   </h3>

//                   <p className="model-description">
//                     {model.description}
//                   </p>

//                   <div className="model-divider" />

//                   <ul className="model-features">
//                     {model.features.map((feature) => (
//                       <li key={feature}>
//                         <span className="model-feature-check">
//                           <CheckCircle2 size={14} strokeWidth={2.5} />
//                         </span>
//                         <span>{feature}</span>
//                       </li>
//                     ))}
//                   </ul>

//                   <a
//                     href="#contact"
//                     className="model-link"
//                     aria-label={`Discuss ${model.title} ${model.highlight}`}
//                   >
//                     <span>Explore Opportunity</span>
//                     <span className="model-link-icon">
//                       <ArrowUpRight size={18} />
//                     </span>
//                   </a>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           className="models-bottom"
//           initial={{
//             opacity: 0,
//             y: reduceMotion ? 0 : 25,
//           }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <div className="models-bottom-icon">
//             <Target size={30} strokeWidth={1.8} />
//           </div>

//           <div className="models-bottom-copy">
//             <span>YOUR BUSINESS JOURNEY STARTS HERE</span>

//             <h3>
//               Have an idea?
//               <span> Let's build your opportunity.</span>
//             </h3>

//             <p>
//               Tell us your business goals and explore the model
//               that fits your plans.
//             </p>
//           </div>

//           <a href="#contact" className="models-cta">
//             Discuss Your Business Idea
//             <ArrowUpRight size={19} />
//           </a>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// export default BusinessModels;


import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

import modelsBg from "../assets/bbb.png";
import heroImage from "../assets/heroimage.png";
import manufacturingImage from "../assets/ser4.png";
import distributionImage from "../assets/ser5.png";
import retailImage from "../assets/ser6.png";
import franchiseImage from "../assets/ser4.png";
import whiteLabelImage from "../assets/businness.png";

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

    const setActiveCard = (activeIndex, immediate = false) => {
      cards.forEach((card, index) => {
        const distance = index - activeIndex;
        const absDistance = Math.abs(distance);

        const x = distance * 215;
        const y = absDistance * 13;
        const rotation = distance * -7;
        const scale = Math.max(0.72, 1 - absDistance * 0.105);
        const opacity = absDistance > 2 ? 0 : 1 - absDistance * 0.12;

        gsap.to(card, {
          x,
          y,
          rotationZ: rotation,
          rotationY: distance * -5,
          scale,
          opacity,
          zIndex: 20 - absDistance,
          duration: immediate ? 0 : 0.55,
          ease: "power3.out",
          overwrite: true,
        });

        card.classList.toggle("is-active", index === activeIndex);
        card.setAttribute(
          "aria-current",
          index === activeIndex ? "true" : "false"
        );
      });

      if (activeNumberRef.current) {
        activeNumberRef.current.textContent =
          `0${activeIndex + 1} / 05`;
      }

      const dots = timelineRef.current?.querySelectorAll(".models-timeline-step");

      dots?.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === activeIndex);
      });

      const sidebarItems = sidebarRef.current?.querySelectorAll(
        ".models-sidebar-item"
      );

      sidebarItems?.forEach((item, index) => {
        item.classList.toggle("is-active", index === activeIndex);
      });
    };

    mm.add("(min-width: 901px)", () => {
      gsap.set(cards, {
        transformPerspective: 1200,
        transformOrigin: "center center",
      });

      gsap.set(headingRef.current, { opacity: 0, y: 40 });
      gsap.set(sidebarRef.current, { opacity: 0, x: -35 });

      setActiveCard(0, true);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=3800",
        pin: scene,
        scrub: false,
        anticipatePin: 1,
        onEnter: () => {
          gsap.to(headingRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          });

          gsap.to(sidebarRef.current, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: 0.15,
            ease: "power3.out",
          });
        },
        onUpdate: (self) => {
          const index = Math.min(
            businessModels.length - 1,
            Math.floor(self.progress * businessModels.length)
          );

          setActiveCard(index);

          if (progressRef.current) {
            gsap.to(progressRef.current, {
              scaleX: self.progress,
              duration: 0.2,
              overwrite: true,
            });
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
          <motion.div
            ref={headingRef}
            className="models-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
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
          </motion.div>
        </div>

        {/* Left navigation */}
        <aside ref={sidebarRef} className="models-sidebar">
          {businessModels.slice(0, 4).map((model, index) => {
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
                      loading="lazy"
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
      cards.forEach((card, cardIndex) => {
        const distance = cardIndex - index;
        const absDistance = Math.abs(distance);

        gsap.to(card, {
          x: distance * 215,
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
