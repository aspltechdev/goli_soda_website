

import { useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Truck,
  Store,
  Handshake,
  Package,
  ClipboardCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Services.css";

import servicesBg from "../assets/s121.png";
import heroImage from "../assets/s122.png";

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
      "Build your own Goli Soda production unit with setup planning and supply guidance.",
    tag: "BUILD YOUR OWN PRODUCTION UNIT",
    image: ser2,
    features: ["Production setup guidance", "Equipment and facility planning", "Own-brand manufacturing"],
  },
  {
    number: "02",
    category: "BUSINESS MODEL 02",
    icon: Truck,
    title: "Distributor & Agency",
    description:
      "Build a distribution business supplying tea shops, bakeries, restaurants and retailers.",
    tag: "BUILD YOUR DISTRIBUTION NETWORK",
    image: ser3,
    features: ["Distributor opportunities", "Retailer network development", "Regional market supply"],
  },
  {
    number: "03",
    category: "BUSINESS MODEL 03",
    icon: Store,
    title: "Retail Outlet Business",
    description:
      "Start a Goli Soda retail outlet and connect directly with customers in your market.",
    tag: "CONNECT DIRECTLY WITH CUSTOMERS",
    image: ser4,
    features: ["Outlet planning", "Location and product selection", "Retail business guidance"],
  },
  {
    number: "04",
    category: "FRANCHISE OPPORTUNITY",
    icon: Handshake,
    title: "Franchise Development",
    description:
      "Explore franchise opportunities with design, equipment, branding and operational guidance.",
    tag: "GROW WITH A BUSINESS PARTNER",
    image: ser5,
    features: ["Plant and outlet design", "Initial raw-material support", "Staff training and operations"],
  },
  {
    number: "05",
    category: "PRODUCTION OPPORTUNITY",
    icon: Package,
    title: "White Label Manufacturing",
    description:
      "Manufacture beverages for other brands with custom branding and packaging options.",
    tag: "MANUFACTURE FOR OTHER BRANDS",
    image: ser1,
    features: ["Private-label production", "Brand-based packaging", "Bulk and case-volume supply"],
  },
  {
    number: "06",
    category: "BUSINESS SUPPORT",
    icon: ClipboardCheck,
    title: "Operations & Market Growth",
    description:
      "Strengthen your business with process, quality, marketing and market-development support.",
    tag: "BUILD FOR LONG-TERM GROWTH",
    image: ser6,
    features: ["SOP and quality standards", "Digital and social media marketing", "Distributor and market development"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const introRef = useRef(null);
  const visualRef = useRef(null);
  const panelRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const bottomRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const track = trackRef.current;
    if (!section || !scene || !track) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 901px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduceMotion } = context.conditions;
        const cards = cardRefs.current.filter(Boolean);
        const intro = introRef.current;
        const visual = visualRef.current;
        const panel = panelRef.current;
        const bottom = bottomRef.current;
        const progress = progressRef.current;

        if (!cards.length || !intro || !visual || !panel || !bottom || !progress) {
          return undefined;
        }

        if (!desktop || reduceMotion) {
          gsap.set([intro, visual, panel, bottom, ...cards], {
            clearProps: "all",
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
          });
          gsap.set(progress, { scaleX: 0 });
          if (counterRef.current) counterRef.current.textContent = "01 / 06";
          return undefined;
        }

        const getDistance = () =>
          Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

        gsap.set(intro, { autoAlpha: 1, y: 0 });
        gsap.set(visual, { autoAlpha: 1, scale: 1, x: 0 });
        gsap.set(panel, { autoAlpha: 1, y: 0 });
        gsap.set(cards, { autoAlpha: 1, y: 0, scale: 1 });
        gsap.set(bottom, { autoAlpha: 0, y: 30 });
        gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(window.innerHeight * 2.3, getDistance() * 1.35 + 1100)}`,
            pin: scene,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!counterRef.current) return;
              const index = Math.min(
                services.length,
                Math.max(1, Math.floor(self.progress * services.length) + 1)
              );
              counterRef.current.textContent =
                `${String(index).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
            },
          },
        });

        // Opening: headline and bottle visual establish the section.
        tl.to(intro, { y: -34, autoAlpha: 0, duration: 0.55 }, 0);
        tl.to(visual, { x: 80, scale: 1.08, autoAlpha: 0, duration: 0.75 }, 0.05);

        // The opportunity panel rises into the main stage.
        tl.fromTo(
          panel,
          { y: 80, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.55, ease: "power2.out" },
          0.42
        );

        // Horizontal card journey.
        const distance = getDistance();
        if (distance > 0) {
          tl.to(track, { x: () => -getDistance(), duration: 2.2, ease: "none" }, 0.8);
        }

        // Give each card a subtle focus moment as it crosses the centre.
        cards.forEach((card, index) => {
          const focusAt = 0.82 + index * 0.31;
          tl.to(card, { y: -7, scale: 1.025, duration: 0.13, ease: "power1.out" }, focusAt);
          tl.to(card, { y: 0, scale: 1, duration: 0.13, ease: "power1.inOut" }, focusAt + 0.14);
        });

        tl.to(bottom, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 2.75);
        tl.to(progress, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      }
    );

    // Mobile: stacked cards and natural scrolling.
    mm.add("(max-width: 900px)", () => {
      const cards = cardRefs.current.filter(Boolean);
      const bottom = bottomRef.current;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set([...cards, bottom].filter(Boolean), { clearProps: "all", autoAlpha: 1, y: 0 });
        return undefined;
      }

      gsap.set(cards, { autoAlpha: 0, y: 28 });
      if (cards.length) {
        gsap.to(cards, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: track,
            start: "top 88%",
            once: true,
          },
        });
      }

      if (bottom) {
        gsap.fromTo(
          bottom,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: bottom, start: "top 90%", once: true },
          }
        );
      }
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="services-section"
      id="models"
      style={{ "--services-bg-image": `url("${servicesBg}")` }}
    >
      <div ref={sceneRef} className="services-scene">
        <div className="services-background" aria-hidden="true" />
        <div className="services-background-overlay" aria-hidden="true" />
        <div className="services-background-glow" aria-hidden="true" />
        <div className="services-grain" aria-hidden="true" />

        <div className="services-watermark" aria-hidden="true">
          GOLI<br />SODA
        </div>

        {/* Opening chapter: editorial text + product visual */}
        <div className="services-opening">
          <div ref={introRef} className="services-intro">
            <span className="services-eyebrow">
              <span className="services-eyebrow-dot" />
              EXPLORE BUSINESS OPPORTUNITIES
            </span>
            <h2>
              Choose Your Goli Soda
              <br />
              <span>Business Model.</span>
            </h2>
            <div className="services-title-underline" />
            <p>
              From manufacturing and distribution to retail and private label,
              discover business pathways supported by practical guidance.
            </p>
            <div className="services-hero-stats">
              <div><strong>06</strong><span>BUSINESS MODELS</span></div>
              <div><strong>360°</strong><span>BUSINESS SUPPORT</span></div>
              <div><strong>GROW</strong><span>YOUR OWN BRAND</span></div>
            </div>
          </div>

          <div ref={visualRef} className="services-product-visual">
            <div className="services-product-glow" />
            <img src={heroImage} alt="Goli Soda bottle collection" loading="eager" />
            <span className="services-product-caption">
              A TRADITIONAL DRINK.<br />A MODERN BUSINESS.
            </span>
          </div>
        </div>

        {/* Opportunity cards chapter */}
        <div ref={panelRef} className="services-opportunity-panel">
          <div className="services-panel-heading">
            <div>
              <span>THE OPPORTUNITY LANDSCAPE</span>
              <h3>Six ways to build your business.</h3>
            </div>
            <span className="services-panel-count">01 — 06</span>
          </div>

          <div className="services-cards-window">
            <div ref={trackRef} className="services-cards-track">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article
                    className="service-card"
                    key={service.number}
                    ref={(element) => { cardRefs.current[index] = element; }}
                  >
                    <div className="service-card-image">
                      <img src={service.image} alt={service.title} loading="lazy" />
                      <div className="service-image-overlay" />
                      <span className="service-number">{service.number}</span>
                      <span className="service-icon"><Icon size={21} strokeWidth={1.8} /></span>
                      <span className="service-card-tag">{service.tag}</span>
                    </div>

                    <div className="service-card-content">
                      <span className="service-card-category">{service.category}</span>
                      <h4>{service.title}</h4>
                      <p>{service.description}</p>
                      <ul>
                        {service.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                      <a href="#contact" className="service-link" aria-label={`Discuss ${service.title}`}>
                        Discuss this model <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing enquiry strip */}
        <div ref={bottomRef} className="services-bottom">
          <span className="services-bottom-icon"><Handshake size={30} strokeWidth={1.6} /></span>
          <div className="services-bottom-copy">
            <span>NOT SURE WHICH MODEL FITS YOUR GOALS?</span>
            <strong>Let’s identify the right opportunity for you.</strong>
          </div>
          <a href="#contact" className="services-bottom-link">
            Discuss Your Business Idea <ArrowRight size={18} />
          </a>
        </div>

        <div className="services-progress" aria-hidden="true">
          <span className="services-progress-track" />
          <span ref={progressRef} className="services-progress-fill" />
        </div>

        <div className="services-counter">
          <span ref={counterRef}>01 / 06</span>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
}
