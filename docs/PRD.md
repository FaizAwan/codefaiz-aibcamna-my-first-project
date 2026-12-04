# Product Requirements Document (PRD)
## Project: Law & Justice Website

### 1. Overview
A modern, professional website for Law & Justice that helps citizens understand their legal rights and duties, learn about the firm, and contact lawyers easily. The site is designed for simple navigation: five primary pages are always visible, and all other pages are grouped under "More".

### 2. Goals
- Make the five core pages (Home, About, Legal Rights, Citizen Duties, Contact) the clear starting points.
- Build trust through a professional look, transparent information and a clear team.
- Turn visitors into consultation bookings and contact requests.
- Educate citizens with plain-language information on rights and duties.

### 3. Target Users
1. **Citizen seeking information** - wants to know their rights and duties quickly.
2. **Individual in need** - facing a family, criminal or property matter; needs fast contact.
3. **Small business owner** - needs guidance on contracts, employment and compliance.
4. **Job seeker and partner** - looking for careers or referral opportunities.

### 4. Navigation Structure
Primary bar (always visible): Home | About | Legal Rights | Citizen Duties | [More v] | Contact

The "More" dropdown contains: Practice Areas, Services, Law Guide, Case Results, Our Team, Blog, FAQ.

Mobile: a single menu button opens the full list with the same order. The "More" group opens as an accordion inside the mobile menu.

### 5. Sitemap
| Page | Purpose | Priority |
|------|---------|----------|
| index.html | Home: hero, offerings, how it works, testimonials, CTA | Core |
| about.html | Story, mission, vision, values, why choose us | Core |
| legal-rights.html | Everyday rights, arrest rights, daily-life rights, access to justice | Core |
| citizen-duties.html | Core duties, civic participation, duties at work and home | Core |
| contact.html | Contact form, office details, hours | Core |
| practice-areas.html | Overview of legal practice areas | Secondary |
| services.html | Services and products with pricing | Secondary |
| law-guide.html | Detailed plain-language law guide | Secondary |
| case-results.html | Anonymized case outcomes | Secondary |
| case-studies.html | Detailed anonymized case studies | Secondary |
| team.html | Lawyer profiles | Secondary |
| blog.html | Legal articles | Secondary |
| faq.html | Frequently asked questions | Secondary |
| book.html | Free consultation booking form | Action |
| glossary.html, resources.html, templates.html, legal-aid.html, compliance-retainer.html, referral-partners.html, client-portal.html, careers.html | Supporting pages | Secondary |
| terms.html, privacy.html | Legal pages | Footer |
| 404.html | Page not found | Utility |

### 6. Functional Requirements
- FR1: Five core links always visible in the header; "More" groups the remaining pages.
- FR2: Responsive navigation with a mobile menu that works by tap and keyboard.
- FR3: Consistent header and footer on every page.
- FR4: Contact and booking forms with client-side validation and a success message.
- FR5: FAQ accordion with keyboard support.
- FR6: Subtle scroll-reveal animations that respect reduced-motion settings.
- FR7: Legal Rights and Citizen Duties pages use simple cards, checklists and FAQs.
- FR8: All links are relative so the site works in any sub-folder.
- FR9: Terms and Privacy linked from every footer.
- FR10: The current page is highlighted in the navigation, including inside "More".

### 7. Design Requirements
- Modern professional palette: deep navy, gold accent, soft neutral background.
- Glass-style sticky header with a clear active state.
- Gradient hero and page headers with breadcrumbs on inner pages.
- Rounded cards with gentle hover lift; consistent spacing.
- Mobile-first layouts that collapse to a single column under 860px.

### 8. Content Plan
- Legal Rights: core rights, arrest rights, rights in daily life (tenants, employees, consumers, families), access to justice.
- Citizen Duties: obeying the law, taxes, respecting others, electoral participation, jury service, duties at work and home.
- All content is general information and must be reviewed by a licensed lawyer in the firm's jurisdiction before publication.

### 9. Non-Functional Requirements
- Fast load: no heavy frameworks; one stylesheet and one script.
- Accessibility: WCAG 2.1 AA colour contrast, keyboard navigation, focus styles, descriptive labels.
- Privacy: forms do not store client data in the browser; clear privacy notice.
- Disclaimer on every page that information is general and not legal advice.

### 10. Success Metrics
- Visits to Legal Rights and Citizen Duties pages.
- Contact form submissions and consultation bookings per month.
- Average pages per visit and bounce rate on Home.

### 11. Roadmap
- **Phase 1 (current):** Five core pages, supporting pages, forms, shared navigation and design. Build review complete before publishing.
- **Phase 2:** Backend for form storage, admin panel, blog CMS, legal calculators.
- **Phase 3:** Client portal, payments, document store checkout.

### 12. Build Checklist (pre-publish)
- [x] Five core pages complete and linked in the header
- [x] Supporting pages linked from the "More" menu and footers
- [x] Shared stylesheet and script used on every page
- [x] Forms validate on the client side
- [x] Mobile menu and "More" accordion tested in layout
- [x] All internal links are relative
- [ ] Legal content reviewed by a licensed lawyer
- [ ] Real phone, email, address and team details replaced
- [ ] Map embed added to the contact page
- [ ] Privacy and terms reviewed for the firm's jurisdiction

### 13. Assumptions
- Firm name: "Law & Justice". Contact details and team profiles are placeholders.
- Forms are front-end only until the backend is built in phase 2.
- Legal content is a starting draft and must be verified by a qualified lawyer.