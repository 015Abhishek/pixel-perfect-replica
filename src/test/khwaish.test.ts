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
  facilityItems,
} from '@/lib/khwaish';

const valid = {
  fullName: 'Test Enquiry',
  phone: '9825634567',
  language: 'English',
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
  it('rejects invalid mobile numbers', () => {
    expect(enquirySchema.safeParse({ ...valid, phone: '12345' }).success).toBe(false);
    expect(enquirySchema.safeParse(valid).success).toBe(true);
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
  });
});
