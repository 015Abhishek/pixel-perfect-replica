import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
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
  Check,
  LoaderCircle,
  Utensils,
  Trees,
  Flower2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import photo from "@/assets/counselling.jpg.asset.json";
import {
  business,
  services,
  treatments,
  journey,
  faqs,
  enquirySchema,
  supportOptions,
} from "@/lib/khwaish";
import { submitEnquiry } from "@/lib/enquiry.functions";

export const icons = {
  assessment: ClipboardCheck,
  brain: Brain,
  chat: MessageCircle,
  heart: Heart,
  activity: Activity,
  tobacco: CigaretteOff,
  alcohol: WineOff,
};
export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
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
        <div className="male-notice">
          <ShieldCheck size={13} />
          Rehabilitation services for male patients only.
        </div>
      </div>
    </section>
  );
}
export function Hero() {
  return (
    <section className="hero">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Khwaish Foundation · Est. 2022</div>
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
          <div className="hero-trust">
            <span>
              <ShieldCheck />
              Established in 2022
            </span>
            <span>
              <Clock3 />
              Open 24/7
            </span>
            <span>
              <Languages />
              English, Hindi & Gujarati
            </span>
          </div>
          <div className="male-notice">
            <Users size={13} />
            Rehabilitation services for male patients only.
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={photo.url}
            alt="A supportive conversation in a bright counselling setting"
            fetchPriority="high"
          />
          <div className="photo-pill">
            <span className="size-1.5 rounded-full bg-primary" />A safe space. A fresh start.
          </div>
          <div className="recovery-note">
            <HeartHandshake />
            <div>
              <small>YOU DON’T HAVE TO DO THIS ALONE</small>
              <strong>Your journey towards recovery starts here.</strong>
            </div>
          </div>
          <div className="photo-caption">
            Representative counselling image · Not a photograph of our centre
          </div>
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
            src={photo.url}
            alt="Representative one-to-one counselling conversation"
            loading="lazy"
          />
          <div className="established-tag">
            <strong>2022</strong>
            <span>Our commitment to a new beginning</span>
          </div>
          <div className="photo-caption">
            Representative image · Actual centre photos coming soon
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
              <Check />
              Based in Ahmedabad
            </span>
            <span>
              <Check />
              Personalized guidance
            </span>
            <span>
              <Check />
              Male patients only
            </span>
            <span>
              <Check />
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
export function ServicesSection() {
  return (
    <section className="section">
      <div className="site-container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Our core services"
            title="Comprehensive Care for a Healthier Tomorrow."
            text="Thoughtful assessment, counselling and healthcare support at every stage of the recovery journey."
          />
          <Link className="text-link" to="/services">
            Explore all services
            <ArrowUpRight />
          </Link>
        </div>
        <div className="service-grid">
          {services.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <article className="service-card" key={s.title}>
                <div className="card-icon">
                  <Icon />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Link className="text-link" to="/services">
                  Learn More
                  <ArrowUpRight />
                </Link>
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
        <p className="section-note">
          Services are subject to assessment and current availability. Rehabilitation is for male
          patients only.
        </p>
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
            const Icon = icons[t.icon as keyof typeof icons];
            return (
              <article className="treatment-card" key={t.title}>
                <div className="treatment-illustration">
                  <Icon />
                  <Leaf />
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
        <p className="section-note">
          Treatment decisions are made with qualified healthcare professionals. Recovery experiences
          and outcomes vary.
        </p>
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
        <p className="section-note text-center">
          Every recovery journey is unique. Steps and timing are adapted to individual needs.
        </p>
      </div>
    </section>
  );
}
export function FacilitiesSection() {
  const categories = [
    "Rehabilitation Environment",
    "Counselling Spaces",
    "Common Areas",
    "Yoga & Wellness",
    "Food & Dining",
    "Daily Activities",
  ];
  return (
    <section className="section section-white">
      <div className="site-container">
        <SectionHeading
          eyebrow="Facilities & environment"
          title="A Supportive Environment for Positive Change."
          text="A closer look at our centre will be shared here once genuine, approved photographs are available."
        />
        <div className="facility-grid">
          {categories.map((c) => (
            <div className="facility-placeholder" key={c}>
              <ImageIcon />
              <strong>{c}</strong>
              <small>Centre photograph coming soon</small>
            </div>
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
export function StoriesSection() {
  return (
    <section className="section section-white">
      <div className="site-container">
        <SectionHeading center eyebrow="Stories of hope" title="Experiences That Inspire Hope." />
        <div className="story-empty">
          <HeartHandshake />
          <p>
            <strong>Every story deserves dignity and privacy.</strong>
          </p>
          <p>
            Genuine experiences will be shared here only with permission. We do not publish patient
            identities or personal health information.
          </p>
        </div>
      </div>
    </section>
  );
}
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
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = enquirySchema.safeParse({
      fullName: form.get("fullName"),
      phone: form.get("phone"),
      language: form.get("language"),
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
          <ShieldCheck className="mb-3" />
          {result}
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
                autoComplete="tel"
                placeholder="10-digit mobile number"
                maxLength={18}
                aria-invalid={!!errors["phone"]}
              />
              {errors["phone"] && <span className="form-error">{errors["phone"]}</span>}
            </label>
            <label className="form-field">
              Preferred Language
              <select name="language">
                {business.languages.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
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
            <Button variant="calm" asChild>
              <a href="https://wa.me/919825634567" target="_blank" rel="noreferrer">
                <MessageCircle />
                WhatsApp
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.instagram.com/khwaish_foundation_ahmedabad"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.youtube.com/@khwaishfoundation"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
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
      <div className="map-placeholder">
        <MapPin />
        <h3 className="text-sm mt-3">Naroda Dehgam Road, Ahmedabad</h3>
        <p>
          Exact map pin awaiting verification. Please call our team for directions before visiting.
        </p>
        <Button asChild variant="calm">
          <a href="tel:+919825634567">
            <Phone />
            Call for Directions
          </a>
        </Button>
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
