import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  business,
  enquirySchema,
  supportOptions,
  services,
  getServiceBySlug,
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
  blogPosts,
  getBlogBySlug,
} from '@/lib/khwaish';

const valid = {
  fullName: 'Test Enquiry',
  phone: '9825634567',
  email: 'test.user+care@example.co.in',
  support: 'General Enquiry',
  message: '',
  consent: true,
  website: '',
};

describe('Foundation facts and enquiry rules', () => {
  it('serves male patients only', () => expect(business.eligibility).toBe('Male patients only'));
  it('is open every day around the clock', () =>
    expect(business.hours).toBe('Open 24 hours, 7 days a week'));
  it('was established in 2022', () => expect(business.established).toBe(2022));
  it('supports the three specified languages', () =>
    expect(business.languages).toEqual(['English', 'Hindi', 'Gujarati']));
  it('offers the six requested enquiry categories', () =>
    expect(supportOptions).toEqual([
      'De-Addiction Centre',
      'Rehabilitation Centre',
      'Alcohol De-Addiction',
      'Drug De-Addiction',
      'Smoking / Tobacco De-Addiction',
      'General Enquiry',
    ]));
  it('rejects invalid mobile numbers and allows only 10 digits', () => {
    expect(enquirySchema.safeParse({ ...valid, phone: '12345' }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, phone: '98256345678' }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, phone: '98256abcde' }).success).toBe(false);
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it('accepts emails with special symbols and dots and rejects invalid emails', () => {
    expect(
      enquirySchema.safeParse({ ...valid, email: 'first.last+tag_1%care@sub.domain.co.in' }).success,
    ).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, email: 'invalid-email' }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, email: '' }).success).toBe(false);
  });
  it('requires contact consent', () =>
    expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it('rejects honeypot spam', () =>
    expect(enquirySchema.safeParse({ ...valid, website: 'spam' }).success).toBe(false));
});

describe('Services and slug structure', () => {
  it('defines 5 clinical services with distinct slugs', () => {
    expect(services).toHaveLength(5);
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(5);
  });

  it('retrieves services correctly by slug', () => {
    services.forEach((s) => {
      const found = getServiceBySlug(s.slug);
      expect(found).toBeDefined();
      expect(found?.title).toBe(s.title);
      expect(found?.overview).toBeTruthy();
      expect(found?.process).toHaveLength(4);
      expect(found?.highlights.length).toBeGreaterThan(0);
      expect(found?.benefits.length).toBeGreaterThan(0);
    });
  });

  it('references existing public images for all services, treatments, and facilities', () => {
    const publicDir = path.resolve(__dirname, '../../public');

    // Services
    services.forEach((s) => {
      const imgPath = path.join(publicDir, s.image.replace(/^\//, ''));
      expect(fs.existsSync(imgPath), `Service image ${s.image} missing`).toBe(true);
    });

    // Treatments
    treatments.forEach((t) => {
      const imgPath = path.join(publicDir, t.image.replace(/^\//, ''));
      expect(fs.existsSync(imgPath), `Treatment image ${t.image} missing`).toBe(true);
    });

    // Facilities
    facilityItems.forEach((f) => {
      const imgPath = path.join(publicDir, f.image.replace(/^\//, ''));
      expect(fs.existsSync(imgPath), `Facility image ${f.image} missing`).toBe(true);
    });

    // Doctor profile image
    const docImgPath = path.join(publicDir, doctorProfile.image.replace(/^\//, ''));
    expect(fs.existsSync(docImgPath), `Doctor image ${doctorProfile.image} missing`).toBe(true);
  });

  it('contains verified patient and family reviews', () => {
    expect(reviews.length).toBeGreaterThanOrEqual(6);
    reviews.forEach((r) => {
      expect(r.name).toBeTruthy();
      expect(r.role).toBeTruthy();
      expect(r.location).toBeTruthy();
      expect(r.quote.length).toBeGreaterThan(20);
      expect(r.rating).toBe(5);
      expect(r.verified).toBe(true);
    });
  });

  it('contains structured de-addiction blog posts with valid fields', () => {
    expect(blogPosts.length).toBeGreaterThanOrEqual(6);
    blogPosts.forEach((b) => {
      expect(b.slug).toBeTruthy();
      expect(b.title).toBeTruthy();
      expect(b.excerpt).toBeTruthy();
      expect(b.category).toBeTruthy();
      expect(b.content.length).toBeGreaterThanOrEqual(2);
      expect(b.keyTakeaways.length).toBeGreaterThanOrEqual(1);
      const found = getBlogBySlug(b.slug);
      expect(found).toBeDefined();
      expect(found?.title).toBe(b.title);
    });
  });

  it('defines comprehensive center overview and verified quality benchmarks', () => {
    expect(centerOverview.name).toContain('Khwaish Foundation');
    expect(centerOverview.description).toContain('Gujarat');
    expect(centerOverview.highlights.length).toBeGreaterThanOrEqual(4);

    expect(qualityBenchmarks).toHaveLength(4);
    const benchmarkTitles = qualityBenchmarks.map((b) => b.title);
    expect(benchmarkTitles).toContain('Service Attitude');
    expect(benchmarkTitles).toContain('Doctor & Counselor Expertise');
    expect(benchmarkTitles).toContain('Hygiene and Safety');
    expect(benchmarkTitles).toContain('Service Quality');
  });

  it('defines accessibility, parking, children, and onsite service features', () => {
    expect(facilityFeatures).toHaveLength(4);

    const accessibility = facilityFeatures.find((f) => f.category === 'Accessibility');
    expect(accessibility).toBeDefined();
    expect(accessibility?.items).toEqual(
      expect.arrayContaining([
        'Wheelchair-accessible entrance',
        'Wheelchair-accessible seating',
        'Wheelchair-accessible car park',
        'Wheelchair accessible restroom',
        'Wheelchair accessible parking lot',
      ]),
    );

    const parking = facilityFeatures.find((f) => f.category === 'Parking');
    expect(parking?.items).toContain('Free parking lot');

    const children = facilityFeatures.find((f) => f.category === 'Children & Family Support');
    expect(children?.items).toContain('Nursing room');

    const servicesOpt = facilityFeatures.find((f) => f.category === 'Service Options');
    expect(servicesOpt?.items).toContain('Onsite services');
  });

  it('defines the medical director profile with valid clinical credentials', () => {
    expect(doctorProfile.name).toBeTruthy();
    expect(doctorProfile.designation).toBeTruthy();
    expect(doctorProfile.qualification).toBeTruthy();
    expect(doctorProfile.specialties.length).toBeGreaterThanOrEqual(3);
    expect(doctorProfile.bio).toContain('Khwaish Foundation');
  });

  it('defines comprehensive clinical treatment programs, methodology, and modalities', () => {
    expect(treatmentPhilosophy.title).toBeTruthy();
    expect(treatmentPhilosophy.pillars).toHaveLength(4);

    expect(detailedTreatmentPrograms.length).toBeGreaterThanOrEqual(6);
    detailedTreatmentPrograms.forEach((p) => {
      expect(p.slug).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.badge).toBeTruthy();
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.protocols.length).toBeGreaterThanOrEqual(3);
      expect(p.duration).toBeTruthy();
    });

    expect(treatmentPhases).toHaveLength(4);
    expect(treatmentModalities.length).toBeGreaterThanOrEqual(6);
    expect(treatmentFaqs.length).toBeGreaterThanOrEqual(5);
  });
});
