// import { useLayoutEffect, useRef } from "react";
// import {
//   Lightbulb, Factory, Truck, Store, Handshake,
//   CheckCircle2, ArrowUpRight, ChevronLeft, ChevronRight
// } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./Audience.css";

// gsap.registerPlugin(ScrollTrigger);

// const audienceItems = [
//   {
//     number: "01",
//     title: "Aspiring",
//     highlight: "Entrepreneurs",
//     label: "START YOUR BUSINESS",
//     description: "Looking to start your own venture? Explore Goli Soda business models and understand the opportunities involved in entering the beverage industry.",
//     features: ["Business model guidance", "Setup planning"],
//     icon: Lightbulb,
//     image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1500&q=90",
//     imageAlt: "Welcoming independent food and beverage outlet"
//   },
//   {
//     number: "02",
//     title: "Manufacturing",
//     highlight: "Partners",
//     label: "BUILD YOUR PRODUCTION",
//     description: "Explore beverage manufacturing opportunities, from production facilities and bottling equipment to packaging and quality-led operations.",
//     features: ["Production setup", "Manufacturing support"],
//     icon: Factory,
//     image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1500&q=90",
//     imageAlt: "Beverage production and bottling facility"
//   },
//   {
//     number: "03",
//     title: "Distributors &",
//     highlight: "Stockists",
//     label: "EXPAND YOUR TERRITORY",
//     description: "Build a local distribution network by connecting with tea shops, bakeries, restaurants, supermarkets and other retail outlets.",
//     features: ["Territory development", "Retailer connections"],
//     icon: Truck,
//     image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1500&q=90",
//     imageAlt: "Logistics and distribution warehouse"
//   },
//   {
//     number: "04",
//     title: "Retail & Outlet",
//     highlight: "Owners",
//     label: "SERVE YOUR MARKET",
//     description: "Explore a Goli Soda retail opportunity with location planning, product selection, branding and customer-focused business operations.",
//     features: ["Outlet planning", "Product availability"],
//     icon: Store,
//     image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1500&q=90",
//     imageAlt: "Modern retail grocery and beverage store"
//   },
//   {
//     number: "05",
//     title: "Existing Business",
//     highlight: "Owners",
//     label: "GROW THROUGH PARTNERSHIPS",
//     description: "Already running a business? Explore beverage distribution, private-label manufacturing and opportunities to expand your product portfolio.",
//     features: ["Business partnerships", "Brand expansion"],
//     icon: Handshake,
//     image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=90",
//     imageAlt: "Business partners meeting"
//   }
// ];

// export default function Audience() {
//   const sectionRef = useRef(null);
//   const sceneRef = useRef(null);
//   const headingRef = useRef(null);
//   const navRef = useRef(null);
//   const cardsRef = useRef([]);
//   const progressRef = useRef(null);
//   const counterRef = useRef(null);
//   const activeRef = useRef(0);
//   const triggerRef = useRef(null);

//   const goToIndex = (index) => {
//     const trigger = triggerRef.current;
//     if (!trigger) return;
//     const next = Math.max(0, Math.min(audienceItems.length - 1, index));
//     const progress = next / (audienceItems.length - 1);
//     const inset = next === 0 ? 0 : next === audienceItems.length - 1 ? 0.995 : progress;
//     const target = trigger.start + (trigger.end - trigger.start) * inset;
//     window.scrollTo({ top: target, behavior: "smooth" });
//   };

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const scene = sceneRef.current;
//     const cards = cardsRef.current.filter(Boolean);
//     if (!section || !scene || !cards.length) return;

//     const mm = gsap.matchMedia();

//     mm.add("(min-width: 901px)", () => {
//       const navItems = Array.from(navRef.current?.querySelectorAll(".audience-nav-item") || []);
//       const stackOffset = () => Math.max(72, Math.min(116, window.innerWidth * 0.075));

//       const setActive = (index) => {
//         const safe = Math.max(0, Math.min(cards.length - 1, index));
//         if (activeRef.current === safe) return;
//         activeRef.current = safe;

//         navItems.forEach((item, i) => {
//           item.classList.toggle("is-active", i === safe);
//           item.setAttribute("aria-current", i === safe ? "step" : "false");
//         });

//         cards.forEach((card, i) => {
//           card.classList.toggle("is-active", i === safe);
//           card.setAttribute("aria-hidden", i === safe ? "false" : "true");
//           // Keep the active content card above every image-only preview card.
//           card.style.setProperty("--audience-card-layer", String(i === safe ? 1000 : 100 - Math.abs(i - safe)));
//           card.style.zIndex = i === safe ? "1000" : String(100 - Math.abs(i - safe));
//           card.style.pointerEvents = i === safe ? "auto" : "none";
//         });

//         if (counterRef.current) {
//           counterRef.current.textContent = `${String(safe + 1).padStart(2, "0")} / 05`;
//         }
//       };

//       gsap.set(headingRef.current, { autoAlpha: 0, y: 24 });
//       gsap.set(navRef.current, { autoAlpha: 0, x: -22 });

//       cards.forEach((card, i) => {
//         const distance = i;
//         gsap.set(card, {
//           x: distance * stackOffset(),
//           y: distance * 5,
//           scale: 1 - distance * 0.035,
//           autoAlpha: 1,
//           rotateY: -distance * 1.2,
//           transformOrigin: "left center",
//           zIndex: 50 - distance,
//         });
//         const image = card.querySelector(".audience-card-image img");
//         if (image) gsap.set(image, { scale: 1.08 });
//       });

//       gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
//       activeRef.current = -1;
//       cards.forEach((card, i) => {
//         card.classList.toggle("is-active", i === 0);
//         card.style.zIndex = i === 0 ? "1000" : String(100 - i);
//       });
//       setActive(0);

//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           id: "goli-audience-fan-stack",
//           trigger: section,
//           start: "top top",
//           end: () => `+=${Math.round(window.innerHeight * 5.1)}`,
//           pin: scene,
//           pinSpacing: true,
//           scrub: 0.85,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//           onUpdate: (self) => {
//             const segment = self.progress * (cards.length - 1);
//             const index = Math.round(segment);
//             setActive(index);
//             gsap.set(progressRef.current, { scaleX: self.progress });
//           },
//           onRefresh: (self) => {
//             setActive(Math.round(self.progress * (cards.length - 1)));
//           }
//         }
//       });

//       timeline.to(headingRef.current, {
//         autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out"
//       }, 0);
//       timeline.to(navRef.current, {
//         autoAlpha: 1, x: 0, duration: 0.7, ease: "power3.out"
//       }, 0.16);

//       // The active card moves to the front; following cards remain visible as
//       // a neat right-side fan, matching the supplied reference composition.
//       for (let active = 1; active < cards.length; active += 1) {
//         const at = 0.75 + (active - 1) * 1.08;
//         cards.forEach((card, cardIndex) => {
//           const distance = cardIndex - active;
//           const x = distance >= 0
//             ? distance * stackOffset()
//             : -Math.min(54, Math.abs(distance) * 22);
//           const scale = distance >= 0
//             ? 1 - distance * 0.035
//             : 1 - Math.abs(distance) * 0.025;
//           timeline.to(card, {
//             x,
//             y: Math.abs(distance) * 5,
//             scale,
//             rotateY: distance * -1.2,
//             duration: 0.82,
//             ease: "power3.inOut"
//           }, at);
//         });
//       }

//       // Subtle image push on the card currently taking focus.
//       cards.forEach((card, i) => {
//         const image = card.querySelector(".audience-card-image img");
//         if (!image) return;
//         timeline.fromTo(image, { scale: 1.12 }, {
//           scale: 1.025, duration: 1.05, ease: "none"
//         }, 0.55 + i * 1.08);
//       });

//       const trigger = timeline.scrollTrigger;
//       triggerRef.current = trigger;

//       return () => {
//         triggerRef.current = null;
//         timeline.scrollTrigger?.kill();
//         timeline.kill();
//       };
//     });

//     mm.add("(max-width: 900px)", () => {
//       gsap.set([headingRef.current, navRef.current, ...cards], { clearProps: "all" });
//       cards.forEach((card) => {
//         card.setAttribute("aria-hidden", "false");
//         card.style.pointerEvents = "auto";
//       });
//       gsap.fromTo(cards, { autoAlpha: 0, y: 28 }, {
//         autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1,
//         ease: "power3.out",
//         scrollTrigger: { trigger: section, start: "top 78%", once: true }
//       });
//     });

//     return () => mm.revert();
//   }, []);

//   const goToContact = () => {
//     document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <section ref={sectionRef} id="audience" className="audience-section">
//       <div ref={sceneRef} className="audience-scene">
//         <div className="audience-bg-photo" aria-hidden="true" />
//         <div className="audience-red-ribbon audience-red-ribbon-top" aria-hidden="true" />
//         <div className="audience-red-ribbon audience-red-ribbon-bottom" aria-hidden="true" />
//         <div className="audience-bubbles" aria-hidden="true" />

//         <div className="audience-shell">
//           <div className="audience-left">
//             <div ref={headingRef} className="audience-heading">
//               <span className="audience-eyebrow">OUR AUDIENCE</span>
//               <h2>Who Is It <span>For?</span></h2>
//               <p>Goli Soda business opportunities are designed for individuals and businesses at different stages of growth.</p>
//             </div>

//             <nav ref={navRef} className="audience-nav" aria-label="Audience categories">
//               {audienceItems.map((item, index) => (
//                 <button
//                   type="button"
//                   key={item.number}
//                   className={`audience-nav-item ${index === 0 ? "is-active" : ""}`}
//                   onClick={() => goToIndex(index)}
//                 >
//                   <span className="audience-nav-number">{item.number}</span>
//                   <span className="audience-nav-title">{item.title} {item.highlight}</span>
//                 </button>
//               ))}
//             </nav>
//           </div>

//           <div className="audience-right">
//             <div className="audience-card-stage">
//               {audienceItems.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <article
//                     key={item.number}
//                     ref={(el) => { cardsRef.current[index] = el; }}
//                     className={`audience-card ${index === 0 ? "is-active" : ""}`}
//                     aria-hidden={index !== 0}
//                   >
//                     <div className="audience-card-content">
//                       <span className="audience-card-number">{item.number}</span>
//                       <span className="audience-card-label">{item.label}</span>
//                       <h3>{item.title}<strong>{item.highlight}</strong></h3>
//                       <p>{item.description}</p>
//                       <ul className="audience-card-features">
//                         {item.features.map((feature) => (
//                           <li key={feature}><CheckCircle2 size={19} strokeWidth={2.1} />{feature}</li>
//                         ))}
//                       </ul>
//                       <button className="audience-explore-button" type="button" onClick={goToContact}>
//                         Explore Opportunities <ArrowUpRight size={18} />
//                       </button>
//                     </div>
//                     <div className="audience-card-image">
//                       <span className="audience-image-number" aria-hidden="true">{item.number}</span>
//                       <img src={item.image} alt={item.imageAlt} loading={index === 0 ? "eager" : "lazy"} />
//                       <div className="audience-image-shade" />
//                       <div className="audience-image-brand">
//                         <Icon size={19} />
//                         <span>GOLI SODA BUSINESS OPPORTUNITIES</span>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         <div className="audience-bottom">
//           <div className="audience-progress-group">
//             <span ref={counterRef} className="audience-counter">01 / 05</span>
//             <div className="audience-progress-track">
//               <span ref={progressRef} className="audience-progress-fill" />
//             </div>
//             <div className="audience-progress-segments" aria-hidden="true">
//               {audienceItems.map((item, index) => <span key={item.number} />)}
//             </div>
//           </div>
//           <div className="audience-arrows">
//             <button type="button" aria-label="Previous audience" onClick={() => goToIndex(Math.max(0, activeRef.current - 1))}>
//               <ChevronLeft size={24} />
//             </button>
//             <button type="button" aria-label="Next audience" onClick={() => goToIndex(Math.min(4, activeRef.current + 1))}>
//               <ChevronRight size={24} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useLayoutEffect, useRef } from "react";
import {
  Lightbulb, Factory, Truck, Store, Handshake,
  CheckCircle2, ArrowUpRight, ChevronLeft, ChevronRight
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Audience.css";
import z1 from "../assets/z1.png";
import z2 from "../assets/z2.png";
import z3 from "../assets/z3.png";
import z4 from "../assets/z4.png";
import z5 from "../assets/z5.png";



gsap.registerPlugin(ScrollTrigger);

const audienceItems = [
  {
    number: "01",
    title: "Aspiring",
    highlight: "Entrepreneurs",
    label: "START YOUR BUSINESS",
    description: "Looking to start your own venture? Explore Goli Soda business models and understand the opportunities involved in entering the beverage industry.",
    features: ["Business model guidance", "Setup planning"],
    icon: Lightbulb,
    image: z1,
    imageAlt: "Welcoming independent food and beverage outlet"
  },
  {
    number: "02",
    title: "Manufacturing",
    highlight: "Partners",
    label: "BUILD YOUR PRODUCTION",
    description: "Explore beverage manufacturing opportunities, from production facilities and bottling equipment to packaging and quality-led operations.",
    features: ["Production setup", "Manufacturing support"],
    icon: Factory,
    image: z2,
    imageAlt: "Beverage production and bottling facility"
  },
  {
    number: "03",
    title: "Distributors &",
    highlight: "Stockists",
    label: "EXPAND YOUR TERRITORY",
    description: "Build a local distribution network by connecting with tea shops, bakeries, restaurants, supermarkets and other retail outlets.",
    features: ["Territory development", "Retailer connections"],
    icon: Truck,
    image: z3,
    imageAlt: "Logistics and distribution warehouse"
  },
  {
    number: "04",
    title: "Retail & Outlet",
    highlight: "Owners",
    label: "SERVE YOUR MARKET",
    description: "Explore a Goli Soda retail opportunity with location planning, product selection, branding and customer-focused business operations.",
    features: ["Outlet planning", "Product availability"],
    icon: Store,
    image: z4,
    imageAlt: "Modern retail grocery and beverage store"
  },
  {
    number: "05",
    title: "Existing Business",
    highlight: "Owners",
    label: "GROW THROUGH PARTNERSHIPS",
    description: "Already running a business? Explore beverage distribution, private-label manufacturing and opportunities to expand your product portfolio.",
    features: ["Business partnerships", "Brand expansion"],
    icon: Handshake,
    image: z5,
    imageAlt: "Business partners meeting"
  }
];

export default function Audience() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const headingRef = useRef(null);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const activeRef = useRef(0);
  const triggerRef = useRef(null);

  const goToIndex = (index) => {
    const next = Math.max(0, Math.min(audienceItems.length - 1, index));
    const trigger = triggerRef.current;

    // Desktop: move through the pinned GSAP timeline.
    if (trigger) {
      const progress = next / (audienceItems.length - 1);
      const inset = next === 0 ? 0 : next === audienceItems.length - 1 ? 0.995 : progress;
      const target = trigger.start + (trigger.end - trigger.start) * inset;
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    // Mobile/tablet: cards remain in normal document flow.
    cardsRef.current[next]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !scene || !cards.length) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const navItems = Array.from(navRef.current?.querySelectorAll(".audience-nav-item") || []);
      const stackOffset = () => Math.max(72, Math.min(116, window.innerWidth * 0.075));

      const setActive = (index) => {
        const safe = Math.max(0, Math.min(cards.length - 1, index));
        if (activeRef.current === safe) return;
        activeRef.current = safe;

        navItems.forEach((item, i) => {
          item.classList.toggle("is-active", i === safe);
          item.setAttribute("aria-current", i === safe ? "step" : "false");
        });

        cards.forEach((card, i) => {
          card.classList.toggle("is-active", i === safe);
          card.setAttribute("aria-hidden", i === safe ? "false" : "true");
          // Keep the active content card above every image-only preview card.
          card.style.setProperty("--audience-card-layer", String(i === safe ? 1000 : 100 - Math.abs(i - safe)));
          card.style.zIndex = i === safe ? "1000" : String(100 - Math.abs(i - safe));
          card.style.pointerEvents = i === safe ? "auto" : "none";
        });

        if (counterRef.current) {
          counterRef.current.textContent = `${String(safe + 1).padStart(2, "0")} / 05`;
        }
      };

      gsap.set(headingRef.current, { autoAlpha: 0, y: 24 });
      gsap.set(navRef.current, { autoAlpha: 0, x: -22 });

      cards.forEach((card, i) => {
        const distance = i;
        gsap.set(card, {
          x: distance * stackOffset(),
          y: distance * 5,
          scale: 1 - distance * 0.035,
          autoAlpha: 1,
          rotateY: -distance * 1.2,
          transformOrigin: "left center",
          zIndex: 50 - distance,
        });
        const image = card.querySelector(".audience-card-image img");
        if (image) gsap.set(image, { scale: 1.08 });
      });

      gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
      activeRef.current = -1;
      cards.forEach((card, i) => {
        card.classList.toggle("is-active", i === 0);
        card.style.zIndex = i === 0 ? "1000" : String(100 - i);
      });
      setActive(0);

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "goli-audience-fan-stack",
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 5.1)}`,
          pin: scene,
          pinSpacing: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const segment = self.progress * (cards.length - 1);
            const index = Math.round(segment);
            setActive(index);
            gsap.set(progressRef.current, { scaleX: self.progress });
          },
          onRefresh: (self) => {
            setActive(Math.round(self.progress * (cards.length - 1)));
          }
        }
      });

      timeline.to(headingRef.current, {
        autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out"
      }, 0);
      timeline.to(navRef.current, {
        autoAlpha: 1, x: 0, duration: 0.7, ease: "power3.out"
      }, 0.16);

      // The active card moves to the front; following cards remain visible as
      // a neat right-side fan, matching the supplied reference composition.
      for (let active = 1; active < cards.length; active += 1) {
        const at = 0.75 + (active - 1) * 1.08;
        cards.forEach((card, cardIndex) => {
          const distance = cardIndex - active;
          const x = distance >= 0
            ? distance * stackOffset()
            : -Math.min(54, Math.abs(distance) * 22);
          const scale = distance >= 0
            ? 1 - distance * 0.035
            : 1 - Math.abs(distance) * 0.025;
          timeline.to(card, {
            x,
            y: Math.abs(distance) * 5,
            scale,
            rotateY: distance * -1.2,
            duration: 0.82,
            ease: "power3.inOut"
          }, at);
        });
      }

      // Subtle image push on the card currently taking focus.
      cards.forEach((card, i) => {
        const image = card.querySelector(".audience-card-image img");
        if (!image) return;
        timeline.fromTo(image, { scale: 1.12 }, {
          scale: 1.025, duration: 1.05, ease: "none"
        }, 0.55 + i * 1.08);
      });

      const trigger = timeline.scrollTrigger;
      triggerRef.current = trigger;

      return () => {
        triggerRef.current = null;
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    mm.add("(max-width: 900px)", () => {
      gsap.set([headingRef.current, navRef.current, ...cards], { clearProps: "all" });
      cards.forEach((card) => {
        card.setAttribute("aria-hidden", "false");
        card.style.pointerEvents = "auto";
      });
      gsap.fromTo(cards, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true }
      });
    });

    return () => mm.revert();
  }, []);

  const goToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="audience" className="audience-section">
      <div ref={sceneRef} className="audience-scene">
        <div className="audience-bg-photo" aria-hidden="true" />
        <div className="audience-red-ribbon audience-red-ribbon-top" aria-hidden="true" />
        <div className="audience-red-ribbon audience-red-ribbon-bottom" aria-hidden="true" />
        <div className="audience-bubbles" aria-hidden="true" />

        <div className="audience-shell">
          <div className="audience-left">
            <div ref={headingRef} className="audience-heading">
              <span className="audience-eyebrow">OUR AUDIENCE</span>
              <h2>Who Is It <span>For?</span></h2>
              <p>Goli Soda business opportunities are designed for individuals and businesses at different stages of growth.</p>
            </div>

            <nav ref={navRef} className="audience-nav" aria-label="Audience categories">
              {audienceItems.map((item, index) => (
                <button
                  type="button"
                  key={item.number}
                  className={`audience-nav-item ${index === 0 ? "is-active" : ""}`}
                  onClick={() => goToIndex(index)}
                >
                  <span className="audience-nav-number">{item.number}</span>
                  <span className="audience-nav-title">{item.title} {item.highlight}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="audience-right">
            <div className="audience-card-stage">
              {audienceItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.number}
                    ref={(el) => { cardsRef.current[index] = el; }}
                    className={`audience-card ${index === 0 ? "is-active" : ""}`}
                    aria-hidden={index !== 0}
                  >
                    <div className="audience-card-content">
                      <span className="audience-card-number">{item.number}</span>
                      <span className="audience-card-label">{item.label}</span>
                      <h3>{item.title}<strong>{item.highlight}</strong></h3>
                      <p>{item.description}</p>
                      <ul className="audience-card-features">
                        {item.features.map((feature) => (
                          <li key={feature}><CheckCircle2 size={19} strokeWidth={2.1} />{feature}</li>
                        ))}
                      </ul>
                      <button className="audience-explore-button" type="button" onClick={goToContact}>
                        Explore Opportunities <ArrowUpRight size={18} />
                      </button>
                    </div>
                    <div className="audience-card-image">
                      <span className="audience-image-number" aria-hidden="true">{item.number}</span>
                      <img src={item.image} alt={item.imageAlt} loading={index === 0 ? "eager" : "lazy"} />
                      <div className="audience-image-shade" />
                      <div className="audience-image-brand">
                        <Icon size={19} />
                        <span>GOLI SODA BUSINESS OPPORTUNITIES</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="audience-bottom">
          <div className="audience-progress-group">
            <span ref={counterRef} className="audience-counter">01 / 05</span>
            <div className="audience-progress-track">
              <span ref={progressRef} className="audience-progress-fill" />
            </div>
            <div className="audience-progress-segments" aria-hidden="true">
              {audienceItems.map((item, index) => <span key={item.number} />)}
            </div>
          </div>
          <div className="audience-arrows">
            <button type="button" aria-label="Previous audience" onClick={() => goToIndex(Math.max(0, activeRef.current - 1))}>
              <ChevronLeft size={24} />
            </button>
            <button type="button" aria-label="Next audience" onClick={() => goToIndex(Math.min(4, activeRef.current + 1))}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
