import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  Menu,
  X,
  Clock3,
  MapPin,
  MessageCircle,
  Instagram,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, disclaimer, services } from "@/lib/khwaish";
import logo from "@/assets/khwaish-logo.png.asset.json";
export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/treatments", label: "Treatments" },
  { to: "/facilities", label: "Facilities" },
  { to: "/recovery-journey", label: "Recovery Journey" },
  { to: "/contact", label: "Contact" },
] as const;
function Brand() {
  return (
    <Link to="/" className="brand">
      <img className="brand-logo" src={logo.url} alt="Khwaish Foundation official logo" width={64} height={64} />
      <div>
        <div className="brand-name">
          Khwaish Foundation
        </div>
        <div className="brand-subtitle">NASHA MUKTI KENDRA</div>
      </div>
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <div className="topbar">
        <div className="site-container topbar-inner">
          <span>
            <MapPin size={12} />A new beginning, here in Ahmedabad.
          </span>
          <span>
            <Clock3 size={12} />
            24/7 Available<span className="mx-2">|</span>
            <a href="tel:+919825634567">
              <Phone size={11} />
              {business.phone}
            </a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Button variant="help" className="header-help" asChild>
            <Link to="/contact">
              Get Help Now
              <ArrowUpRight />
            </Link>
          </Button>
          <div className="mobile-controls">
            <Button variant="ghost" size="icon" asChild>
              <a href="tel:+919825634567" aria-label="Call Khwaish Foundation">
                <Phone />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-grid">
            <div>
              <Brand />
              <p className="mt-5">
                Compassionate care. Meaningful change.
                <br />A supportive step towards a healthier,
                <br />
                addiction-free life in Ahmedabad.
              </p>
              <div className="flex gap-4 mt-5">
                <a
                  href="https://www.instagram.com/khwaish_foundation_ahmedabad"
                  aria-label="Khwaish on Instagram"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href="https://www.youtube.com/@khwaishfoundation"
                  aria-label="Khwaish YouTube channel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Youtube size={18} />
                </a>
                <a
                  href="https://www.youtube.com/@khwahishfoundation4098"
                  aria-label="Khwaish alternate YouTube channel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>
            <div>
              <h3>Explore Khwaish</h3>
              <div className="footer-links">
                {nav.map((n) => (
                  <Link key={n.to} to={n.to}>
                    {n.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3>Our Services</h3>
              <div className="footer-links">
                {services.map((s) => (
                  <Link to="/services" key={s.title}>
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer-contact">
              <h3>We’re Here to Help</h3>
              <a href="tel:+919825634567">{business.phone}</a>
              <a href="tel:+919904345678">{business.alternate}</a>
              <a href={`mailto:${business.email}`}>{business.email}</a>
              <p>
                Naroda Dehgam Road,
                <br />
                Ahmedabad, Gujarat 382330
              </p>
              <p className="flex items-center gap-2">
                <Clock3 size={13} />
                Open 24 Hours, 7 Days
              </p>
              <p>Male patients only</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getUTCFullYear()} Khwaish Foundation. All rights reserved.</span>
            <div>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
              <Link to="/medical-disclaimer">Medical Disclaimer</Link>
            </div>
          </div>
          <p className="footer-disclaimer">{disclaimer}</p>
        </div>
      </footer>
      <Button variant="help" size="icon" asChild className="whatsapp-float">
        <a
          href="https://wa.me/919825634567"
          target="_blank"
          rel="noreferrer"
          aria-label="Contact Khwaish on WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
      <a className="mobile-call" href="tel:+919825634567">
        <Phone />
        Call for Support · Available 24/7
      </a>
    </>
  );
}
