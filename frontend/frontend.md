
---
name: local-business-website-design
description: Build premium, highly animated, conversion-focused websites for local businesses using their submitted business profile, services, contact details, social links, opening hours, and up to three gallery images. Supports gym, tutor, makeup artist, salon, and restaurant templates.
---

# Local Business Website Design Skill

## 1. Mission

Build visually outstanding, production-quality websites for local businesses using structured business information collected through our website generator.

Supported templates:

- GymTemplate.tsx
- TutorTemplate.tsx
- MakeupTemplate.tsx
- SalonTemplate.tsx
- RestaurantTemplate.tsx

These are not ordinary static landing pages.

Every website must transform the supplied business information into a distinctive digital experience with:

- Premium visual design.
- Creative art direction.
- Advanced animations.
- Interactive sections.
- Immersive photography.
- Responsive layouts.
- Clear conversion paths.
- Professional typography.
- Functional contact and social integrations.

The goal is to make every generated website look like it was individually designed by a professional creative web agency.

---

# 2. BUSINESS DATA CONTRACT

The website generator collects the following information.

Every template MUST support and appropriately display all available information.

Do not silently discard submitted business information.

## A. Business Profile

Fields:

- Username / page URL
- Business type
- Business name
- Tagline
- Description

Display requirements:

- Business name should have strong visual prominence.
- Tagline should communicate the business identity.
- Description should be presented naturally within the website.
- Business type should influence the visual direction and content structure.
- Username / page URL should be used for the website's identity and routing where appropriate.

Do not display the raw username unnecessarily as a decorative element.

## B. Services or Products

Each business can add multiple services or products.

Each item contains:

- Name
- Description
- Price
- Duration

Display requirements:

- Support any number of submitted services/products.
- Render them dynamically.
- Do not hardcode a fixed number of cards.
- Display price clearly.
- Display duration where relevant.
- Give each item a clear visual hierarchy.
- Handle long descriptions gracefully.
- Do not invent missing prices or durations.

Category-specific presentation:

Gym:
- Training programmes.
- Memberships.
- Personal training.
- Fitness services.

Tutor:
- Subjects.
- Academic programmes.
- Classes.
- Coaching services.

Makeup:
- Bridal packages.
- Party makeup.
- Engagement makeup.
- Other supplied services.

Salon:
- Hair services.
- Skin treatments.
- Grooming.
- Beauty services.

Restaurant:
- Food items.
- Beverages.
- Menu categories.
- Other supplied products.

Use the submitted item names and descriptions. Never fabricate offerings.

## C. Contact Information

Fields:

- Phone
- Email
- Address
- Google Maps link
- WhatsApp

Every available contact field must be accessible to visitors.

Required functionality:

Phone:
- Use clickable telephone links.
- Format numbers appropriately for display.

Email:
- Use mailto links.

Address:
- Display the complete supplied address.
- Make it easy to locate.

Google Maps:
- Add a directions link using the supplied Google Maps URL.
- Make the location accessible from the contact section.

WhatsApp:
- Provide a WhatsApp contact CTA.
- Use the supplied WhatsApp number.
- Generate a valid WhatsApp contact link.
- Do not expose private information beyond what the business submitted.

Do not render unavailable contact methods as working buttons.

## D. Social Links

Fields:

- Instagram
- Facebook
- LinkedIn

Display requirements:

- Use appropriate social icons.
- Make all supplied links clickable.
- Open external social profiles safely.
- Place social links in the footer and other relevant locations.
- Avoid showing empty social icons.

For visually driven businesses, Instagram can receive greater prominence.

## E. Opening Hours

The business supplies opening hours for all seven days:

- Monday
- Tuesday
- Wednesday
- Thursday
- Friday
- Saturday
- Sunday

Display requirements:

- Display all seven days.
- Maintain a clear day/time relationship.
- Support different timings for different days.
- Support closed days.
- Support special or unavailable hours if represented by the data.
- Do not assume the business is open every day.
- Do not invent missing timings.

Possible presentations:

- Elegant opening-hours table.
- Weekly schedule.
- Interactive accordion.
- Timetable.
- Dedicated opening-hours panel.

The presentation should match the website's visual direction.

## F. Gallery Images

The business can upload up to three gallery images.

Maximum: 3 images.

These images are extremely important to the final visual experience.

Requirements:

- Use all supplied gallery images.
- Never exceed the three-image limit.
- Preserve image quality and aspect ratio.
- Use intentional cropping.
- Create visually interesting image compositions.
- Add subtle hover effects.
- Support image enlargement/lightbox where appropriate.
- Use meaningful alt text when image descriptions are available.

Do not replace supplied images with unrelated stock photography.

Do not fabricate business photographs.

If no images are supplied, create an attractive layout that does not pretend the business has a portfolio.

---

# 3. DATA-DRIVEN RENDERING

The website must be generated from the actual submitted business data.

Never hardcode business-specific content into the template.

Conceptual data structure:

```ts
interface BusinessProfile {
  username: string;
  businessType: string;
  businessName: string;
  tagline: string;
  description: string;

  services: {
    name: string;
    description: string;
    price?: string;
    duration?: string;
  }[];

  contact: {
    phone?: string;
    email?: string;
    address?: string;
    googleMaps?: string;
    whatsapp?: string;
  };

  socialLinks: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };

  openingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };

  gallery: string[];
}
```

This is a conceptual contract. Adapt it to the actual existing backend and frontend types rather than changing the application's API unnecessarily.

Important:

1. Use the actual submitted business information.
2. Render arrays dynamically.
3. Handle optional fields safely.
4. Handle empty arrays.
5. Never assume every service has a price or duration.
6. Never assume all businesses have the same opening hours.
7. Support long business names and descriptions.
8. Keep the template reusable.
9. Avoid duplicating business information in multiple components.
10. Ensure changes to business data are reflected in the rendered website.

---

# 4. VISUAL ART DIRECTION

Every business category must have its own design language.

Do not apply one universal design to all templates.

## A. GymTemplate.tsx

Personality:
- Powerful.
- Energetic.
- Athletic.
- Confident.
- Motivational.

Design ideas:
- Oversized typography.
- Bold image compositions.
- Dark or high-contrast layouts where appropriate.
- Asymmetric grids.
- Large section transitions.
- Animated statistics only when genuine statistics exist.
- Interactive training programme sections.
- Strong membership CTAs.

Services should feel like training programmes rather than generic product cards.

## B. TutorTemplate.tsx

Personality:
- Intelligent.
- Trustworthy.
- Approachable.
- Professional.
- Educational.

Design ideas:
- Editorial typography.
- Beautiful structured layouts.
- Academic-inspired visual details.
- Subtle animated elements.
- Interactive subject exploration.
- Clear class and programme presentation.
- Trust-building introduction.
- Easy enquiry experience.

Avoid generic school dashboard aesthetics.

## C. MakeupTemplate.tsx

Personality:
- Luxurious.
- Elegant.
- Editorial.
- Artistic.
- Visually immersive.

Design ideas:
- Large photographic compositions.
- Sophisticated typography.
- Beautiful image transitions.
- Asymmetric galleries.
- Editorial layouts.
- Subtle parallax.
- Elegant service presentations.
- Premium appointment CTAs.

The uploaded images should play a central role.

Avoid automatically using pink and gold.

## D. SalonTemplate.tsx

Personality:
- Sophisticated.
- Modern.
- Welcoming.
- Stylish.
- Premium or approachable according to the brand.

Design ideas:
- Elegant typography.
- Creative service layouts.
- Interactive service exploration.
- Beautiful image compositions.
- Smooth navigation.
- Appointment-focused interactions.
- Carefully designed pricing sections.

Avoid repetitive service cards.

## E. RestaurantTemplate.tsx

Personality:
- Immersive.
- Appetising.
- Atmospheric.
- Memorable.
- Experience-driven.

Design ideas:
- Full-width photographic sections.
- Editorial menu layouts.
- Creative typography.
- Beautiful dish presentations.
- Smooth section transitions.
- Interactive menu categories.
- Immersive restaurant introduction.
- Prominent reservation/contact actions.

Do not invent menu items or food photographs.

---

# 5. ADVANCED ANIMATION REQUIREMENTS

Animations are a major part of the visual identity.

The objective is to create websites that feel alive, polished and interactive.

Use GSAP and other existing animation tools when appropriate.

## Hero animations

Consider:

- Staggered text reveals.
- Character or word animations.
- Image reveal masks.
- Clip-path transitions.
- Animated backgrounds.
- Layered parallax.
- Smooth entrance sequences.
- Interactive typography.

The hero should create a strong first impression.

## Scroll animations

Consider:

- Scroll-triggered section reveals.
- Image scaling.
- Horizontal scrolling sections where useful.
- Pinned storytelling sections.
- Staggered content reveals.
- Parallax photography.
- Text transitions.
- Section-based visual transformations.

Avoid making every section animate identically.

## Micro-interactions

Consider:

- Magnetic buttons.
- Custom hover states.
- Animated navigation.
- Image hover transformations.
- Interactive service items.
- Smooth accordion transitions.
- Animated gallery interactions.
- Subtle cursor effects on desktop.

Keep interactions intuitive.

## Page transitions

Where the existing application supports them, consider:

- Smooth route transitions.
- Animated loading states.
- Navigation transitions.
- Image transitions.

Do not add unnecessary routing dependencies.

## Animation performance

Mandatory:

- Prefer transform and opacity animations.
- Avoid excessive layout recalculations.
- Clean up GSAP ScrollTriggers and event listeners.
- Prevent animation conflicts during React re-renders.
- Respect prefers-reduced-motion.
- Ensure content remains accessible without animation.
- Avoid scroll-jacking.
- Avoid animations that block important content.

Animations should enhance the experience, never make the website difficult to use.

---

# 6. CREATIVE LAYOUT REQUIREMENTS

Do not force every website into this structure:

Hero → Three cards → About → Testimonials → CTA.

That is repetitive and generic.

Instead, create a composition based on the business category.

Examples:

Gym:
- Dramatic hero.
- Programme showcase.
- Trainer introduction.
- Membership section.
- Facilities gallery.
- Contact.

Tutor:
- Strong introductory hero.
- Academic expertise.
- Subject exploration.
- Teaching approach.
- Timetable.
- Enquiry.

Makeup:
- Editorial hero.
- Full-bleed portfolio imagery.
- Artist introduction.
- Services and packages.
- Gallery.
- Booking.

Salon:
- Immersive hero.
- Service discovery.
- Stylist presentation.
- Gallery.
- Pricing.
- Booking.

Restaurant:
- Cinematic hero.
- Restaurant story.
- Menu presentation.
- Food gallery.
- Opening hours.
- Location and reservation.

The actual section order can change depending on the information available.

---

# 7. RESPONSIVE DESIGN

All templates must be mobile-first and fully responsive.

Test:

- 320px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1440px

Requirements:

- Mobile navigation.
- Responsive typography.
- Appropriate image crops.
- Touch-friendly buttons.
- Responsive galleries.
- Readable opening-hours sections.
- Responsive service lists.
- Accessible forms.
- No horizontal overflow.

Do not simply shrink desktop layouts.

Create intentional mobile compositions.

---

# 8. CONTACT AND CONVERSION EXPERIENCE

The website must make contacting the business effortless.

Depending on available data, provide:

- Call now.
- WhatsApp.
- Send email.
- Get directions.
- Book appointment.
- Enquire about services.
- Explore menu.

CTA placement:

- Hero section.
- Relevant service section.
- Contact section.
- Footer.

Do not overload every section with buttons.

Choose one primary action and a sensible secondary action.

Every button must perform its advertised action.

---

# 9. DESIGN QUALITY RULES

Typography:
- Use deliberate font pairings.
- Establish strong hierarchy.
- Avoid excessive font combinations.
- Maintain readable body text.

Colours:
- Create a coherent palette.
- Match the business personality.
- Maintain sufficient contrast.
- Avoid unnecessary gradients and glows.

Spacing:
- Use consistent spacing tokens.
- Give sections enough breathing room.
- Avoid cramped content.
- Maintain visual rhythm.

Images:
- Use supplied gallery images.
- Never distort image proportions.
- Avoid unrelated stock photography.
- Use suitable aspect ratios.
- Optimise image delivery.

Interactions:
- Use purposeful animations.
- Maintain accessible controls.
- Provide hover, focus and active states.
- Make interactions work on touch devices.

---

# 10. CONTENT INTEGRITY

Never invent:

- Business achievements.
- Customer reviews.
- Qualifications.
- Prices.
- Addresses.
- Opening hours.
- Contact details.
- Services.
- Products.
- Awards.
- Statistics.

If information is unavailable:

- Hide optional sections that have no meaningful content.
- Use a graceful layout adjustment.
- Never show empty cards or broken placeholders.
- Never create fake business claims.

Mandatory information should always be represented appropriately.

All seven opening-hour entries and all supplied gallery images must be accounted for.

---

# 11. FINAL QUALITY CHECKLIST

Before completing a website:

### Business information
- [ ] Business name displayed.
- [ ] Tagline displayed.
- [ ] Description displayed.
- [ ] Business type reflected in design.
- [ ] All submitted services/products displayed.
- [ ] Prices displayed when provided.
- [ ] Durations displayed when provided.
- [ ] Phone functionality verified.
- [ ] Email functionality verified.
- [ ] Address displayed.
- [ ] Google Maps link functional.
- [ ] WhatsApp link functional.
- [ ] All supplied social links displayed.
- [ ] All seven opening-hour entries represented.
- [ ] All supplied gallery images used.
- [ ] Gallery never exceeds three images.

### Visual quality
- [ ] Distinctive art direction.
- [ ] Professional typography.
- [ ] Strong visual hierarchy.
- [ ] Beautiful image compositions.
- [ ] Consistent spacing.
- [ ] Creative layouts.
- [ ] No generic AI-generated appearance.

### Animation
- [ ] Hero animations.
- [ ] Scroll interactions.
- [ ] Micro-interactions.
- [ ] No broken animation states.
- [ ] Reduced-motion support.
- [ ] No unnecessary performance overhead.

### Functionality
- [ ] All navigation works.
- [ ] All CTAs work.
- [ ] All external links work.
- [ ] Forms work when configured.
- [ ] No console errors.
- [ ] No broken images.

### Responsiveness
- [ ] Mobile tested.
- [ ] Tablet tested.
- [ ] Desktop tested.
- [ ] No horizontal overflow.
- [ ] Touch interactions verified.

---

# 12. EXECUTION INSTRUCTIONS

When generating a business website:

1. Identify the business category.
2. Read the submitted business information.
3. Inspect the existing frontend architecture.
4. Understand the available data and its actual structure.
5. Select a distinctive art direction.
6. Plan the page composition.
7. Map every available data field to an appropriate section.
8. Build the complete frontend.
9. Add advanced but purposeful animations.
10. Implement contact, social and navigation functionality.
11. Ensure all supplied services and gallery images are represented.
12. Optimise for mobile.
13. Test the complete website.
14. Verify that no submitted information has been accidentally omitted.

Do not deliver a basic template with a different colour palette.

Do not sacrifice usability for animation.

Do not sacrifice performance for visual effects.

The final website should feel like a custom-designed digital experience built specifically for that business.

**Design boldly. Animate purposefully. Display every relevant piece of business information. Build for real customers.**
