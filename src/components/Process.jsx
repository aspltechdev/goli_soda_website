
import { useLayoutEffect, useRef } from "react";
import {
  MessageCircle,
  Target,
  ClipboardList,
  Factory,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Process.css";
import z1 from "../assets/z1.png";
import z2 from "../assets/z2.png";
import z3 from "../assets/z3.png";
import z4 from "../assets/z4.png";
import z5 from "../assets/z5.png";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Connect With Us",
    eyebrow: "START A CONVERSATION",
    description: "Tell us about your business interests, investment expectations and your vision.",
    points: ["Understand your goals", "Discuss your expectations"],
    image: z1,
    alt: "Goli Soda business consultation",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Choose Your Business Model",
    eyebrow: "FIND YOUR OPPORTUNITY",
    description: "Explore the right opportunity for you – manufacturing, distribution, outlet, franchise or private-label.",
    points: ["Compare business models", "Identify your direction"],
    image: z2,
    alt: "Goli Soda beverage bottles",
    icon: Target,
  },
  {
    number: "03",
    title: "Market & Business Planning",
    eyebrow: "PLAN WITH CLARITY",
    description: "Evaluate your target location, customer segments, sales channels and resource requirements.",
    points: ["Location & market assessment", "Business requirements"],
    image: z3,
    alt: "Business planning and market analysis",
    icon: ClipboardList,
  },
  {
    number: "04",
    title: "Setup & Operational Guidance",
    eyebrow: "PREPARE FOR EXECUTION",
    description: "Understand the requirements for equipment, bottling, packaging, branding and distribution.",
    points: ["Setup & resource planning", "Operational guidance"],
    image: z4,
    alt: "Beverage manufacturing facility",
    icon: Factory,
  },
  {
    number: "05",
    title: "Launch & Growth Planning",
    eyebrow: "MOVE TOWARDS GROWTH",
    description: "Plan your market entry, retailer connections, promotions and next steps for growth.",
    points: ["Market development", "Expansion opportunities"],
    image: z5,
    alt: "Retail business and growth planning",
    icon: TrendingUp,
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const markersRef = useRef([]);
  const pathRef = useRef(null);
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = cardsRef.current.filter(Boolean);
        const markers = markersRef.current.filter(Boolean);
        const path = pathRef.current;
        const length = path?.getTotalLength?.() || 1400;

        gsap.set(headingRef.current, { autoAlpha: 0, y: 28 });
        gsap.set(cards, { autoAlpha: 0, y: 55, rotate: (i) => (i === 0 ? -1.2 : 0.8) });
        gsap.set(markers, { autoAlpha: 0, scale: 0.5, transformOrigin: "50% 50%" });
        gsap.set(ctaRef.current, { autoAlpha: 0, y: 22 });
        if (path) gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(headingRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0);
        if (path) timeline.to(path, { strokeDashoffset: 0, duration: 2.1, ease: "none" }, 0.25);

        cards.forEach((card, i) => {
          const at = 0.25 + i * 0.24;
          timeline.to(card, {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.45,
            ease: "power3.out",
          }, at);
          if (markers[i]) {
            timeline.to(markers[i], {
              autoAlpha: 1,
              scale: 1,
              duration: 0.24,
              ease: "back.out(1.7)",
            }, at + 0.12);
          }
        });
        timeline.to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.75);

        return () => timeline.scrollTrigger?.kill();
      });

      mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
        gsap.set([headingRef.current, ...cardsRef.current, ...markersRef.current, ctaRef.current].filter(Boolean), {
          clearProps: "all",
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          scale: 1,
        });
        if (pathRef.current) gsap.set(pathRef.current, { clearProps: "all" });
      });

      return () => mm.revert();
    }, section);

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    const images = Array.from(section.querySelectorAll("img"));
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", refresh, { once: true });
    });
    window.addEventListener("load", refresh);
    refresh();

    return () => {
      images.forEach((img) => img.removeEventListener("load", refresh));
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section className="process-section" id="process" ref={sectionRef}>
      <div className="process-stage">
        {/* <div className="process-decor" aria-hidden="true">
          <span className="process-red-fold process-red-fold-top" />
          <span className="process-red-fold process-red-fold-bottom" />
          <span className="process-bubble process-bubble-1" />
          <span className="process-bubble process-bubble-2" />
          <span className="process-bubble process-bubble-3" />
          <span className="process-bottle" />
          <span className="process-factory" />
        </div> */}

        <header className="process-heading" ref={headingRef}>
          <div className="process-eyebrow">OUR PROCESS <span /></div>
          <h2>How It <em>Works?</em></h2>
          <p>A simple, step-by-step journey to help you start, setup and grow<br className="process-desktop-break" /> your Goli Soda business with the right guidance and support.</p>
        </header>

        <div className="process-canvas">
          <svg className="process-route" viewBox="0 0 1500 590" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="processRouteGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a90a15" />
                <stop offset="55%" stopColor="#ed1c24" />
                <stop offset="100%" stopColor="#a90a15" />
              </linearGradient>
              <filter id="processRouteGlow" x="-20%" y="-80%" width="140%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path className="process-route-shadow" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
            <path ref={pathRef} className="process-route-line" d="M 4 530 C 160 465 240 490 365 475 S 560 408 710 380 S 925 320 1060 300 S 1300 235 1470 188" />
            <path className="process-route-arrow" d="M 1435 158 L 1470 188 L 1430 197" />
          </svg>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                className={`process-card process-card-${index + 1}`}
                key={step.number}
                ref={(el) => { cardsRef.current[index] = el; }}
              >
                <div className="process-card-image">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(event) => { event.currentTarget.style.display = "none"; }}
                  />
                  <span className="process-image-number">{step.number}</span>
                </div>
                <div className="process-card-content">
                  <span className="process-card-icon"><Icon size={22} strokeWidth={2} /></span>
                  <span className="process-card-eyebrow">{step.eyebrow}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <ul>
                    {step.points.map((point) => (
                      <li key={point}><CheckCircle2 size={17} />{point}</li>
                    ))}
                  </ul>
                </div>
                <span className="process-number-marker" ref={(el) => { markersRef.current[index] = el; }}>
                  {step.number}
                </span>
              </article>
            );
          })}
        </div>

        <a className="process-cta" href="#contact" ref={ctaRef}>
          Start Your Goli Soda Journey <ArrowUpRight size={22} />
        </a>
      </div>
    </section>
  );
}
