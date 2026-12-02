
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import {
//   MapPin,
//   Phone,
//   MessageCircle,
//   Send,
//   CheckCircle2,
//   ArrowUpRight,
//   Factory,
//   Truck,
//   Store,
//   UserRound,
//   Mail,
//   Layers3,
//   IndianRupee,
//   LockKeyhole,
// } from "lucide-react";

// import "./ContactForm.css";
// import contactHeroImage from "../assets/h111.png";

// gsap.registerPlugin(ScrollTrigger);

// const WHATSAPP_NUMBER = "919876543210"; // Replace with the official WhatsApp number.

// const contactBenefits = [
//   "Discuss your business goals",
//   "Explore the right business model",
//   "Understand your next steps",
// ];

// const businessOptions = [
//   "Manufacturing",
//   "Distribution",
//   "Retail Business",
//   "Franchise",
//   "Private Label",
//   "Business Planning",
//   "Other",
// ];

// const investmentOptions = [
//   "Below ₹2 lakh",
//   "₹2 lakh – ₹5 lakh",
//   "₹5 lakh – ₹10 lakh",
//   "₹10 lakh – ₹25 lakh",
//   "Above ₹25 lakh",
//   "Need guidance",
// ];

// function ContactForm() {
//   const sectionRef = useRef(null);
//   const headingRef = useRef(null);
//   const benefitRefs = useRef(null);
//   const modelRefs = useRef(null);
//   const detailsRefs = useRef(null);
//   const formCardRef = useRef(null);
//   const bottleImageRef = useRef(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     businessModel: "",
//     investmentRange: "",
//     message: "",
//   });
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return undefined;

//     const ctx = gsap.context(() => {
//       const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//       const heading = headingRef.current;
//       const benefits = benefitRefs.current
//         ? gsap.utils.toArray(".contact-benefit", benefitRefs.current)
//         : [];
//       const models = modelRefs.current
//         ? gsap.utils.toArray(".contact-model", modelRefs.current)
//         : [];
//       const details = detailsRefs.current
//         ? gsap.utils.toArray(".contact-detail", detailsRefs.current)
//         : [];
//       const formCard = formCardRef.current;
//       const fields = formCard
//         ? gsap.utils.toArray(".contact-field, .contact-submit, .contact-form-note", formCard)
//         : [];
//       const bottleImage = bottleImageRef.current;
//       const bubbles = gsap.utils.toArray(".contact-bubble", section);

//       if (reduceMotion) {
//         gsap.set([heading, ...benefits, ...models, ...details, formCard, ...fields, bottleImage, ...bubbles].filter(Boolean), {
//           clearProps: "all",
//         });
//         return;
//       }

//       gsap.set(heading, { autoAlpha: 0, y: 32 });
//       gsap.set(benefits, { autoAlpha: 0, x: -18 });
//       gsap.set(models, { autoAlpha: 0, y: 22, scale: 0.96 });
//       gsap.set(details, { autoAlpha: 0, y: 18 });
//       gsap.set(formCard, { autoAlpha: 0, x: 38, y: 24, scale: 0.985 });
//       gsap.set(fields, { autoAlpha: 0, y: 14 });
//       gsap.set(bottleImage, { autoAlpha: 0, y: 28, scale: 0.94 });
//       gsap.set(bubbles, { autoAlpha: 0, scale: 0.5 });

//       const reveal = gsap.timeline({
//         defaults: { ease: "power3.out" },
//         scrollTrigger: {
//           trigger: section,
//           start: "top 72%",
//           once: true,
//           invalidateOnRefresh: true,
//         },
//       });

//       reveal
//         .to(heading, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
//         .to(bottleImage, { autoAlpha: 1, y: 0, scale: 1, duration: 1.05 }, 0.12)
//         .to(benefits, { autoAlpha: 1, x: 0, duration: 0.48, stagger: 0.11 }, 0.36)
//         .to(models, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1 }, 0.72)
//         .to(details, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1 }, 0.98)
//         .to(formCard, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.9 }, 0.18)
//         .to(fields, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.075 }, 0.7)
//         .to(bubbles, { autoAlpha: 1, scale: 1, duration: 0.55, stagger: 0.08 }, 0.45);

//       // Gentle product-image drift; this is independent of the entrance timeline.
//       if (bottleImage) {
//         gsap.to(bottleImage, {
//           y: -9,
//           duration: 3.8,
//           ease: "sine.inOut",
//           yoyo: true,
//           repeat: -1,
//           scrollTrigger: {
//             trigger: section,
//             start: "top bottom",
//             end: "bottom top",
//             toggleActions: "play pause play pause",
//           },
//         });
//       }

//       requestAnimationFrame(() => ScrollTrigger.refresh());
//     }, section);

//     return () => ctx.revert();
//   }, []);

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData((previous) => ({ ...previous, [name]: value }));
//     if (error) setError("");
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     if (!formData.name.trim() || !formData.phone.trim()) {
//       setError("Please enter your name and phone number.");
//       return;
//     }

//     const message = [
//       "Hello, I would like to enquire about Goli Soda Business Consultancy.",
//       "",
//       `Name: ${formData.name.trim()}`,
//       `Phone: ${formData.phone.trim()}`,
//       `Email: ${formData.email.trim() || "Not provided"}`,
//       `Business Model: ${formData.businessModel || "Not selected"}`,
//       `Investment Range: ${formData.investmentRange || "Not specified"}`,
//       `Requirements: ${formData.message.trim() || "Not specified"}`,
//     ].join("\n");

//     const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
//     window.open(whatsappUrl, "_blank", "noopener,noreferrer");
//   };

//   return (
//     <section className="contact-section" id="contact" ref={sectionRef}>
//       <div className="contact-background" aria-hidden="true">
//         <span className="contact-orb contact-orb-one" />
//         <span className="contact-orb contact-orb-two" />
//         <span className="contact-bubble contact-bubble-one" />
//         <span className="contact-bubble contact-bubble-two" />
//         <span className="contact-bubble contact-bubble-three" />
//         <span className="contact-red-swoosh" />
//       </div>

//       <div className="contact-container">
//         <div className="contact-copy">
//           <div className="contact-copy-inner" ref={headingRef}>
//             <span className="contact-eyebrow">
//               <span className="contact-eyebrow-dot" />
//               LET&apos;S CONNECT
//               <span className="contact-eyebrow-line" />
//             </span>

//             <h2>
//               Let&apos;s Discuss
//               <br />
//               Your <span>Business Idea.</span>
//             </h2>

//             <div className="contact-heading-underline" />

//             <p className="contact-description">
//               Have a vision for a Goli Soda manufacturing unit, distribution
//               business, retail outlet, or franchise? Tell us about your plans.
//               Let&apos;s explore the right opportunity for you.
//             </p>
//           </div>

//           <div className="contact-benefits" ref={benefitRefs}>
//             {contactBenefits.map((benefit) => (
//               <div className="contact-benefit" key={benefit}>
//                 <span className="contact-benefit-icon"><CheckCircle2 size={17} /></span>
//                 <span>{benefit}</span>
//               </div>
//             ))}
//           </div>

//           <div className="contact-models" ref={modelRefs}>
//             <div className="contact-model">
//               <span><Factory size={25} /></span>
//               <small>Manufacturing</small>
//             </div>
//             <div className="contact-model">
//               <span><Truck size={25} /></span>
//               <small>Distribution</small>
//             </div>
//             <div className="contact-model">
//               <span><Store size={25} /></span>
//               <small>Retail &amp; Franchise</small>
//             </div>
//           </div>

//           <div className="contact-product-visual" aria-hidden="true">
//             <img ref={bottleImageRef} src={contactHeroImage} alt="" />
//           </div>

//           <div className="contact-details" ref={detailsRefs}>
//             <a className="contact-detail" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
//               <span className="contact-detail-icon whatsapp"><MessageCircle size={20} /></span>
//               <span className="contact-detail-text">
//                 <small>CHAT ON WHATSAPP</small>
//                 <strong>+91 98765 43210</strong>
//               </span>
//             </a>
//             <a className="contact-detail" href={`tel:+${WHATSAPP_NUMBER}`}>
//               <span className="contact-detail-icon"><Phone size={20} /></span>
//               <span className="contact-detail-text">
//                 <small>CALL US</small>
//                 <strong>+91 98765 43210</strong>
//               </span>
//             </a>
//             <div className="contact-detail">
//               <span className="contact-detail-icon"><MapPin size={20} /></span>
//               <span className="contact-detail-text">
//                 <small>OUR OFFICE</small>
//                 <strong>Pondicherry, India</strong>
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="contact-form-column">
//           <div className="contact-form-wrapper" ref={formCardRef}>
//             <div className="contact-form-top">
//               <span className="contact-form-icon"><MessageCircle size={28} /></span>
//               <div className="contact-form-heading">
//                 <h3>Send an Enquiry</h3>
//                 <p>Share your details and our team will get in touch with you shortly.</p>
//               </div>
//             </div>

//             <div className="contact-form-divider" />

//             <form className="contact-form" onSubmit={handleSubmit}>
//               <div className="contact-form-row">
//                 <div className="contact-field">
//                   <label htmlFor="contact-name"><UserRound size={17} /> Your Name <span>*</span></label>
//                   <input id="contact-name" type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} autoComplete="name" required />
//                 </div>
//                 <div className="contact-field">
//                   <label htmlFor="contact-phone"><Phone size={17} /> Phone Number <span>*</span></label>
//                   <input id="contact-phone" type="tel" name="phone" placeholder="Your mobile number" value={formData.phone} onChange={handleChange} autoComplete="tel" inputMode="tel" required />
//                 </div>
//               </div>

//               <div className="contact-form-row">
//                 <div className="contact-field">
//                   <label htmlFor="contact-email"><Mail size={17} /> Email Address</label>
//                   <input id="contact-email" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} autoComplete="email" />
//                 </div>
//                 <div className="contact-field">
//                   <label htmlFor="contact-model"><Layers3 size={17} /> Business Model</label>
//                   <select id="contact-model" name="businessModel" value={formData.businessModel} onChange={handleChange}>
//                     <option value="">Select a model</option>
//                     {businessOptions.map((option) => <option value={option} key={option}>{option}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="contact-field">
//                 <label htmlFor="contact-investment"><IndianRupee size={17} /> Investment Range</label>
//                 <select id="contact-investment" name="investmentRange" value={formData.investmentRange} onChange={handleChange}>
//                   <option value="">Select your investment range</option>
//                   {investmentOptions.map((option) => <option value={option} key={option}>{option}</option>)}
//                 </select>
//               </div>

//               <div className="contact-field contact-message-field">
//                 <label htmlFor="contact-message"><MessageCircle size={17} /> Tell us about your requirements</label>
//                 <textarea id="contact-message" name="message" rows={4} placeholder="Share your location, business idea, or goals..." value={formData.message} onChange={handleChange} />
//               </div>

//               {error && <p className="contact-error" role="alert">{error}</p>}

//               <button type="submit" className="contact-submit">
//                 <MessageCircle size={20} />
//                 <span>Send Enquiry on WhatsApp</span>
//                 <ArrowUpRight size={20} />
//               </button>

//               <p className="contact-form-note">
//                 <LockKeyhole size={14} />
//                 We respect your privacy. Your details are safe with us.
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContactForm;

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Factory,
  Truck,
  Store,
  UserRound,
  Mail,
  Layers3,
  IndianRupee,
  LockKeyhole,
} from "lucide-react";

import "./ContactForm.css";
import contactHeroImage from "../assets/c123.png";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "919876543210"; // Replace with the official WhatsApp number.

const contactBenefits = [
  "Discuss your business goals",
  "Explore the right business model",
  "Understand your next steps",
];

const businessOptions = [
  "Manufacturing",
  "Distribution",
  "Retail Business",
  "Franchise",
  "Private Label",
  "Business Planning",
  "Other",
];

const investmentOptions = [
  "Below ₹2 lakh",
  "₹2 lakh – ₹5 lakh",
  "₹5 lakh – ₹10 lakh",
  "₹10 lakh – ₹25 lakh",
  "Above ₹25 lakh",
  "Need guidance",
];

function ContactForm() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const benefitRefs = useRef(null);
  const modelRefs = useRef(null);
  const detailsRefs = useRef(null);
  const formCardRef = useRef(null);
  const bottleImageRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessModel: "",
    investmentRange: "",
    message: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const heading = headingRef.current;
      const benefits = benefitRefs.current
        ? gsap.utils.toArray(".contact-benefit", benefitRefs.current)
        : [];
      const models = modelRefs.current
        ? gsap.utils.toArray(".contact-model", modelRefs.current)
        : [];
      const details = detailsRefs.current
        ? gsap.utils.toArray(".contact-detail", detailsRefs.current)
        : [];
      const formCard = formCardRef.current;
      const fields = formCard
        ? gsap.utils.toArray(".contact-field, .contact-submit, .contact-form-note", formCard)
        : [];
      const bottleImage = bottleImageRef.current;
      const bubbles = gsap.utils.toArray(".contact-bubble", section);

      if (reduceMotion) {
        gsap.set([heading, ...benefits, ...models, ...details, formCard, ...fields, bottleImage, ...bubbles].filter(Boolean), {
          clearProps: "all",
        });
        return;
      }

      gsap.set(heading, { autoAlpha: 0, y: 32 });
      gsap.set(benefits, { autoAlpha: 0, x: -18 });
      gsap.set(models, { autoAlpha: 0, y: 22, scale: 0.96 });
      gsap.set(details, { autoAlpha: 0, y: 18 });
      gsap.set(formCard, { autoAlpha: 0, x: 38, y: 24, scale: 0.985 });
      gsap.set(fields, { autoAlpha: 0, y: 14 });
      gsap.set(bottleImage, { autoAlpha: 0, y: 28, scale: 0.94 });
      gsap.set(bubbles, { autoAlpha: 0, scale: 0.5 });

      const reveal = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      reveal
        .to(heading, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
        .to(bottleImage, { autoAlpha: 1, y: 0, scale: 1, duration: 1.05 }, 0.12)
        .to(benefits, { autoAlpha: 1, x: 0, duration: 0.48, stagger: 0.11 }, 0.36)
        .to(models, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1 }, 0.72)
        .to(details, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1 }, 0.98)
        .to(formCard, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.9 }, 0.18)
        .to(fields, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.075 }, 0.7)
        .to(bubbles, { autoAlpha: 1, scale: 1, duration: 0.55, stagger: 0.08 }, 0.45);

      // Gentle product-image drift; this is independent of the entrance timeline.
      if (bottleImage) {
        gsap.to(bottleImage, {
          y: -9,
          duration: 3.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play pause play pause",
          },
        });
      }

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    const message = [
      "Hello, I would like to enquire about Goli Soda Business Consultancy.",
      "",
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Email: ${formData.email.trim() || "Not provided"}`,
      `Business Model: ${formData.businessModel || "Not selected"}`,
      `Investment Range: ${formData.investmentRange || "Not specified"}`,
      `Requirements: ${formData.message.trim() || "Not specified"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-background" aria-hidden="true">
        <span className="contact-orb contact-orb-one" />
        <span className="contact-orb contact-orb-two" />
        <span className="contact-bubble contact-bubble-one" />
        <span className="contact-bubble contact-bubble-two" />
        <span className="contact-bubble contact-bubble-three" />
        <span className="contact-red-swoosh" />
      </div>

      <div className="contact-container">
        <div className="contact-copy">
          <div className="contact-copy-inner" ref={headingRef}>
            <span className="contact-eyebrow">
              <span className="contact-eyebrow-dot" />
              LET&apos;S CONNECT
              <span className="contact-eyebrow-line" />
            </span>

            <h2>
              Let&apos;s Discuss
              <br />
              Your <span>Business Idea.</span>
            </h2>

            <div className="contact-heading-underline" />

            <p className="contact-description">
              Have a vision for a Goli Soda manufacturing unit, distribution
              business, retail outlet, or franchise? Tell us about your plans.
              Let&apos;s explore the right opportunity for you.
            </p>
          </div>

          <div className="contact-benefits" ref={benefitRefs}>
            {contactBenefits.map((benefit) => (
              <div className="contact-benefit" key={benefit}>
                <span className="contact-benefit-icon"><CheckCircle2 size={17} /></span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="contact-models" ref={modelRefs}>
            <div className="contact-model">
              <span><Factory size={25} /></span>
              <small>Manufacturing</small>
            </div>
            <div className="contact-model">
              <span><Truck size={25} /></span>
              <small>Distribution</small>
            </div>
            <div className="contact-model">
              <span><Store size={25} /></span>
              <small>Retail &amp; Franchise</small>
            </div>
          </div>

          <div className="contact-details" ref={detailsRefs}>
            <a className="contact-detail" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
              <span className="contact-detail-icon whatsapp"><MessageCircle size={20} /></span>
              <span className="contact-detail-text">
                <small>CHAT ON WHATSAPP</small>
                <strong>+91 98765 43210</strong>
              </span>
            </a>
            <a className="contact-detail" href={`tel:+${WHATSAPP_NUMBER}`}>
              <span className="contact-detail-icon"><Phone size={20} /></span>
              <span className="contact-detail-text">
                <small>CALL US</small>
                <strong>+91 98765 43210</strong>
              </span>
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin size={20} /></span>
              <span className="contact-detail-text">
                <small>OUR OFFICE</small>
                <strong>Pondicherry, India</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="contact-product-visual" aria-hidden="true">
          <img ref={bottleImageRef} src={contactHeroImage} alt="" />
        </div>

        <div className="contact-form-column">
          <div className="contact-form-wrapper" ref={formCardRef}>
            <div className="contact-form-top">
              <span className="contact-form-icon"><MessageCircle size={28} /></span>
              <div className="contact-form-heading">
                <h3>Send an Enquiry</h3>
                <p>Share your details and our team will get in touch with you shortly.</p>
              </div>
            </div>

            <div className="contact-form-divider" />

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name"><UserRound size={17} /> Your Name <span>*</span></label>
                  <input id="contact-name" type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} autoComplete="name" required />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-phone"><Phone size={17} /> Phone Number <span>*</span></label>
                  <input id="contact-phone" type="tel" name="phone" placeholder="Your mobile number" value={formData.phone} onChange={handleChange} autoComplete="tel" inputMode="tel" required />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-email"><Mail size={17} /> Email Address</label>
                  <input id="contact-email" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} autoComplete="email" />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-model"><Layers3 size={17} /> Business Model</label>
                  <select id="contact-model" name="businessModel" value={formData.businessModel} onChange={handleChange}>
                    <option value="">Select a model</option>
                    {businessOptions.map((option) => <option value={option} key={option}>{option}</option>)}
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-investment"><IndianRupee size={17} /> Investment Range</label>
                <select id="contact-investment" name="investmentRange" value={formData.investmentRange} onChange={handleChange}>
                  <option value="">Select your investment range</option>
                  {investmentOptions.map((option) => <option value={option} key={option}>{option}</option>)}
                </select>
              </div>

              <div className="contact-field contact-message-field">
                <label htmlFor="contact-message"><MessageCircle size={17} /> Tell us about your requirements</label>
                <textarea id="contact-message" name="message" rows={4} placeholder="Share your location, business idea, or goals..." value={formData.message} onChange={handleChange} />
              </div>

              {error && <p className="contact-error" role="alert">{error}</p>}

              <button type="submit" className="contact-submit">
                <MessageCircle size={20} />
                <span>Send Enquiry on WhatsApp</span>
                <ArrowUpRight size={20} />
              </button>

              <p className="contact-form-note">
                <LockKeyhole size={14} />
                We respect your privacy. Your details are safe with us.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
