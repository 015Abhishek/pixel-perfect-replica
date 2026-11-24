## Website architecture
- Keep shared brand/navigation in the root shell and reusable care sections outside route files, so all public pages share the same design.
- Each named information page uses a separate public SSR route with its own metadata, for meaningful navigation and shareable URLs.
- Public callback intake uses schema validation, a honeypot and an atomic database phone-rate-limit; requests are service-only and never publicly readable.
- Submit success means a confirmed stored request, not email delivery; add owner notifications only after a sender domain is verified.
