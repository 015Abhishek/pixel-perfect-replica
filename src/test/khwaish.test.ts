import { describe, expect, it } from 'vitest';
import { business, enquirySchema, supportOptions } from '@/lib/khwaish';
const valid = { fullName:'Test Enquiry', phone:'9825634567', language:'English', support:'General Enquiry', message:'', consent:true, website:'' };
describe('Foundation facts and enquiry rules', () => {
 it('serves male patients only',()=>expect(business.eligibility).toBe('Male patients only'));
 it('is open every day around the clock',()=>expect(business.hours).toBe('Open 24 hours, 7 days a week'));
 it('was established in 2022',()=>expect(business.established).toBe(2022));
 it('supports the three specified languages',()=>expect(business.languages).toEqual(['English','Hindi','Gujarati']));
 it('offers the six requested enquiry categories',()=>expect(supportOptions).toEqual(['De-Addiction Centre','Rehabilitation Centre','Alcohol De-Addiction','Drug De-Addiction','Smoking / Tobacco De-Addiction','General Enquiry']));
 it('rejects invalid mobile numbers',()=>{ expect(enquirySchema.safeParse({...valid,phone:'12345'}).success).toBe(false); expect(enquirySchema.safeParse(valid).success).toBe(true); });
 it('requires contact consent',()=>expect(enquirySchema.safeParse({...valid,consent:false}).success).toBe(false));
 it('rejects honeypot spam',()=>expect(enquirySchema.safeParse({...valid,website:'spam'}).success).toBe(false));
});