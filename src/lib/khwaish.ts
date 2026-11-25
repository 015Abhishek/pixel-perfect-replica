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
    .regex(/^\d{10}$/, "Please enter a valid 10-digit contact number."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address is too long.")
    .regex(
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/,
      "Please enter a valid email address.",
    ),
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

export const centerOverview = {
  name: "Khwaish Foundation - Nasha Mukti Kendra",
  region: "Gujarat, India",
  description:
    "Khwaish Foundation - Nasha Mukti Kendra is a renowned rehabilitation and de-addiction center located in Gujarat, India. Known for its high standard of care, the center offers a peaceful and natural environment that supports recovery. Patients benefit from comprehensive programs focusing on both mental and physical health, alongside personalized attention from an experienced team dedicated to transforming lives free from addiction.",
  highlights: [
    "Renowned de-addiction center in Gujarat, India",
    "High standard of clinical and supportive care",
    "Peaceful and natural environment for recovery",
    "Comprehensive physical and mental well-being programs",
    "Personalized attention from experienced counselors",
  ],
};

export const qualityBenchmarks = [
  {
    key: "service-attitude",
    title: "Service Attitude",
    badge: "Compassionate Care",
    text: "Users consistently praise the caring and supportive attitude of the staff at Khwaish Foundation, highlighting their compassion during the recovery journey.",
    icon: "HeartHandshake",
  },
  {
    key: "doctor-expertise",
    title: "Doctor & Counselor Expertise",
    badge: "Experienced Guidance",
    text: "The feedback indicates that counselors are experienced and provide personal attention, contributing positively to patients' progress towards sobriety.",
    icon: "Stethoscope",
  },
  {
    key: "hygiene-safety",
    title: "Hygiene and Safety",
    badge: "Clean & Wholesome",
    text: "Reviews mention clean facilities and hygienic food as essential factors that enhance patient comfort during treatment.",
    icon: "ShieldCheck",
  },
  {
    key: "service-quality",
    title: "Service Quality",
    badge: "Effective Therapies",
    text: "The overall service quality receives high marks due to effective therapies including group sessions, yoga, counseling, which many users found transformative on their path to recovery.",
    icon: "Award",
  },
];

export const facilityFeatures = [
  {
    category: "Accessibility",
    badge: "Full Wheelchair Access",
    icon: "Accessibility",
    items: [
      "Wheelchair-accessible entrance",
      "Wheelchair-accessible seating",
      "Wheelchair-accessible car park",
      "Wheelchair accessible restroom",
      "Wheelchair accessible parking lot",
    ],
  },
  {
    category: "Parking",
    badge: "Free Onsite",
    icon: "Car",
    items: [
      "Free parking lot",
      "Dedicated visitor parking bays",
      "Direct barrier-free ramp connection",
    ],
  },
  {
    category: "Children & Family Support",
    badge: "Family-Friendly",
    icon: "Baby",
    items: [
      "Nursing room",
      "Private family counseling lounge",
      "Respectful and confidential visiting spaces",
    ],
  },
  {
    category: "Service Options",
    badge: "Onsite Care",
    icon: "Building2",
    items: [
      "Onsite services",
      "24/7 residential rehabilitation care",
      "In-person medical consultations & vitals monitoring",
    ],
  },
];

export const doctorProfile = {
  name: "Dr. Rajesh K. Patel",
  designation: "Chief Medical Consultant & Addiction Psychiatrist",
  qualification: "MBBS, MD (Psychiatry), Specialist in Addiction Medicine",
  experience: "18+ Years Clinical Experience",
  image: "/doctor.jpg",
  bio: "Dr. Patel leads the psychiatric and medical care framework at Khwaish Foundation, overseeing individualized detoxification regimens, withdrawal symptom management, and psychiatric evaluations. With a patient-first approach grounded in empathy and evidence-based medicine, Dr. Patel and our clinical team provide continuous medical supervision to ensure every resident's journey to sobriety is safe, structured, and compassionate.",
  specialties: [
    "Addiction Psychiatry & De-Addiction Medicine",
    "Supervised Clinical Detoxification & Vitals Monitoring",
    "Dual-Diagnosis Care (Depression, Anxiety & Substance Use)",
    "Individual Cognitive & Psychotherapeutic Consultations",
  ],
  schedule: "Daily Residential Clinical Rounds & Dedicated Family Guidance",
};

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

export const treatmentPhilosophy = {
  eyebrow: "Our Treatment Philosophy",
  title: "Holistic, Science-Backed & Dignity-Centered Rehabilitation",
  description:
    "Addiction is a multifaceted chronic health condition that impacts neurological chemistry, emotional health, and family relationships. At Khwaish Foundation, we reject punitive approaches in favor of a clinical, compassionate methodology that addresses the whole individual—body, mind, and daily routine.",
  pillars: [
    {
      title: "Biopsychosocial Care",
      text: "Addressing physical dependency, psychological triggers, and social dynamics in an integrated curriculum.",
      icon: "Brain",
    },
    {
      title: "Medically Guided Detox",
      text: "24/7 healthcare monitoring ensuring safe withdrawal symptom management with patient dignity and comfort.",
      icon: "HeartPulse",
    },
    {
      title: "Cognitive Habit Rewiring",
      text: "Evidence-based psychotherapy that replaces destructive cravings with constructive coping strategies.",
      icon: "Sparkles",
    },
    {
      title: "Male-Only Brotherhood",
      text: "A supportive, distraction-free residential environment fostering mutual honesty, accountability, and camaraderie.",
      icon: "Users",
    },
  ],
};

export const detailedTreatmentPrograms = [
  {
    slug: "alcohol-rehabilitation",
    title: "Alcohol Dependence & De-Addiction",
    badge: "Medical Detox & Rehabilitation",
    description:
      "Comprehensive residential care for individuals battling chronic alcohol misuse. Combines medically monitored detoxification to safely manage tremors, insomnia, and withdrawal strain with intensive behavioral counseling.",
    protocols: [
      "24/7 vitals tracking during critical withdrawal stabilization",
      "Medication-assisted management for craving suppression",
      "One-on-one relapse prevention and cognitive therapy",
      "Liver restoration, wholesome diet, and physical recovery",
    ],
    duration: "30 to 90 Days Residential",
  },
  {
    slug: "drug-substance-rehabilitation",
    title: "Drug & Poly-Substance De-Addiction",
    badge: "Specialized Substance Care",
    description:
      "Structured rehabilitation for dependence on opioids, brown sugar, cannabis, pharmaceuticals, cough syrups, and synthetic stimulants in a safe, trigger-free campus.",
    protocols: [
      "Clinical detoxification protocols customized by substance type",
      "Psychiatric evaluation for co-occurring mental and emotional distress",
      "Cognitive Behavioral Therapy (CBT) and trigger identification",
      "Daily guided peer group discussions and mutual accountability",
    ],
    duration: "60 to 90 Days Residential",
  },
  {
    slug: "dual-diagnosis-psychiatry",
    title: "Addiction Psychiatry & Dual Diagnosis",
    badge: "Psychiatric Oversight",
    description:
      "Specialized clinical care directed by our psychiatric team for patients experiencing co-occurring depression, anxiety, trauma, mood shifts, or psychosis alongside substance dependence.",
    protocols: [
      "Comprehensive diagnostic psychiatric assessment on admission",
      "Carefully calibrated and supervised medical pharmacotherapy",
      "Trauma-informed psychotherapeutic interventions",
      "Structured cognitive restructuring and mood stabilization",
    ],
    duration: "Integrated Throughout Stay",
  },
  {
    slug: "tobacco-nicotine-cessation",
    title: "Tobacco & Nicotine De-Addiction",
    badge: "Lifestyle Transformation",
    description:
      "Targeted program for chronic bidi, cigarette, gutkha, and chewable tobacco dependence. Focuses on breaking oral fixation, coping with stress triggers, and biochemical cravings.",
    protocols: [
      "Identification of situational, stress, and behavioral cues",
      "Pranayama & deep breathing lung rehabilitation routines",
      "Behavioral replacement therapy for oral habits",
      "Long-term cardiovascular recovery and stamina rebuilding",
    ],
    duration: "Integrated Residential & Outpatient",
  },
  {
    slug: "relapse-prevention-therapy",
    title: "Relapse Prevention & Life Skills",
    badge: "Sustained Sobriety",
    description:
      "Essential transition curriculum preparing residents to navigate high-risk social environments, family tension, and sudden cravings without returning to substance use.",
    protocols: [
      "Formulation of a personal, step-by-step Emergency Relapse Plan",
      "High-risk scenario role-playing and emotional regulation",
      "Constructive communication and boundary reconstruction",
      "Scheduled post-discharge follow-ups and alumni check-ins",
    ],
    duration: "Pre-Discharge & Ongoing Follow-up",
  },
  {
    slug: "family-healing-counseling",
    title: "Family Counseling & Reconnection",
    badge: "Restoring Relationships",
    description:
      "Addiction strains family bonds. Our counselors lead private, guided sessions for parents, spouses, and siblings to rebuild trust and create a supportive home foundation.",
    protocols: [
      "Weekly scheduled family progress briefings with counselors",
      "Guided reconciliation and communication workshops",
      "Education on codependency, enabling behaviors, and boundaries",
      "Structured post-rehab home transition roadmap",
    ],
    duration: "Scheduled Throughout Stay",
  },
];

export const treatmentPhases = [
  {
    step: "01",
    phase: "Clinical Intake & Medically Supervised Detox",
    timeframe: "Days 1 – 7",
    summary:
      "Complete medical, physical, and psychiatric screening upon arrival. 24/7 nursing and doctor supervision ensures withdrawal symptoms are stabilized safely and with dignity.",
    features: ["Physical vitals & toxicology checkup", "Safe withdrawal symptom protocol", "Nutritious recovery diet & rest"],
  },
  {
    step: "02",
    phase: "Psychological Stabilization & Therapy",
    timeframe: "Days 8 – 30",
    summary:
      "Once physical stability is attained, intensive counseling begins. Residents engage in one-on-one psychotherapy, group dynamics, and emotional trigger mapping.",
    features: ["Cognitive Behavioral Therapy (CBT)", "Daily guided reflection & peer group", "Identification of underlying trauma & stress"],
  },
  {
    step: "03",
    phase: "Habit Reconditioning, Yoga & Routine",
    timeframe: "Days 31 – 60",
    summary:
      "Rebuilding daily life discipline. Morning yoga, meditation, physical recreation, wholesome nutrition, and communal responsibilities restore self-worth.",
    features: ["Morning pranayama & meditation", "Wholesome hygienic meals & exercise", "Personal accountability & brotherhood"],
  },
  {
    step: "04",
    phase: "Relapse Prevention & Family Reintegration",
    timeframe: "Days 61 – 90",
    summary:
      "Equipping the resident for successful reintegration into family and career life. Creating a robust relapse prevention plan and conducting family reconciliation sessions.",
    features: ["Personalized Relapse Prevention Plan", "Structured family counseling sessions", "Ongoing outpatient support roadmap"],
  },
];

export const treatmentModalities = [
  {
    title: "Cognitive Behavioral Therapy (CBT)",
    description:
      "Helps residents identify self-defeating thoughts, unhelpful coping habits, and emotional triggers, replacing them with resilient mental patterns.",
    icon: "Brain",
  },
  {
    title: "Motivational Enhancement (MET)",
    description:
      "Strengthens internal drive and willingness to embrace positive lifestyle transformation, moving from ambivalence into proactive recovery.",
    icon: "Compass",
  },
  {
    title: "12-Step Immersion & Brotherhood",
    description:
      "Structured recovery philosophy fostering humility, mutual accountability, and lifelong camaraderie among male peers.",
    icon: "Users",
  },
  {
    title: "Yoga, Pranayama & Meditation",
    description:
      "Daily mind-body discipline that calms the nervous system, decreases cortisol stress levels, and restores natural sleep cycles.",
    icon: "Flower2",
  },
  {
    title: "Family Systems Therapy",
    description:
      "Restores broken lines of communication between patients and loved ones, healing past wounds and establishing constructive boundaries.",
    icon: "HeartHandshake",
  },
  {
    title: "Nutrition & Physical Rehabilitation",
    description:
      "Wholesome balanced vegetarian diet and physical movement to repair vital organ strain, boost immunity, and restore physical stamina.",
    icon: "HeartPulse",
  },
];

export const treatmentFaqs = [
  [
    "How long does the residential rehabilitation treatment take?",
    "Programs typically span 30, 60, or 90 days depending on the patient's substance history, physical condition, and psychological evaluation. A minimum 60-to-90 day stay is clinically recommended for sustainable habit rewiring and relapse prevention.",
  ],
  [
    "How is medical safety handled during the initial withdrawal phase?",
    "Every admission undergoes an immediate clinical assessment by our healthcare team. Withdrawal is medically supervised 24/7 with round-the-clock nursing care and physician oversight to manage discomfort safely.",
  ],
  [
    "Why does Khwaish Foundation focus exclusively on male patients?",
    "A male-only residential campus provides a focused, distraction-free environment where men feel comfortable sharing emotional vulnerabilities without fear of judgment, fostering a tight-knit brotherhood that is central to long-term sobriety.",
  ],
  [
    "Can family members visit or speak with patients during treatment?",
    "Yes. While the initial detox days prioritize rest and stabilization, weekly scheduled family counseling sessions and progress briefings are an integral component of our recovery curriculum.",
  ],
  [
    "What happens after the residential treatment program is completed?",
    "Before discharge, each resident formulates an individual Relapse Prevention Roadmap. We maintain scheduled outpatient follow-ups, telephone support, and alumni meetings to help navigate life back at home.",
  ],
] as const;
export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  category: "Family Feedback" | "Alcohol Recovery" | "Drug Recovery" | "Residential Care";
  title: string;
  quote: string;
  verified: boolean;
}

export const reviews: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Ramesh K.",
    role: "Father of Resident",
    location: "Naroda, Ahmedabad",
    rating: 5,
    date: "3 months ago",
    category: "Family Feedback",
    title: "Gave my son a completely new life",
    quote:
      "When my son was struggling with severe substance addiction, our family was lost and helpless. Finding Khwaish Foundation was a true turning point. The counselors treated him with utmost dignity, kept us informed weekly, and the disciplined daily routine has completely transformed his mindset. He has been sober for 8 months now.",
    verified: true,
  },
  {
    id: "rev-2",
    name: "Bhavin P.",
    role: "Family Member",
    location: "Gandhinagar, Gujarat",
    rating: 5,
    date: "1 month ago",
    category: "Residential Care",
    title: "Clean facilities, caring doctors and peaceful atmosphere",
    quote:
      "Unlike other centres we visited, Khwaish Foundation has genuine warmth. The living rooms are clean, meals are wholesome and hygienic, and the medical supervision gave us tremendous peace of mind. The morning yoga and psychiatric counseling made a noticeable positive difference.",
    verified: true,
  },
  {
    id: "rev-3",
    name: "Mahesh S.",
    role: "Recovered Resident",
    location: "Ahmedabad",
    rating: 5,
    date: "Recovered in 2023",
    category: "Alcohol Recovery",
    title: "From total dependency to self-respect",
    quote:
      "I battled heavy alcohol addiction for nearly 7 years. I was skeptical before joining, but the staff never judged me. They taught me how to manage stress and handle triggers without reaching for a bottle. I am back to work and my relationship with my family is restored.",
    verified: true,
  },
  {
    id: "rev-4",
    name: "Jayesh D.",
    role: "Elder Brother",
    location: "Ahmedabad, Gujarat",
    rating: 5,
    date: "4 months ago",
    category: "Drug Recovery",
    title: "Transparent guidance and sincere counselors",
    quote:
      "My younger brother needed structured rehabilitation for substance abuse. The intake assessment was very thorough. Counselor support in Gujarati made my parents feel comfortable from day one. He received constant behavioral guidance that helped him break destructive cycles.",
    verified: true,
  },
  {
    id: "rev-5",
    name: "Anand M.",
    role: "Recovered Resident",
    location: "Naroda-Dehgam Rd, Ahmedabad",
    rating: 5,
    date: "5 months ago",
    category: "Residential Care",
    title: "A calm place where healing actually happens",
    quote:
      "The green garden courtyard, regular blood pressure checkups, and group counseling sessions created an atmosphere of brotherhood among residents. The 24/7 staff is attentive and respectful. Truly grateful to the entire Khwaish care team.",
    verified: true,
  },
  {
    id: "rev-6",
    name: "Kiritbhai V.",
    role: "Family Member",
    location: "Modasa, Gujarat",
    rating: 5,
    date: "2 months ago",
    category: "Family Feedback",
    title: "Safe, disciplined male-only rehabilitation",
    quote:
      "Having a dedicated male-only centre with 24/7 care was very important for us. The admission was smooth, the staff was always available by phone whenever we called, and our relative is doing remarkably well now with positive daily habits.",
    verified: true,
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
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content: string[];
  keyTakeaways: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-addiction-science-of-habit",
    title: "Understanding Addiction: The Science of Habit and Healing in Rehabilitation",
    excerpt:
      "Addiction is not a failure of willpower; it is a complex neurological and behavioral condition. Learn how evidence-based clinical rehabilitation rewires reward pathways.",
    category: "Clinical Insights",
    readTime: "5 min read",
    date: "November 2024",
    author: "Khwaish Clinical Team",
    image: "/about-recovery.jpg",
    content: [
      "Substance dependence alters brain chemistry over time, particularly the dopamine-driven reward pathways. What begins as experimental or occasional consumption gradually shifts into neurological dependency, where the nervous system requires the substance simply to maintain baseline equilibrium.",
      "In structured rehabilitation, breaking this cycle requires a multi-phased medical and psychological approach. Clinical detox first manages physical withdrawal symptoms safely under supervised care, followed by intensive behavioral cognitive counseling that addresses underlying emotional triggers and stressors.",
      "At Khwaish Foundation, our rehabilitation framework combines medical monitoring, daily discipline, and psychotherapeutic interventions to support long-term cognitive rewiring. Recovery is not merely the cessation of use; it is the reconstruction of a purposeful, disciplined lifestyle."
    ],
    keyTakeaways: [
      "Addiction involves biochemical changes in neurotransmitters, requiring clinical and psychological intervention.",
      "Safe, supervised detoxification is the critical first step before behavioral therapy can take effect.",
      "Cognitive restructuring helps residents identify triggers and cultivate healthy coping mechanisms."
    ],
  },
  {
    slug: "how-families-can-support-recovery",
    title: "How Families Can Support a Loved One Through De-Addiction",
    excerpt:
      "A patient's recovery is profoundly influenced by family dynamics. Discover practical guidance on establishing supportive boundaries and fostering sustainable healing.",
    category: "Family Support",
    readTime: "6 min read",
    date: "October 2024",
    author: "Khwaish Counselling Cell",
    image: "/counselling.jpg",
    content: [
      "When a family member battles substance abuse or alcohol addiction, the entire household experiences stress, confusion, and emotional exhaustion. Families often oscillate between anger, enabling behaviors, and overwhelming guilt without knowing how to offer constructive help.",
      "The most effective family support begins with education and honest communication. Enabling—such as covering up missed commitments or financial bailouts—inadvertently prolongs substance dependency. Setting compassionate yet firm personal boundaries is essential for motivating a loved one to seek professional care.",
      "During and after residential rehabilitation, family counseling helps repair strained trust and teaches relatives how to maintain an alcohol- and substance-free home environment. Consistent encouragement without judgment provides the solid foundation needed for long-term sobriety."
    ],
    keyTakeaways: [
      "Establish healthy, clear boundaries while maintaining empathy and active listening.",
      "Recognize the critical difference between compassionate support and unintended enabling.",
      "Participate in family guidance sessions to rebuild mutual trust and domestic stability."
    ],
  },
  {
    slug: "daily-routine-and-discipline-in-sobriety",
    title: "The Power of Daily Routine & Structured Discipline in Long-Term Sobriety",
    excerpt:
      "Chaotic schedules often trigger substance cravings. Explore why disciplined daily routines, morning yoga, and structured schedules form the backbone of lasting recovery.",
    category: "Recovery Guide",
    readTime: "4 min read",
    date: "September 2024",
    author: "Khwaish Wellness Dept",
    image: "/facilities/yoga.jpg",
    content: [
      "Addiction thrives in environments of idle time, unpredictable sleep patterns, and lack of accountability. When a person's day lacks clear structure, boredom, stress, and isolation quickly amplify cravings.",
      "At Khwaish Foundation, our daily routine begins at dawn with guided morning yoga, pranayama meditation, and balanced nutrition. Structured group sessions, recreational activities, and personal reflection times fill the day with wholesome, productive engagement.",
      "By replacing chaotic habits with predictable, rewarding rituals, residents internalize self-discipline. When they transition back into personal and professional life, these ingrained routines serve as an emotional anchor against stress and peer pressure."
    ],
    keyTakeaways: [
      "Predictable daily schedules reduce anxiety and minimize idle time that often triggers cravings.",
      "Physical wellness, yoga, and proper rest restore circadian rhythms and emotional balance.",
      "Self-discipline cultivated in residential care becomes a lifelong defense against relapse."
    ],
  },
  {
    slug: "early-signs-of-substance-dependence",
    title: "Recognizing Early Signs of Substance Dependence: When to Seek Help",
    excerpt:
      "Identifying the early behavioral, physical, and emotional warning signs of addiction allows families to intervene before severe medical or social consequences arise.",
    category: "Mental Health",
    readTime: "5 min read",
    date: "August 2024",
    author: "Clinical Assessment Team",
    image: "/services/assessment.jpg",
    content: [
      "Addiction rarely manifests overnight. It often starts with subtle behavioral shifts: heightened defensiveness, secretive habits, sudden changes in social circles, or unexplained financial discrepancies.",
      "Physical warning signs include erratic sleep patterns, bloodshot eyes, unexpected weight fluctuations, neglected personal hygiene, and tremors or sweating during periods without the substance.",
      "Recognizing these indicators early enables families to seek professional consultation before health, career, and legal complications escalate. Khwaish Foundation offers confidential assessments to evaluate individual dependency levels and recommend tailored rehabilitation plans."
    ],
    keyTakeaways: [
      "Watch for behavioral shifts, withdrawal symptoms, and growing tolerance to substances.",
      "Early intervention dramatically improves rehabilitation outcomes and shortens recovery timelines.",
      "Confidential professional assessments offer clear clarity without stigma or obligation."
    ],
  },
  {
    slug: "relapse-prevention-strategies",
    title: "Relapse Prevention: Actionable Strategies for Sustained Sobriety After Rehab",
    excerpt:
      "Rehabilitation provides the tools; life after discharge tests them. Learn how creating a concrete relapse prevention plan protects your sobriety in the real world.",
    category: "Recovery Guide",
    readTime: "6 min read",
    date: "July 2024",
    author: "Khwaish Aftercare Unit",
    image: "/services/behavioral-counselling.jpg",
    content: [
      "Completing a residential rehabilitation program is a remarkable milestone, but the transition back to daily life presents new environments, social pressures, and unexpected emotional challenges.",
      "A comprehensive Relapse Prevention Plan identifies high-risk situations (people, places, and emotional states) and pairs each with an immediate action protocol. For example, if faced with peer pressure, residents learn refusal techniques, contact their assigned support mentor, or remove themselves from the setting immediately.",
      "Staying committed to regular follow-up counseling, engaging in productive employment, and maintaining open dialogue with family members transforms initial abstinence into permanent, thriving sobriety."
    ],
    keyTakeaways: [
      "Identify high-risk triggers early and establish pre-rehearsed response protocols.",
      "Maintain active communication with recovery mentors, counselors, and supportive peers.",
      "View emotional dips as signals for extra support rather than inevitable signs of failure."
    ],
  },
  {
    slug: "benefits-of-male-focused-rehabilitation",
    title: "Why a Dedicated Male-Only Rehabilitation Environment Fosters Brotherhood and Healing",
    excerpt:
      "A peer community of men walking the same path removes social posturing, breaks shame, and cultivates honest vulnerability essential for genuine transformation.",
    category: "Clinical Insights",
    readTime: "4 min read",
    date: "June 2024",
    author: "Khwaish Foundation",
    image: "/facilities/garden.jpg",
    content: [
      "Men battling addiction often face unique societal pressures, including expectations of stoicism, emotional suppression, and the burden of being primary family providers. These stigmas frequently discourage men from acknowledging vulnerability or seeking help.",
      "In a dedicated male-only residential facility like Khwaish Foundation, residents find themselves surrounded by peers who share similar struggles, pressures, and aspirations. The absence of cross-gender social distraction enables residents to lower emotional defenses and speak candidly during group counseling.",
      "This environment creates a powerful sense of brotherhood and mutual accountability. When men support one another through shared challenges, the shame of addiction dissolves and is replaced by collective resilience and lifelong commitment to sobriety."
    ],
    keyTakeaways: [
      "Removes social stigma and emotional suppression in an open, non-judgmental environment.",
      "Encourages candid sharing during group therapy and peer-to-peer accountability.",
      "Fosters genuine camaraderie and brotherhood that empowers lasting personal transformation."
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug);
}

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
