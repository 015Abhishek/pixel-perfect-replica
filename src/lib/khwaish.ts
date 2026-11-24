import { z } from "zod";

export const business = {
  name: "Khwaish Foundation – Nasha Mukti Kendra",
  phone: "+91 98256 34567",
  alternate: "+91 99043 45678",
  email: "khwaishfoundation09@gmail.com",
  established: 2022,
  hours: "Open 24 hours, 7 days a week",
  eligibility: "Male patients only",
  languages: ["English", "Hindi", "Gujarati"],
  address:
    "Ground Floor, Block A/1, Narayan Farm, Near Vadodra Patiya, Near Shari Restaurant, Near Devam Glass, Near Amitraj Farm, Ahmedabad Modasa Highway Road, Naroda Dehgam Road, Ahmedabad–382330, Gujarat",
};
export const supportOptions = [
  "De-Addiction Centre",
  "Rehabilitation Centre",
  "Alcohol De-Addiction",
  "Drug De-Addiction",
  "Smoking / Tobacco De-Addiction",
  "General Enquiry",
] as const;
export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, "").replace(/^\+91/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number.")),
  language: z.enum(["English", "Hindi", "Gujarati"]),
  support: z.enum(supportOptions),
  message: z.string().trim().max(1000, "Please keep your message under 1,000 characters."),
  consent: z.boolean().refine((v) => v, "Please consent to being contacted."),
  website: z.string().max(0, "Unable to submit this request."),
});
export const services = [
  {
    title: "De-Addiction Assessment",
    slug: "de-addiction-assessment",
    tagline: "Comprehensive diagnostic intake and clinical evaluation",
    text: "An initial assessment to understand addiction-related concerns and identify appropriate next steps for professional support.",
    icon: "assessment",
    image: "/services/assessment.jpg",
    overview:
      "The De-Addiction Assessment at Khwaish Foundation is a confidential, thorough evaluation designed to understand an individual's unique physical, psychological, and behavioral relationship with substance use. Our experienced clinical counselors examine substance history, withdrawal risks, and co-occurring mental health conditions to develop a tailored, evidence-informed care roadmap.",
    highlights: [
      "Confidential 1-on-1 diagnostic consultation",
      "Evaluation of substance use history and dependence severity",
      "Identification of withdrawal risks and physical health vitals",
      "Tailored, compassionate recovery recommendations",
    ],
    whoIsItFor:
      "Individuals experiencing dependency on alcohol, drugs, or tobacco, as well as family members seeking an objective, professional understanding of their loved one's condition.",
    process: [
      {
        step: "01",
        title: "Initial Consultation",
        detail: "A private, compassionate conversation discussing personal history and specific challenges.",
      },
      {
        step: "02",
        title: "Clinical Evaluation",
        detail: "Assessment of physical health, vitals, substance patterns, and behavioral impacts.",
      },
      {
        step: "03",
        title: "Psychological Screening",
        detail: "Screening for co-occurring anxiety, depression, stress, or emotional triggers.",
      },
      {
        step: "04",
        title: "Personalized Roadmap",
        detail: "A clear, actionable plan recommending appropriate inpatient rehabilitation or counselling steps.",
      },
    ],
    benefits: [
      "Clear understanding of recovery needs without judgment",
      "Safe, male-only residential facility environment",
      "Multilingual counselors fluent in Gujarati, Hindi, and English",
      "Direct pathway into monitored de-addiction programs",
    ],
  },
  {
    title: "General Psychiatry",
    slug: "general-psychiatry",
    tagline: "Mental health evaluation and dual-diagnosis psychiatric support",
    text: "Psychiatric consultation and mental health support, as appropriate to individual needs.",
    icon: "brain",
    image: "/services/psychiatry.jpg",
    overview:
      "Addiction and mental health are frequently interconnected. Our General Psychiatry service addresses underlying emotional and psychiatric conditions such as mood disorders, severe anxiety, depression, and trauma. By treating both the chemical dependence and the mental health foundation simultaneously, individuals achieve higher rates of sustained long-term sobriety.",
    highlights: [
      "Psychiatric evaluation by experienced clinicians",
      "Dual-diagnosis care for concurrent mental health challenges",
      "Safe, structured clinical stabilization protocols",
      "Ongoing psychological monitoring and therapeutic adjustments",
    ],
    whoIsItFor:
      "Patients struggling with co-occurring mental health challenges like depression, severe anxiety, mood instability, sleep disorders, or emotional trauma alongside addiction.",
    process: [
      {
        step: "01",
        title: "Psychiatric Intake",
        detail: "In-depth review of emotional symptoms, thought patterns, and psychiatric history.",
      },
      {
        step: "02",
        title: "Dual Diagnosis Review",
        detail: "Pinpointing how emotional distress triggers or amplifies addictive cravings.",
      },
      {
        step: "03",
        title: "Therapeutic Plan",
        detail: "Coordinating clinical therapy, stress reduction, and structured behavioral guidance.",
      },
      {
        step: "04",
        title: "Continuous Monitoring",
        detail: "Regular check-ins to monitor cognitive progress and emotional balance throughout rehab.",
      },
    ],
    benefits: [
      "Holistic focus on mental and emotional well-being",
      "Reduced risk of relapse caused by untreated depression or anxiety",
      "Supportive clinical oversight throughout recovery",
      "Compassionate care adhering to medical ethics",
    ],
  },
  {
    title: "Drug Abuse Counselling",
    slug: "drug-abuse-counselling",
    tagline: "Empathetic one-on-one substance recovery and relapse prevention",
    text: "Supportive conversations to understand substance-related challenges and work towards healthier choices.",
    icon: "chat",
    image: "/services/drug-abuse-counselling.jpg",
    overview:
      "Drug Abuse Counselling at Khwaish Foundation provides a safe, non-judgmental space where patients can explore the root psychological drivers of chemical dependency. Our counselors work closely with male residents to develop self-awareness, dismantle addictive triggers, manage intense cravings, and rebuild healthy decision-making skills.",
    highlights: [
      "Empathetic one-on-one individual therapy sessions",
      "Specialized protocols for opioids, cannabis, and pharmaceuticals",
      "Identification of environmental and psychological triggers",
      "Structured relapse prevention strategies and coping mechanisms",
    ],
    whoIsItFor:
      "Individuals battling dependence on narcotic drugs, prescription medications, or illegal substances seeking dedicated guidance to reclaim their life.",
    process: [
      {
        step: "01",
        title: "Building Trust",
        detail: "Establishing a confidential, empathetic rapport between the patient and their counselor.",
      },
      {
        step: "02",
        title: "Uncovering Triggers",
        detail: "Identifying internal emotions and external environments that provoke substance use.",
      },
      {
        step: "03",
        title: "Coping Skill Development",
        detail: "Teaching practical psychological techniques to defuse cravings and handle stress.",
      },
      {
        step: "04",
        title: "Relapse Defense Plan",
        detail: "Formulating a resilient personal strategy for enduring sobriety post-rehab.",
      },
    ],
    benefits: [
      "Deep emotional healing from guilt, shame, and isolation",
      "Restoration of self-esteem and personal accountability",
      "Practical psychological tools tested in real recovery",
      "24/7 on-campus counselor availability in Ahmedabad",
    ],
  },
  {
    title: "Behavioral Counselling",
    slug: "behavioral-counselling",
    tagline: "Cognitive habit modification and constructive lifestyle restructuring",
    text: "Understand behavioral patterns, develop healthier habits and make positive lifestyle changes.",
    icon: "heart",
    image: "/services/behavioral-counselling.jpg",
    overview:
      "Addiction is deeply intertwined with habitual routines, peer pressures, and automatic response patterns. Our Behavioral Counselling program utilizes evidence-based behavioral therapies to help residents recognize self-defeating actions and replace them with constructive, empowering habits that foster a dignified, productive life.",
    highlights: [
      "Cognitive Behavioral Therapy (CBT) and habit transformation",
      "Constructive daily routine structuring and accountability",
      "Anger management, emotional regulation, and communication skills",
      "Family relationship rebuilding and social reintegration",
    ],
    whoIsItFor:
      "Individuals experiencing impulsive behaviors, relationship difficulties, anger outbursts, or difficulty sustaining positive routines following substance abuse.",
    process: [
      {
        step: "01",
        title: "Pattern Recognition",
        detail: "Mapping out automatic behavioral reflexes, avoidance patterns, and destructive habits.",
      },
      {
        step: "02",
        title: "Cognitive Reframing",
        detail: "Learning how thoughts directly dictate emotional responses and actions.",
      },
      {
        step: "03",
        title: "Habit Transformation",
        detail: "Replacing idle time and addictive rituals with exercise, mindfulness, and productive tasks.",
      },
      {
        step: "04",
        title: "Behavioral Integration",
        detail: "Practicing respectful communication, discipline, and emotional balance daily.",
      },
    ],
    benefits: [
      "Rewiring unhealthy behavioral cycles for lasting change",
      "Improved family dynamics and communication",
      "Enhanced emotional stability and resilience",
      "Active participation in campus community life",
    ],
  },
  {
    title: "Blood Pressure Check-Up",
    slug: "blood-pressure-checkup",
    tagline: "Routine physiological monitoring and vitals assessment",
    text: "Basic blood pressure monitoring as part of a general health assessment.",
    icon: "activity",
    image: "/services/health-checkup.jpg",
    overview:
      "Prolonged substance abuse exerts tremendous strain on the cardiovascular and nervous systems. At Khwaish Foundation, regular blood pressure and physiological monitoring are integral components of our holistic care model, ensuring that patients maintain vital stability and physical comfort throughout their recovery journey.",
    highlights: [
      "Regular blood pressure and vital signs monitoring",
      "Cardiovascular observation during initial detox and stabilization",
      "Identification of hypertension or physiological stress markers",
      "Coordination with healthcare practitioners for comprehensive care",
    ],
    whoIsItFor:
      "Every admitted resident, particularly those navigating the physiological impacts of withdrawal, detox, or chronic substance dependency.",
    process: [
      {
        step: "01",
        title: "Baseline Recording",
        detail: "Recording admission vital signs including resting BP, pulse, and oxygen saturation.",
      },
      {
        step: "02",
        title: "Daily Observation",
        detail: "Scheduled vital tracking during morning and evening wellness routines.",
      },
      {
        step: "03",
        title: "Dietary Synergy",
        detail: "Aligning nutritional meal plans to maintain optimal blood pressure and hydration.",
      },
      {
        step: "04",
        title: "Health Log Maintenance",
        detail: "Documenting vitals progress for review by attending healthcare personnel.",
      },
    ],
    benefits: [
      "Early detection of physiological stress or withdrawal strain",
      "Enhanced physical safety and peace of mind for families",
      "Supportive foundation for engaging in yoga and daily exercise",
      "Holistic attention to the body alongside the mind",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const facilityItems = [
  {
    title: "Residential Accommodation",
    description: "Comfortable, clean, and organized living quarters designed for restful healing.",
    image: "/facilities/rooms.jpg",
  },
  {
    title: "Medical Consultation Room",
    description: "Private clinical examination space for doctor visits and vital health monitoring.",
    image: "/facilities/consultation.jpg",
  },
  {
    title: "Lush Outdoor Garden",
    description: "Open green courtyard and tranquil walking paths for fresh air and reflection.",
    image: "/facilities/garden.jpg",
  },
  {
    title: "Yoga & Meditation Hall",
    description: "Dedicated serene hall for morning pranayama, mindfulness, and physical wellness.",
    image: "/facilities/yoga.jpg",
  },
  {
    title: "Clean Dining & Nutrition",
    description: "Hygienic community dining hall serving wholesome, freshly prepared vegetarian meals.",
    image: "/facilities/dining.jpg",
  },
  {
    title: "Recreation & Activity Area",
    description: "Indoor games, reading, and group activity space fostering positive peer camaraderie.",
    image: "/facilities/recreation.jpg",
  },
];
export const treatments = [
  {
    title: "Tobacco De-Addiction",
    text: "Personalized support to overcome tobacco dependence and build healthier everyday habits.",
    tag: "A key area of care",
    icon: "tobacco",
    image: "/treatments/tobacco.jpg",
  },
  {
    title: "Alcohol De-Addiction",
    text: "Supportive rehabilitation and counselling for individuals struggling with alcohol dependence.",
    tag: "Support without judgement",
    icon: "alcohol",
    image: "/treatments/alcohol.jpg",
  },
  {
    title: "Addiction Psychiatry",
    text: "Psychiatric assessment and professional mental health support related to addiction concerns.",
    tag: "Individual-focused support",
    icon: "brain",
    image: "/treatments/psychiatry.jpg",
  },
];
export const journey = [
  ["Initial Enquiry", "Contact our team to discuss your concerns and receive initial guidance."],
  ["Assessment", "Understand individual needs through an appropriate assessment."],
  [
    "Personalized Guidance",
    "Discuss suitable treatment and counselling options with the care team.",
  ],
  ["Recovery Support", "Receive ongoing support through the agreed recovery program."],
  ["Moving Forward", "Work towards healthier habits and a more balanced lifestyle."],
];
export const faqs = [
  [
    "What services does Khwaish Foundation provide?",
    "We provide de-addiction assessment, general psychiatry, drug abuse counselling, behavioral counselling and blood pressure check-ups. Contact our team to confirm current availability.",
  ],
  [
    "Which addiction treatments are supported?",
    "Our treatment areas include tobacco de-addiction, alcohol de-addiction and addiction psychiatry. Individual options are discussed following assessment.",
  ],
  [
    "Is the centre open 24/7?",
    "Yes. Khwaish Foundation operates 24 hours a day, seven days a week. Individual services and appointments are subject to availability.",
  ],
  [
    "Can female patients be admitted?",
    "No. Rehabilitation services are exclusively for male patients.",
  ],
  [
    "Which languages are spoken at the centre?",
    "Our team communicates in English, Hindi and Gujarati.",
  ],
  ["Since when has the centre been operating?", "Khwaish Foundation was established in 2022."],
  [
    "How can I enquire about admission?",
    "Call +91 98256 34567 or +91 99043 45678, or submit our callback form. Rehabilitation is for male patients only; our team can confirm admission requirements.",
  ],
  [
    "Can I visit the centre before admission?",
    "Please contact the centre directly to confirm visiting arrangements.",
  ],
  [
    "How can I learn more about treatment programs?",
    "Contact our team by phone or email to discuss available programs and individual requirements.",
  ],
];
export const disclaimer =
  "Information on this website is provided for general informational purposes and is not a substitute for professional medical advice, diagnosis or treatment. Individual treatment decisions should be made in consultation with qualified healthcare professionals.";
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Khwaish Foundation Ahmedabad` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Khwaish Foundation` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
