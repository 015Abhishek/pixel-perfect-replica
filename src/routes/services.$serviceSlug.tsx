import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Clock3,
  MapPin,
  Users,
  Languages,
  HeartHandshake,
  MessageCircle,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CallToAction, FAQSection, icons } from "@/components/khwaish-sections";
import { business, getServiceBySlug, services, pageHead } from "@/lib/khwaish";

export const Route = createFileRoute("/services/$serviceSlug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.serviceSlug);
    if (!service) {
      throw notFound();
    }
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.service) {
      return pageHead("Service Not Found", "The requested service could not be found.");
    }
    return pageHead(
      loaderData.service.title,
      loaderData.service.tagline || loaderData.service.overview.slice(0, 155),
    );
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const Icon = icons[service.icon as keyof typeof icons] || ShieldCheck;
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="service-detail-page">
      {/* Breadcrumb Header */}
      <section className="service-hero-header">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to="/" className="breadcrumb-link">
              Home
            </Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/services" className="breadcrumb-link">
              Services
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{service.title}</span>
          </nav>

          <div className="service-hero-content">
            <div className="service-hero-badge">
              <span className="service-pill-icon">
                <Icon size={16} />
              </span>
              <span>Khwaish Foundation Clinical Service</span>
            </div>

            <h1 className="service-hero-title">{service.title}</h1>
            <p className="service-hero-tagline">{service.tagline}</p>

            <div className="service-meta-badges">
              <span className="meta-badge">
                <ShieldCheck size={14} />
                Male Patients Only (Residential)
              </span>
              <span className="meta-badge">
                <Clock3 size={14} />
                24/7 Professional Availability
              </span>
              <span className="meta-badge">
                <MapPin size={14} />
                Naroda-Dehgam Road, Ahmedabad
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Sticky Sidebar */}
      <section className="section service-detail-section">
        <div className="site-container service-detail-grid">
          {/* Main Content Area */}
          <article className="service-main-content">
            {/* Hero Image */}
            <div className="service-featured-image-wrapper">
              <img
                src={service.image}
                alt={service.title}
                className="service-featured-image"
                loading="eager"
              />
              <div className="service-image-caption">
                Professional clinical environment at Khwaish Foundation Ahmedabad
              </div>
            </div>

            {/* In-Depth Overview */}
            <section className="service-content-block">
              <h2 className="service-block-heading">Clinical Overview</h2>
              <p className="service-overview-text">{service.overview}</p>
            </section>

            {/* Key Highlights */}
            <section className="service-content-block">
              <h2 className="service-block-heading">Program Highlights</h2>
              <div className="service-highlights-grid">
                {service.highlights.map((h, i) => (
                  <div className="service-highlight-item" key={i}>
                    <CheckCircle2 className="highlight-check-icon" size={20} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Step-by-Step Care Process */}
            <section className="service-content-block">
              <div className="block-title-row">
                <h2 className="service-block-heading">The 4-Step Care Process</h2>
                <span className="process-sub">Structured, compassionate support</span>
              </div>
              <div className="service-process-list">
                {service.process.map((step) => (
                  <div className="service-process-step" key={step.step}>
                    <div className="process-step-number">{step.step}</div>
                    <div className="process-step-body">
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Benefits */}
            <section className="service-content-block">
              <h2 className="service-block-heading">Key Recovery Benefits</h2>
              <div className="service-benefits-grid">
                {service.benefits.map((b, i) => (
                  <div className="service-benefit-card" key={i}>
                    <div className="benefit-icon-wrap">
                      <HeartHandshake size={20} />
                    </div>
                    <p>{b}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Who is it for */}
            <section className="service-who-card">
              <div className="who-icon-wrapper">
                <Users size={28} />
              </div>
              <div>
                <h3>Who is this service designed for?</h3>
                <p>{service.whoIsItFor}</p>
                <div className="who-disclaimer">
                  <ShieldCheck size={14} />
                  <span>
                    Admission to our residential rehabilitation program is strictly for male
                    individuals. Family members are actively involved during scheduled counseling
                    and progress sessions.
                  </span>
                </div>
              </div>
            </section>

            {/* Back link */}
            <div className="service-back-row">
              <Button variant="calm" asChild>
                <Link to="/services">
                  <ArrowLeft size={16} />
                  View All Services
                </Link>
              </Button>
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside className="service-sidebar">
            <div className="service-sidebar-sticky">
              {/* Emergency Hotline Card */}
              <div className="sidebar-card helpline-card">
                <span className="card-badge">24/7 Direct Help</span>
                <h3>Need Immediate Guidance?</h3>
                <p>
                  Speak with our compassionate counselors right now. All conversations are strictly
                  confidential.
                </p>

                <div className="sidebar-contact-actions">
                  <a href={`tel:${business.phone.replace(/\s+/g, "")}`} className="sidebar-call-btn">
                    <Phone size={18} />
                    <span>Call {business.phone}</span>
                  </a>

                  <a
                    href="https://wa.me/919825634567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sidebar-whatsapp-btn"
                  >
                    <MessageCircle size={18} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <div className="sidebar-call-subtext">
                  Available 24 hours a day, 7 days a week. Multilingual support in Gujarati, Hindi &
                  English.
                </div>
              </div>

              {/* Fast Facts Card */}
              <div className="sidebar-card quick-facts-card">
                <h4>Facility Details</h4>
                <ul className="quick-facts-list">
                  <li>
                    <Users size={16} />
                    <div>
                      <strong>Patient Eligibility</strong>
                      <span>Male patients only</span>
                    </div>
                  </li>
                  <li>
                    <Clock3 size={16} />
                    <div>
                      <strong>Operating Hours</strong>
                      <span>24 hours / 7 days</span>
                    </div>
                  </li>
                  <li>
                    <Languages size={16} />
                    <div>
                      <strong>Languages Spoken</strong>
                      <span>English · Hindi · Gujarati</span>
                    </div>
                  </li>
                  <li>
                    <MapPin size={16} />
                    <div>
                      <strong>Location</strong>
                      <span>Naroda-Dehgam Rd, Ahmedabad</span>
                    </div>
                  </li>
                </ul>

                <Button variant="help" className="w-full mt-4" asChild>
                  <Link to="/contact">
                    Request a Callback
                    <ArrowUpRight size={16} />
                  </Link>
                </Button>
              </div>

              {/* Other Services Navigation */}
              <div className="sidebar-card other-services-card">
                <h4>Other Clinical Services</h4>
                <div className="other-services-list">
                  {otherServices.map((s) => {
                    const SIcon = icons[s.icon as keyof typeof icons] || ShieldCheck;
                    return (
                      <Link
                        key={s.slug}
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: s.slug }}
                        className="other-service-item"
                      >
                        <div className="other-service-icon">
                          <SIcon size={16} />
                        </div>
                        <div className="other-service-info">
                          <strong>{s.title}</strong>
                          <small>{s.tagline}</small>
                        </div>
                        <ArrowRight size={14} className="other-service-arrow" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs and CTA */}
      <FAQSection />
      <CallToAction />
    </div>
  );
}
