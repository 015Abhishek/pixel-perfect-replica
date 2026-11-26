import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, useEffect, type FormEvent } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Clock3,
  Languages,
  Users,
  CalendarDays,
  MapPin,
  Brain,
  ClipboardCheck,
  MessageCircle,
  Heart,
  Activity,
  CigaretteOff,
  WineOff,
  Leaf,
  Sparkles,
  Plus,
  Phone,
  Mail,
  Instagram,
  Youtube,
  ImageIcon,
  CircleDot,
  LoaderCircle,
  Utensils,
  Trees,
  Flower2,
  Star,
  Quote,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Accessibility,
  Car,
  Baby,
  Building2,
  Stethoscope,
  Award,
  Compass,
  HeartPulse,
  ShieldAlert,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import photo from "@/assets/counselling.jpg.asset.json";
import {
  business,
  services,
  treatments,
  treatmentPhilosophy,
  detailedTreatmentPrograms,
  treatmentPhases,
  treatmentModalities,
  treatmentFaqs,
  facilityItems,
  centerOverview,
  qualityBenchmarks,
  facilityFeatures,
  doctorProfile,
  reviews,
  journey,
  faqs,
  enquirySchema,
  supportOptions,
} from "@/lib/khwaish";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { icons } from "@/lib/khwaish-icons";
export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="page-intro">
      <div className="site-container">
        <div className="eyebrow">{label}</div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
export function Hero() {
  return (
    <section className="hero">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <h1>
            Every New Beginning
            <br className="hidden lg:block" /> Starts With a Step
            <br className="hidden lg:block" /> Towards <span>Recovery.</span>
          </h1>
          <p className="hero-description">
            At Khwaish Foundation, we believe recovery is possible with the right guidance,
            compassionate care and a supportive environment. Our personalized rehabilitation and
            de-addiction programs help individuals move towards a healthier, addiction-free life.
          </p>
          <div className="hero-actions">
            <Button variant="help" asChild>
              <Link to="/contact">
                <Phone />
                Get Help Now
                <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="calm" asChild>
              <Link to="/treatments">
                Explore Our Programs
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="/hero-recovery.jpg"
            alt="Compassionate counseling and recovery session at Khwaish Foundation Ahmedabad"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
export function TrustStrip() {
  const items = [
    [CalendarDays, "Since 2022", "A commitment to care"],
    [Clock3, "24/7 Availability", "Here when you need us"],
    [HeartHandshake, "Personalized Support", "Your journey, your needs"],
    [Languages, "Multilingual Care", "English · Hindi · Gujarati"],
    [Users, "Male-Only Centre", "Focused rehabilitation"],
  ] as const;
  return (
    <div className="trust-strip">
      <div className="site-container trust-grid">
        {items.map(([Icon, title, sub]) => (
          <div className="trust-item" key={title}>
            <Icon />
            <div>
              <strong>{title}</strong>
              <small>{sub}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section section-white">
      <div className="site-container split-section">
        <div className="about-visual">
          <img
            src="/about-recovery.jpg"
            alt="Khwaish Foundation Nasha Mukti Kendra center building and serene recovery environment in Gujarat"
            loading="lazy"
          />
          <div className="established-tag">
            <strong>2022</strong>
            <span>Our commitment to a new beginning</span>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="A little about us"
            title="More Than Treatment. A New Direction Towards Life."
          />
          <p className="body-copy">
            Khwaish Foundation – Nasha Mukti Kendra is a rehabilitation and de-addiction centre in
            Ahmedabad, Gujarat. Since 2022, we have focused on personalized recovery programs that
            address both mental and physical well-being.
          </p>
          <p className="body-copy">
            Every individual’s recovery journey is different. Our approach brings together
            compassionate guidance, personal attention and a supportive environment that encourages
            positive change.
          </p>
          <div className="check-list">
            <span>
              <CircleDot />
              Based in Ahmedabad
            </span>
            <span>
              <CircleDot />
              Personalized guidance
            </span>
            <span>
              <CircleDot />
              Male patients only
            </span>
            <span>
              <CircleDot />
              Three-language support
            </span>
          </div>
          {full ? (
            <>
              <p className="body-copy">
                Our goal is to help individuals take meaningful steps towards a healthier, more
                balanced and addiction-free lifestyle. The foundation is owned by Ronak Patel.
              </p>
              <Button variant="help" asChild>
                <Link to="/contact">
                  Speak With Our Team
                  <ArrowUpRight />
                </Link>
              </Button>
            </>
          ) : (
            <Button variant="calm" asChild>
              <Link to="/about">
                Learn More About Us
                <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export function DoctorSection() {
  return (
    <section className="section section-white doctor-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Medical Leadership & Expertise"
          title="Clinical Direction Grounded in Empathy & Science."
          text="At Khwaish Foundation, recovery is guided by experienced psychiatric and medical professionals who provide dedicated personal attention at every step."
        />

        <div className="doctor-card">
          <div className="doctor-image-wrapper">
            <img
              src={doctorProfile.image}
              alt={`${doctorProfile.name} - ${doctorProfile.designation}`}
              className="doctor-image"
              loading="lazy"
            />
            <div className="doctor-experience-tag">
              <Award size={16} />
              <span>{doctorProfile.experience}</span>
            </div>
          </div>

          <div className="doctor-info-content">
            <div className="doctor-meta-top">
              <span className="doctor-specialty-badge">Chief Medical Consultant</span>
              <h3 className="doctor-name">{doctorProfile.name}</h3>
              <p className="doctor-credentials">{doctorProfile.qualification}</p>
            </div>

            <p className="doctor-bio">{doctorProfile.bio}</p>

            <div className="doctor-specialties-block">
              <h4>Key Areas of Clinical Focus</h4>
              <div className="doctor-specialties-grid">
                {doctorProfile.specialties.map((s) => (
                  <div key={s} className="doctor-specialty-item">
                    <CircleDot size={16} className="highlight-chip-icon" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="doctor-cta-row">
              <div className="doctor-schedule-note">
                <Clock3 size={16} />
                <span>{doctorProfile.schedule}</span>
              </div>
              <Button asChild variant="default">
                <Link to="/contact">
                  Speak with Our Medical Team
                  <ArrowUpRight size={16} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ showHeader = true }: { showHeader?: boolean } = {}) {
  return (
    <section className="section">
      <div className="site-container">
        {showHeader && (
          <div className="section-topline">
            <SectionHeading
              title="Comprehensive Care for a Healthier Tomorrow."
              text="Thoughtful assessment, counselling and healthcare support at every stage of the recovery journey."
            />
            <Link className="text-link" to="/services">
              Explore all services
              <ArrowUpRight />
            </Link>
          </div>
        )}
        <div className="service-grid">
          {services.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons] || ShieldCheck;
            return (
              <article className="service-card" key={s.title}>
                <Link
                  to="/services/$serviceSlug"
                  params={{ serviceSlug: s.slug }}
                  className="service-card-media"
                  aria-label={`Explore ${s.title}`}
                >
                  <img src={s.image} alt={s.title} loading="lazy" />
                  <div className="service-card-overlay" />
                </Link>
                <div className="card-icon">
                  <Icon />
                </div>
                <div className="service-card-content">
                  <h3>
                    <Link
                      to="/services/$serviceSlug"
                      params={{ serviceSlug: s.slug }}
                      className="service-title-link"
                    >
                      {s.title}
                    </Link>
                  </h3>
                  <p>{s.text}</p>
                  <Link
                    className="text-link service-card-link"
                    to="/services/$serviceSlug"
                    params={{ serviceSlug: s.slug }}
                  >
                    View Details & Process
                    <ArrowUpRight />
                  </Link>
                </div>
              </article>
            );
          })}
          <div className="service-invitation">
            <h3>
              The first step is
              <br />a conversation.
            </h3>
            <p>
              Not sure where to begin? Our team is here to listen and help you find your next step.
            </p>
            <Button variant="help" asChild>
              <Link to="/contact">
                Let’s Talk
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function TreatmentPhilosophySection() {
  const iconMap: Record<string, typeof Brain> = {
    Brain,
    HeartPulse,
    Sparkles,
    Users,
  };

  return (
    <section className="section section-white treatment-philosophy-section">
      <div className="site-container">
        <div className="treatment-philosophy-card">
          <span className="overview-pill-badge">{treatmentPhilosophy.eyebrow}</span>
          <h2 className="treatment-philosophy-title">{treatmentPhilosophy.title}</h2>
          <p className="treatment-philosophy-lead">{treatmentPhilosophy.description}</p>
          <div className="treatment-pillars-grid">
            {treatmentPhilosophy.pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon] || ShieldCheck;
              return (
                <div key={pillar.title} className="treatment-pillar-item">
                  <div className="treatment-pillar-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TreatmentProgramsGridSection() {
  return (
    <section className="section treatment-programs-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Specialized Inpatient Programs"
          title="Targeted Treatment for Every Dependency Challenge."
          text="Every addiction has unique physical, biochemical, and behavioral profiles. Our inpatient programs are designed to provide targeted, medical and psychological intervention."
        />

        <div className="treatment-programs-grid">
          {detailedTreatmentPrograms.map((prog) => (
            <article key={prog.slug} className="treatment-program-card">
              <div className="treatment-program-header">
                <span className="treatment-program-badge">{prog.badge}</span>
                <span className="treatment-duration-chip">
                  <Clock3 size={13} />
                  {prog.duration}
                </span>
              </div>

              <h3>{prog.title}</h3>
              <p className="treatment-program-desc">{prog.description}</p>

              <div className="treatment-protocol-box">
                <strong>Core Clinical Protocols</strong>
                <ul className="treatment-protocol-list">
                  {prog.protocols.map((protocol) => (
                    <li key={protocol}>
                      <CircleDot size={14} className="treatment-check-icon" />
                      <span>{protocol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="treatment-card-footer">
                <Button variant="help" className="w-full" asChild>
                  <Link to="/contact">
                    Enquire About This Program
                    <ArrowUpRight size={16} />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TreatmentProcessSection() {
  return (
    <section className="section section-white treatment-process-section">
      <div className="site-container">
        <SectionHeading
          center
          eyebrow="The 4-Stage Recovery Journey"
          title="How Rehabilitation Progresses from Day One."
          text="A clear, structured, and clinically phased roadmap guiding residents safely from initial detoxification to long-term sobriety."
        />

        <div className="treatment-phases-grid">
          {treatmentPhases.map((phase) => (
            <div key={phase.step} className="treatment-phase-card">
              <div className="treatment-phase-top">
                <span className="treatment-phase-step">{phase.step}</span>
                <span className="treatment-phase-timeframe">{phase.timeframe}</span>
              </div>
              <h3>{phase.phase}</h3>
              <p>{phase.summary}</p>
              <ul className="treatment-phase-features">
                {phase.features.map((feat) => (
                  <li key={feat}>
                    <CircleDot size={14} className="highlight-chip-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TherapyModalitiesSection() {
  const iconMap: Record<string, typeof Brain> = {
    Brain,
    Compass,
    Users,
    Flower2,
    HeartHandshake,
    HeartPulse,
  };

  return (
    <section className="section therapy-modalities-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Evidence-Based Therapies"
          title="Clinical Interventions That Rewire Habits."
          text="Our multidisciplinary framework integrates proven psychotherapeutic modalities with physical rejuvenation to restore mental balance."
        />

        <div className="therapy-modalities-grid">
          {treatmentModalities.map((mod) => {
            const Icon = iconMap[mod.icon] || Sparkles;
            return (
              <div key={mod.title} className="therapy-modality-card">
                <div className="therapy-modality-icon">
                  <Icon size={22} />
                </div>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MaleOnlyAdvantageSection() {
  const advantages = [
    {
      title: "Zero Social & Romantic Distractions",
      desc: "Allows residents to direct 100% of their mental energy and focus onto personal healing and self-discovery.",
    },
    {
      title: "Emotional Vulnerability Without Judgment",
      desc: "Men often suppress pain. In an all-male peer group, residents open up about grief, guilt, trauma, and fear without hesitation.",
    },
    {
      title: "Lifelong Brotherhood & Peer Accountability",
      desc: "Deep bonds formed through shared routine, meditation, dining, and recovery build a peer support network that lasts for years.",
    },
    {
      title: "Customized Behavioral Curriculum",
      desc: "Group sessions address specific societal pressures, family breadwinner stress, anger management, and male health triggers.",
    },
  ];

  return (
    <section className="section section-white male-advantage-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Specialized Environment"
          title="Why a Dedicated Male-Only Rehabilitation Center?"
          text="Clinical studies demonstrate that single-gender residential recovery environments foster significantly higher rates of emotional transparency, deeper peer trust, and superior long-term abstinence outcomes."
        />

        <div className="male-advantage-grid">
          {advantages.map((adv) => (
            <div key={adv.title} className="male-advantage-item">
              <div className="male-advantage-check">
                <CircleDot size={18} />
              </div>
              <div>
                <h4>{adv.title}</h4>
                <p>{adv.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TreatmentFAQSection() {
  return (
    <section className="section treatment-faq-section">
      <div className="site-container faq-layout">
        <div>
          <SectionHeading
            eyebrow="Common Treatment Questions"
            title="Clear Answers for Families & Patients."
            text="Making the decision to begin rehabilitation can feel overwhelming. Here are answers to the questions families ask most often."
          />
          <Link className="text-link" to="/contact">
            Speak directly with our clinical intake team
            <ArrowUpRight />
          </Link>
        </div>
        <div>
          {treatmentFaqs.map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TreatmentsSection() {
  return (
    <section className="section section-white">
      <div className="site-container">
        <SectionHeading
          center
          eyebrow="Specialized treatment programs"
          title="Personalized Support for Different Addiction Challenges."
          text="A compassionate approach that recognizes the person behind every recovery journey. For male patients only."
        />
        <div className="treatment-grid">
          {treatments.map((t) => {
            const Icon = icons[t.icon as keyof typeof icons] || ShieldCheck;
            return (
              <article className="treatment-card" key={t.title}>
                <div className="treatment-illustration">
                  <img src={t.image} alt={t.title} className="treatment-bg-img" loading="lazy" />
                  <div className="treatment-illustration-overlay" />
                </div>
                <div className="treatment-icon-badge">
                  <Icon />
                </div>
                <div className="treatment-body">
                  <small>{t.tag}</small>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <Link to="/contact" className="text-link">
                    Enquire About Treatment
                    <ArrowUpRight />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function WhySection() {
  const items = [
    [
      HeartHandshake,
      "Compassionate Support",
      "A caring, non-judgemental approach throughout your recovery journey.",
    ],
    [Users, "Personal Attention", "Counselling and guidance shaped around individual needs."],
    [
      Trees,
      "Peaceful Environment",
      "An emphasis on a calm, supportive environment for well-being.",
    ],
    [
      ShieldCheck,
      "Hygiene & Cleanliness",
      "Clean facilities and hygienic food are important to patient comfort.",
    ],
    [
      Flower2,
      "A Balanced Approach",
      "Counselling, group sessions and yoga, subject to program availability.",
    ],
    [
      Clock3,
      "Here, Around the Clock",
      "Open 24 hours, 7 days, with English, Hindi and Gujarati communication.",
    ],
  ] as const;
  return (
    <section className="section section-green">
      <div className="site-container">
        <SectionHeading
          center
          eyebrow="Why Khwaish Foundation"
          title="Care That Understands. Support That Matters."
          text="Because taking a step towards recovery deserves understanding, dignity and the right support."
        />
        <div className="why-grid">
          {items.map(([Icon, title, text]) => (
            <div className="why-item" key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function JourneySection() {
  return (
    <section className="section">
      <div className="site-container">
        <SectionHeading
          center
          eyebrow="The recovery journey"
          title="Your Recovery Journey, One Step at a Time."
          text="A thoughtful process, built around you. We’re here to help you move forward with care and confidence."
        />
        <div className="timeline">
          {journey.map(([title, text], i) => (
            <div className="timeline-step" key={title}>
              <div className="step-number">0{i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FacilitiesOverviewSection() {
  return (
    <section className="section section-white facilities-overview-section">
      <div className="site-container">
        <div className="facilities-overview-card">
          <div className="facilities-overview-badge-row">
            <span className="overview-pill-badge">{centerOverview.region}</span>
            <span className="overview-pill-badge">High Standard of Care</span>
            <span className="overview-pill-badge">Peaceful &amp; Natural Setting</span>
          </div>
          <h2 className="facilities-overview-title">{centerOverview.name}</h2>
          <p className="facilities-overview-lead">{centerOverview.description}</p>
          <div className="facilities-highlights-row">
            {centerOverview.highlights.map((h) => (
              <div key={h} className="facility-overview-highlight-chip">
                <CircleDot size={16} className="highlight-chip-icon" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FacilityAmenitiesSection() {
  const iconMap: Record<string, typeof Accessibility> = {
    Accessibility,
    Car,
    Baby,
    Building2,
  };

  return (
    <section className="section amenities-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Accessibility & Practical Facilities"
          title="Comfort, Inclusivity & Free Onsite Access."
          text="Designed so that families and residents experience easy, dignified, and barrier-free access from the moment they arrive."
        />
        <div className="amenities-grid">
          {facilityFeatures.map((feat) => {
            const Icon = iconMap[feat.icon] || Accessibility;
            return (
              <div className="amenity-card" key={feat.category}>
                <div className="amenity-header">
                  <div className="amenity-icon-wrap">
                    <Icon size={22} />
                  </div>
                  <div className="amenity-header-meta">
                    <span className="amenity-badge">{feat.badge}</span>
                    <h3>{feat.category}</h3>
                  </div>
                </div>
                <ul className="amenity-list">
                  {feat.items.map((item) => (
                    <li key={item}>
                      <CircleDot size={16} className="amenity-check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CareStandardsSection() {
  const iconMap: Record<string, typeof HeartHandshake> = {
    HeartHandshake,
    Stethoscope,
    ShieldCheck,
    Award,
  };

  return (
    <section className="section section-white care-standards-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Feedback & Quality Standards"
          title="What Patients & Families Experience."
          text="A center recognized for genuine empathy, dedicated counselors, clean surroundings, and transformative therapeutic programs."
        />
        <div className="care-standards-grid">
          {qualityBenchmarks.map((b) => {
            const Icon = iconMap[b.icon] || HeartHandshake;
            return (
              <div className="care-standard-card" key={b.key}>
                <div className="care-standard-top">
                  <div className="care-standard-icon">
                    <Icon size={20} />
                  </div>
                  <span className="care-standard-badge">{b.badge}</span>
                </div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FacilitiesSection() {
  return (
    <section className="section section-white">
      <div className="site-container">
        <SectionHeading
          eyebrow="Facilities & environment"
          title="A Supportive Environment for Positive Change."
          text="A clean, structured residential atmosphere located in Ahmedabad, Gujarat, designed for recovery, reflection, and physical well-being."
        />
        <div className="facility-grid">
          {facilityItems.map((f) => (
            <article className="facility-card" key={f.title}>
              <div className="facility-media">
                <img src={f.image} alt={f.title} loading="lazy" />
              </div>
              <div className="facility-body">
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7">
          <Link className="text-link" to="/contact">
            Want to know more about our facilities? Contact our team
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function WellnessSection() {
  const items = [
    [MessageCircle, "Individual counselling"],
    [Users, "Group counselling sessions"],
    [Flower2, "Yoga & wellness activities"],
    [Brain, "Mental well-being"],
    [Activity, "Physical health awareness"],
    [Leaf, "Positive lifestyle habits"],
  ] as const;
  return (
    <section className="section">
      <div className="site-container split-section">
        <div>
          <SectionHeading
            eyebrow="Our approach to wellness"
            title="Caring for the Person. Not Just the Challenge."
            text="Recovery is about more than a single change. We recognize the value of mental well-being, physical health awareness and healthier daily habits."
          />
          <p className="body-copy">
            These are supportive approaches, subject to current program availability. They are not
            substitutes for qualified medical care.
          </p>
        </div>
        <div className="wellness-list">
          {items.map(([Icon, title]) => (
            <div key={title}>
              <Icon />
              {title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ReviewsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  // Autoplay from right to left in a loop, pausing on hover
  useEffect(() => {
    if (!api || isHovered) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api, isHovered]);

  return (
    <section className="section section-white" id="reviews">
      <div className="site-container">
        <SectionHeading
          center
          eyebrow="Patient & Family Testimonials"
          title="Real Stories of Sobriety, Hope & Transformation."
          text="Read how structured care, clinical counseling, and a supportive male-only environment have helped individuals and families across Gujarat reclaim their lives."
        />

        {/* Reviews Slider with Forward & Backward Buttons on Both Sides */}
        <div
          className="reviews-slider-outer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Backward Button on Left Side */}
          <button
            type="button"
            className="reviews-side-nav-btn prev"
            onClick={() => api?.scrollPrev()}
            aria-label="Previous review (move backward)"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Slider Carousel Moving Right to Left in Loop */}
          <Carousel
            opts={{ align: "start", loop: true }}
            setApi={setApi}
            className="reviews-carousel-wrapper"
          >
            <CarouselContent className="-ml-6">
              {reviews.map((r) => (
                <CarouselItem key={r.id} className="pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                  <article className="review-card">
                    <div className="review-card-header">
                      <div className="review-stars-row">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="star-filled" size={15} />
                        ))}
                      </div>
                      <span className="review-date-badge">{r.date}</span>
                    </div>

                    <h3 className="review-title">"{r.title}"</h3>
                    <p className="review-quote">{r.quote}</p>

                    <div className="review-card-footer">
                      <div className="review-user-info">
                        <div className="review-avatar">{getInitials(r.name)}</div>
                        <div>
                          <strong className="review-user-name">{r.name}</strong>
                          <span className="review-user-role">
                            {r.role} · {r.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Forward Button on Right Side */}
          <button
            type="button"
            className="reviews-side-nav-btn next"
            onClick={() => api?.scrollNext()}
            aria-label="Next review (move forward)"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Dots Pagination */}
        {count > 1 && (
          <div className="reviews-dots-nav" aria-hidden="true">
            {Array.from({ length: count }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`reviews-dot ${current === idx + 1 ? "active" : ""}`}
                onClick={() => api?.scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export const StoriesSection = ReviewsSection;
export function FAQSection() {
  return (
    <section className="section">
      <div className="site-container faq-layout">
        <div>
          <SectionHeading
            eyebrow="Your questions, answered"
            title="A Little Clarity Before Your First Step."
            text="It’s natural to have questions. Here are a few answers to help you feel more informed."
          />
          <Link className="text-link" to="/contact">
            Still have a question? Let’s talk
            <ArrowUpRight />
          </Link>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function EnquiryForm() {
  const submit = useServerFn(submitEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [phone, setPhone] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = enquirySchema.safeParse({
      fullName: form.get("fullName"),
      phone: phone,
      email: form.get("email"),
      support: form.get("support"),
      message: form.get("message"),
      consent: form.get("consent") === "on",
      website: form.get("website"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (key !== undefined) next[String(key)] = issue.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const response = await submit({ data: parsed.data });
      if (response.ok) setResult(response.message);
      else setErrors({ form: response.message });
    } catch {
      setErrors({ form: "Your request could not be saved. Please try again or call our team." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <h3>Request a Callback</h3>
      <p>
        A conversation can be the beginning of something better.
        <br />
        Rehabilitation services for male patients only.
      </p>
      {result ? (
        <div className="form-success" role="status">
          <div className="form-success-icon">
            <CheckCircle2 size={28} />
          </div>
          <h4>Thank You! Request Received</h4>
          <p>{result}</p>
          <div className="form-success-actions">
            <Button variant="help" asChild>
              <a href="tel:+919825634567">
                <Phone size={15} />
                Call {business.phone}
              </a>
            </Button>
            <button
              type="button"
              className="form-success-reset"
              onClick={() => {
                setResult("");
                setPhone("");
              }}
            >
              Send Another Request
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="form-grid">
            <label className="form-field">
              Full Name *
              <input
                name="fullName"
                autoComplete="name"
                placeholder="Your full name"
                maxLength={100}
                aria-invalid={!!errors["fullName"]}
              />
              {errors["fullName"] && <span className="form-error">{errors["fullName"]}</span>}
            </label>
            <label className="form-field">
              Contact Number *
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                aria-invalid={!!errors["phone"]}
              />
              {errors["phone"] && <span className="form-error">{errors["phone"]}</span>}
            </label>
            <label className="form-field">
              Email Address *
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name.example+care@domain.com"
                maxLength={254}
                aria-invalid={!!errors["email"]}
              />
              {errors["email"] && <span className="form-error">{errors["email"]}</span>}
            </label>
            <label className="form-field">
              Support You’re Looking For
              <select name="support">
                {supportOptions.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label className="form-field wide">
              Additional Message
              <textarea
                name="message"
                rows={3}
                maxLength={1000}
                placeholder="Tell us briefly how we can help. Please don’t include detailed medical history."
              />
              {errors["message"] && <span className="form-error">{errors["message"]}</span>}
            </label>
          </div>
          <label className="honeypot" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className="consent-label">
            <input name="consent" type="checkbox" />
            <span>
              I consent to Khwaish Foundation using my enquiry details to contact me about support.
            </span>
          </label>
          {errors["consent"] && <p className="form-error">{errors["consent"]}</p>}
          {errors["form"] && (
            <p role="alert" className="form-error mb-3">
              {errors["form"]}
            </p>
          )}
          <Button variant="help" className="w-full h-11" disabled={busy}>
            {busy ? <LoaderCircle className="animate-spin" /> : <Phone />}
            {busy ? "Saving Your Request…" : "Request a Callback"}
            <ArrowUpRight />
          </Button>
          <div className="privacy-note">
            Your details are securely stored for responding to your enquiry. Please don’t share
            sensitive medical information.{" "}
            <Link to="/privacy" className="underline">
              Privacy Policy
            </Link>
            .
          </div>
        </>
      )}
    </form>
  );
}
export function ContactSection() {
  return (
    <section className="section section-white" id="enquiry">
      <div className="site-container contact-grid">
        <div>
          <SectionHeading
            eyebrow="We’re here for you"
            title="Taking the First Step Is Easier Than You Think."
            text="Whether you’re seeking help for yourself or someone you care about, our team is here to guide you through the next steps."
          />
          <div className="contact-detail">
            <Phone />
            <div>
              <strong>Let’s Talk · Available 24/7</strong>
              <a href="tel:+919825634567">{business.phone}</a>
              <br />
              <a href="tel:+919904345678">{business.alternate}</a>
            </div>
          </div>
          <div className="contact-detail">
            <Mail />
            <div>
              <strong>Write to Us</strong>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
          </div>
          <div className="contact-detail">
            <MapPin />
            <div>
              <strong>Visit Us in Ahmedabad</strong>
              <p>{business.address}</p>
            </div>
          </div>
          <div className="contact-detail">
            <Languages />
            <div>
              <strong>A Language You’re Comfortable With</strong>
              <p>English, Hindi & Gujarati</p>
            </div>
          </div>
          <div className="contact-socials">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://wa.me/919825634567"
                target="_blank"
                rel="noreferrer"
                aria-label="Khwaish on WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.instagram.com/khwaish_foundation_ahmedabad"
                target="_blank"
                rel="noreferrer"
                aria-label="Khwaish on Instagram"
              >
                <Instagram />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.youtube.com/@khwaishfoundation"
                target="_blank"
                rel="noreferrer"
                aria-label="Khwaish on YouTube"
              >
                <Youtube />
              </a>
            </Button>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
export function MapPlaceholder() {
  return (
    <div className="site-container pb-14">
      <div className="contact-map-layout">
        {/* Left: Map with more width */}
        <div className="contact-map-wrapper">
          <iframe
            title="Khwaish Foundation Location Map - Naroda Dehgam Road Ahmedabad"
            src="https://maps.google.com/maps?q=Naroda+Dehgam+Road+Ahmedabad+Gujarat+382330&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="contact-map-iframe"
          />
        </div>

        {/* Right: Text Information Card */}
        <div className="contact-map-info-card">
          <div className="contact-map-info-header">
            <span className="contact-map-badge">Facility Location</span>
            <div className="contact-map-heading-wrap">
              <div className="contact-map-pin-circle">
                <MapPin size={20} />
              </div>
              <h3>Naroda Dehgam Road, Ahmedabad</h3>
            </div>
          </div>

          <p className="contact-map-address">
            Ground Floor, Block A/1, Narayan Farm, Near Vadodra Patiya, Near Shari Restaurant, Near
            Devam Glass, Near Amitraj Farm, Ahmedabad Modasa Highway Road, Naroda Dehgam Road,
            Ahmedabad-382330, Gujarat
          </p>

          <div className="contact-map-highlights">
            <div className="contact-map-highlight-item">
              <Clock3 size={15} />
              <span>Open 24 hours a day, 7 days a week</span>
            </div>
            <div className="contact-map-highlight-item">
              <Accessibility size={15} />
              <span>Wheelchair accessible &amp; free parking</span>
            </div>
          </div>

          <p className="contact-map-notice">
            Exact map pin &amp; route guidance available 24/7. Please call our team for directions
            before visiting.
          </p>

          <div className="contact-map-actions">
            <Button asChild variant="default" className="contact-map-call-btn">
              <a href="tel:+919825634567">
                <Phone size={15} />
                Call for Directions
              </a>
            </Button>
            <Button asChild variant="calm">
              <a
                href="https://maps.google.com/?q=Naroda+Dehgam+Road+Ahmedabad+Gujarat+382330"
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={15} />
                Open in Maps
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
export function CallToAction() {
  return (
    <section className="cta-band">
      <div className="site-container cta-inner">
        <div>
          <h2>A New Beginning Can Start Today.</h2>
          <p>Reach out. We’re here to listen, without judgement.</p>
        </div>
        <Button asChild variant="help" className="h-11">
          <Link to="/contact">
            <Phone />
            Get Help Now
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
