

// import {
//   ArrowRight,
//   ArrowUpRight,
//   MessageCircle,
//   MapPin,
//   Phone,
// } from "lucide-react";

// import logo from "../assets/logo.png";
// import "./Footer.css";

// const WHATSAPP_NUMBER = "919876543210"; // Replace with your actual number

// const quickLinks = [
//   { label: "Home", href: "#home" },
//   { label: "About Us", href: "#about" },
//   { label: "Our Services", href: "#services" },
//   { label: "Business Models", href: "#models" },
//   { label: "Our Process", href: "#process" },
//   { label: "Contact Us", href: "#contact" },
// ];

// const solutions = [
//   { label: "Business Planning", href: "#services" },
//   { label: "Manufacturing Setup", href: "#models" },
//   { label: "Distribution Strategy", href: "#models" },
//   { label: "Retail & Franchise", href: "#models" },
//   { label: "Private Label Consulting", href: "#services" },
// ];

// function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="professional-footer" id="footer">
//       <div className="pf-container">
//         {/* Main Footer */}
//         <div className="pf-main">

//           {/* Brand & Logo */}
//           <div className="pf-brand">
//             <a
//               href="#home"
//               className="pf-logo"
//               aria-label="Goli Soda Business Consultancy - Home"
//             >
//               <img
//                 src={logo}
//                 alt="Goli Soda Business Consultancy"
//                 className="pf-logo-image"
//               />
//             </a>

//             <h2 className="pf-brand-name">
//               Goli Soda <span>Business Consultancy</span>
//             </h2>

//             <p className="pf-description">
//               Helping entrepreneurs explore, plan, and build
//               sustainable business opportunities in the Goli Soda
//               industry through strategic guidance and business
//               development support.
//             </p>

//             <a
//               className="pf-whatsapp"
//               href={`https://wa.me/${WHATSAPP_NUMBER}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <MessageCircle size={18} />
//               <span>Connect with our team</span>
//               <ArrowUpRight size={16} />
//             </a>
//           </div>

//           {/* Quick Links */}
//           <nav className="pf-column" aria-label="Quick links">
//             <h3>Quick Links</h3>

//             {quickLinks.map((link) => (
//               <a href={link.href} key={link.label}>
//                 {link.label}
//               </a>
//             ))}
//           </nav>

//           {/* Business Solutions */}
//           <nav className="pf-column" aria-label="Business solutions">
//             <h3>Our Expertise</h3>

//             {solutions.map((solution) => (
//               <a href={solution.href} key={solution.label}>
//                 {solution.label}
//               </a>
//             ))}
//           </nav>

//           {/* Contact Section */}
//           <div className="pf-contact">
//             <h3>Let's Talk Business</h3>

//             <p>
//               Have a business idea? Let's discuss the right
//               strategy to turn your vision into an actionable plan.
//             </p>

//             <a href="#contact" className="pf-contact-button">
//               Discuss Your Idea
//               <ArrowRight size={17} />
//             </a>

//             <div className="pf-contact-detail">
//               <MapPin size={17} />
//               <span>Goli Soda Business Consultancy</span>
//             </div>

//             <a
//               className="pf-contact-detail"
//               href={`https://wa.me/${WHATSAPP_NUMBER}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <Phone size={17} />
//               <span>Connect on WhatsApp</span>
//             </a>
//           </div>
//         </div>

//         {/* Copyright Bar */}
//         <div className="pf-bottom">
//           <p>
//             © {currentYear}{" "}
//             <strong>Goli Soda Business Consultancy.</strong>{" "}
//             All rights reserved.
//           </p>

//           <span className="pf-bottom-tagline">
//             PLAN. BUILD. GROW.
//           </span>

//           <a href="#home" className="pf-back-top">
//             Back to top
//             <ArrowUpRight size={15} />
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";

import logo from "../assets/logo.png";
import "./Footer.css";

const WHATSAPP_NUMBER = "919876543210"; // Replace with your actual WhatsApp number

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Business Models", href: "#models" },
  { label: "Our Process", href: "#process" },
  { label: "Contact Us", href: "#contact" },
];

const solutions = [
  { label: "Business Planning", href: "#services" },
  { label: "Manufacturing Setup", href: "#models" },
  { label: "Distribution Strategy", href: "#models" },
  { label: "Retail & Franchise", href: "#models" },
  { label: "Private Label Consulting", href: "#services" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="professional-footer" id="footer">
      <div className="pf-top-glow" aria-hidden="true" />

      <div className="pf-container">
        {/* <div className="pf-cta-band">
          <div className="pf-cta-copy">
            <span className="pf-eyebrow">YOUR NEXT MOVE STARTS HERE</span>
            <h2>
              Ready to build your
              <span> Goli Soda business?</span>
            </h2>
            <p>
              From the first idea to your next growth milestone, let's plan
              the right opportunity together.
            </p>
          </div>

          <a href="#contact" className="pf-cta-button">
            <span>Let's Discuss Your Plan</span>
            <span className="pf-cta-button-icon">
              <ArrowUpRight size={20} />
            </span>
          </a>
          <span className="pf-cta-orbit pf-cta-orbit-one" aria-hidden="true" />
          <span className="pf-cta-orbit pf-cta-orbit-two" aria-hidden="true" />
        </div> */}

        <div className="pf-main">
          <div className="pf-brand">
            <a
              href="#home"
              className="pf-logo-lockup"
              aria-label="Goli Soda Business Consultancy - Home"
            >
              <span className="pf-logo-mark">
                <img
                  src={logo}
                  alt="Asoka"
                  className="pf-logo-image"
                />
              </span>
              <span className="pf-brand-text">
                <strong>
                  GOLI <span>SODA</span>
                </strong>
                <small>BUSINESS CONSULTANCY</small>
              </span>
            </a>

            <p className="pf-description">
              Helping entrepreneurs explore, plan and build sustainable
              opportunities in the Goli Soda industry through strategic
              guidance and business development support.
            </p>

            <a
              className="pf-whatsapp"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              <span>Connect with our team</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <nav className="pf-column" aria-label="Quick links">
            <h3>Explore</h3>
            {quickLinks.map((link) => (
              <a href={link.href} key={link.label}>
                <span>{link.label}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </nav>

          <nav className="pf-column" aria-label="Business solutions">
            <h3>Our Expertise</h3>
            {solutions.map((solution) => (
              <a href={solution.href} key={solution.label}>
                <span>{solution.label}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </nav>

          <div className="pf-contact">
            <h3>Let's Talk Business</h3>
            <p>
              Have a business idea? Tell us what you're planning and we'll
              help you explore the next steps.
            </p>

            <a href="#contact" className="pf-contact-button">
              Discuss Your Idea
              <ArrowRight size={17} />
            </a>

            <div className="pf-contact-meta">
              <div className="pf-contact-detail">
                <span className="pf-contact-icon"><MapPin size={17} /></span>
                <span>
                  <small>OUR LOCATION</small>
                  <strong>Pondicherry, India</strong>
                </span>
              </div>

              <a
                className="pf-contact-detail"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="pf-contact-icon"><Phone size={17} /></span>
                <span>
                  <small>GET IN TOUCH</small>
                  <strong>Chat with our team</strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="pf-bottom">
          <p>
            © {currentYear} <strong>Goli Soda Business Consultancy.</strong>{" "}
            All rights reserved.
          </p>

          <span className="pf-bottom-tagline">PLAN. BUILD. GROW.</span>

          <a href="#home" className="pf-back-top">
            Back to top
            <span><ArrowUpRight size={15} /></span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
