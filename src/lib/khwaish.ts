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
    text: "An initial assessment to understand addiction-related concerns and identify appropriate next steps for professional support.",
    icon: "assessment",
  },
  {
    title: "General Psychiatry",
    text: "Psychiatric consultation and mental health support, as appropriate to individual needs.",
    icon: "brain",
  },
  {
    title: "Drug Abuse Counselling",
    text: "Supportive conversations to understand substance-related challenges and work towards healthier choices.",
    icon: "chat",
  },
  {
    title: "Behavioral Counselling",
    text: "Understand behavioral patterns, develop healthier habits and make positive lifestyle changes.",
    icon: "heart",
  },
  {
    title: "Blood Pressure Check-Up",
    text: "Basic blood pressure monitoring as part of a general health assessment.",
    icon: "activity",
  },
];
export const treatments = [
  {
    title: "Tobacco De-Addiction",
    text: "Personalized support to overcome tobacco dependence and build healthier everyday habits.",
    tag: "A key area of care",
    icon: "tobacco",
  },
  {
    title: "Alcohol De-Addiction",
    text: "Supportive rehabilitation and counselling for individuals struggling with alcohol dependence.",
    tag: "Support without judgement",
    icon: "alcohol",
  },
  {
    title: "Addiction Psychiatry",
    text: "Psychiatric assessment and professional mental health support related to addiction concerns.",
    tag: "Individual-focused support",
    icon: "brain",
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
