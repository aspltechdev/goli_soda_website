
import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Truck,
  Store,
  Handshake,
  Package,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Services.css";

import servicesBg from "../assets/s123.png";
import heroImage from "../assets/s1234.png";

import ser1 from "../assets/businness.png";
import ser2 from "../assets/manufacture.png";
import ser3 from "../assets/distribution.png";
import ser4 from "../assets/ser4.png";
import ser5 from "../assets/ser5.png";
import ser6 from "../assets/ser6.png";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    category: "BUSINESS MODEL 01",
    icon: Factory,
    title: "Manufacturing Business",
    description:
      "Build your own Goli Soda production unit with complete setup and supply support.",
    tag: "BUILD YOUR OWN PRODUCTION UNIT",
    image: ser2,
    features: [
      "Production setup guidance",
      "Equipment and facility planning",
      "Own-brand manufacturing",
    ],
  },
  {
    number: "02",
    category: "BUSINESS MODEL 02",
    icon: Truck,
    title: "Distributor & Agency",
    description:
      "Build a distribution business and supply to tea shops, bakeries, restaurants and retailers.",
    tag: "BUILD YOUR DISTRIBUTION NETWORK",
    image: ser3,
    features: [
      "Distributor opportunities",
      "Retailer network development",
      "Regional market supply",
    ],
  },
  {
    number: "03",
    category: "BUSINESS MODEL 03",
    icon: Store,
    title: "Retail Outlet Business",
    description:
      "Start a Goli Soda retail outlet and sell directly to customers with full business guidance.",
    tag: "CONNECT DIRECTLY WITH CUSTOMERS",
    image: ser4,
    features: [
      "Outlet planning",
      "Location and product selection",
      "Retail business guidance",
    ],
  },
  {
    number: "04",
    category: "FRANCHISE OPPORTUNITY",
    icon: Handshake,
    title: "Franchise Development",
    description:
      "Explore franchise opportunities with design, equipment, branding and operational support.",
    tag: "GROW WITH A BUSINESS PARTNER",
    image: ser5,
    features: [
      "Plant and outlet design",
      "Initial raw-material support",
      "Staff training and operations",
    ],
  },
  {
    number: "05",
    category: "PRODUCTION OPPORTUNITY",
    icon: Package,
    title: "White Label Manufacturing",
    description:
      "Manufacture beverages for other brands with custom branding and packaging.",
    tag: "MANUFACTURE FOR OTHER BRANDS",
    image: ser1,
    features: [
      "Private-label production",
      "Brand-based packaging",
      "Bulk and case-volume supply",
    ],
  },
  {
    number: "06",
    category: "BUSINESS SUPPORT",
    icon: ClipboardCheck,
    title: "Operations & Market Growth",
    description:
      "Strengthen your business with SOPs, quality, marketing and market development support.",
    tag: "BUILD FOR LONG-TERM GROWTH",
    image: ser6,
    features: [
      "SOP and quality standards",
      "Digital and social media marketing",
      "Distributor and market development",
    ],
  },
];

function Services() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const headingRef = useRef(null);
  const productRef = useRef(null);
  const panelRef = useRef(null);
  const cardsTrackRef = useRef(null);
  const cardsRef = useRef([]);
  const bottomRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);

  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;

    if (!section || !scene || reduceMotion) return;

    const mm = gsap.matchMedia(section);

    // DESKTOP CINEMATIC PINNED EXPERIENCE
    mm.add("(min-width: 901px)", () => {
      const cards = cardsRef.current.filter(Boolean);
      const track = cardsTrackRef.current;

      if (!track || !cards.length) return;

      const getOverflow = () =>
        Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

      const getScrollLength = () =>
        Math.max(1500, getOverflow() * 1.4 + 1200);

      gsap.set(cards, {
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollLength()}`,
          pin: scene,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!counterRef.current) return;

            const index = Math.min(
              cards.length,
              Math.floor(self.progress * cards.length) + 1
            );

            counterRef.current.textContent =
              `${String(index).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
          },
        },
      });

      // Opening headline moves upward.
      timeline.to(
        headingRef.current,
        {
          y: -45,
          opacity: 0.25,
          ease: "none",
          duration: 0.45,
        },
        0
      );

      // Product visual shifts and zooms.
      timeline.to(
        productRef.current,
        {
          scale: 1.12,
          xPercent: 5,
          yPercent: -8,
          rotate: -3,
          ease: "none",
          duration: 1,
        },
        0
      );

      // Cream opportunity panel moves into focus.
      timeline.fromTo(
        panelRef.current,
        {
          y: 65,
        },
        {
          y: 0,
          ease: "none",
          duration: 0.5,
        },
        0.2
      );

      // Horizontal movement only when cards overflow.
      if (getOverflow() > 0) {
        timeline.to(
          track,
          {
            x: () => -getOverflow(),
            ease: "none",
            duration: 1.8,
          },
          0.55
        );
      }

      // Sequential card emphasis.
      cards.forEach((card, index) => {
        const position = 0.55 + index * 0.28;

        timeline.to(
          card,
          {
            scale: 1.035,
            y: -8,
            opacity: 1,
            ease: "none",
            duration: 0.12,
          },
          position
        );

        timeline.to(
          card,
          {
            scale: 1,
            y: 0,
            ease: "none",
            duration: 0.12,
          },
          position + 0.13
        );
      });

      // Bottom enquiry strip enters.
      timeline.fromTo(
        bottomRef.current,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          duration: 0.35,
        },
        2.15
      );

      // Scroll progress.
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollLength()}`,
          scrub: true,
        },
      });
    });

    // MOBILE: NATURAL SCROLLING
    mm.add("(max-width: 900px)", () => {
      const cards = cardsRef.current.filter(Boolean);

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsTrackRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (bottomRef.current) {
        gsap.fromTo(
          bottomRef.current,
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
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
      className="services-section"
      id="models"
      style={{
        "--services-bg-image": `url("${servicesBg}")`,
      }}
    >
      <div ref={sceneRef} className="services-scene">

        {/* BACKGROUND */}
        <div className="services-background" />
        <div className="services-background-overlay" />
        <div className="services-background-glow" />
        <div className="services-grain" />

        {/* DECORATIVE HERITAGE BOTTLE */}
        <div className="services-watermark" aria-hidden="true">
          GOLI
          <br />
          SODA
        </div>

        {/* HERO CHAPTER */}
        <div className="services-hero">

          <motion.div
            ref={headingRef}
            className="services-heading"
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
              className="services-eyebrow"
              variants={reveal}
            >
              <span className="services-eyebrow-dot" />
              EXPLORE BUSINESS OPPORTUNITIES
            </motion.span>

            <motion.h2 variants={reveal}>
              Choose Your Goli Soda
              <br />
              <span>Business Model.</span>
            </motion.h2>

            <motion.div
              className="services-title-underline"
              variants={reveal}
            />

            <motion.p variants={reveal}>
              Whether you want to manufacture, distribute or start
              your own retail outlet, explore different ways to enter
              the Goli Soda industry with business and operational support.
            </motion.p>

            <motion.div
              className="services-hero-stats"
              variants={reveal}
            >
              <div>
                <strong>06</strong>
                <span>BUSINESS MODELS</span>
              </div>

              <div>
                <strong>360°</strong>
                <span>BUSINESS SUPPORT</span>
              </div>

              <div>
                <strong>GROW</strong>
                <span>YOUR OWN BRAND</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT PRODUCT VISUAL */}
          <div
            ref={productRef}
            className="services-product-visual"
          >
            <div className="services-product-glow" />

            <img
              src={heroImage}
              alt="Colourful Goli Soda bottles"
              loading="lazy"
            />

            <span className="services-product-caption">
              A TRADITIONAL DRINK.
              <br />
              A MODERN BUSINESS.
            </span>
          </div>
        </div>

        {/* CREAM BUSINESS OPPORTUNITY PANEL */}
        <div
          ref={panelRef}
          className="services-opportunity-panel"
        >
          <div className="services-panel-heading">
            <span />
            <strong>SIX BUSINESS OPPORTUNITIES</strong>
            <span />
          </div>

          <div className="services-cards-window">
            <div
              ref={cardsTrackRef}
              className="services-cards-track"
            >
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <article
                    className="service-card"
                    key={service.number}
                    ref={(element) => {
                      cardsRef.current[index] = element;
                    }}
                  >
                    <div className="service-card-image">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                      />

                      <div className="service-image-overlay" />

                      <span className="service-number">
                        {service.number}
                      </span>

                      <span className="service-icon">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="service-card-content">
                      <h3>{service.title}</h3>

                      <p>{service.description}</p>

                      <a
                        href="#contact"
                        className="service-link"
                        aria-label={`Explore ${service.title}`}
                      >
                        EXPLORE THIS OPPORTUNITY
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM BUSINESS ENQUIRY */}
        <div
          ref={bottomRef}
          className="services-bottom"
        >
          <span className="services-bottom-icon">
            <Handshake size={34} strokeWidth={1.5} />
          </span>

          <div className="services-bottom-divider" />

          <div className="services-bottom-copy">
            <span>
              NOT SURE WHICH BUSINESS MODEL IS RIGHT FOR YOU?
            </span>

            <strong>
              Let's identify the right opportunity for your goals.
            </strong>
          </div>

          <a
            href="#contact"
            className="services-bottom-link"
          >
            Discuss Your Business Idea
            <ArrowUpRight size={19} />
          </a>
        </div>

        {/* SCROLL PROGRESS */}
        <div className="services-progress">
          <span className="services-progress-track" />
          <span
            ref={progressRef}
            className="services-progress-fill"
          />
        </div>

        <div className="services-counter">
          <span ref={counterRef}>01 / 06</span>
          <span>SCROLL TO EXPLORE</span>
        </div>

      </div>
    </section>
  );
}

export default Services;
