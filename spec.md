# GlowNature

## Current State
New project with no existing application files.

## Requested Changes (Diff)

### Add
- Home page: hero section, featured products, testimonials, CTA buttons, ingredient highlights strip
- Products page: product grid with filter by skin type (oily, dry, sensitive)
- About Us page: brand story, mission, vision
- Contact page: contact form (name, email, message), social media links
- Shopping cart: cart state, add/remove items, cart count in nav
- Navigation bar with logo, links, and cart icon
- Footer with quick links and newsletter signup
- Mobile responsive design throughout

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend
- Store cart items per session (or in-memory)
- Store contact form submissions
- Provide product catalog data (face wash, serums, moisturizers, sunscreen)
- Newsletter subscription storage

### Frontend
- React Router for multi-page navigation (Home, Products, About, Contact)
- Cart context for global cart state
- Home: Hero, FeaturedProducts, Testimonials, IngredientHighlights sections
- Products: ProductGrid with SkinTypeFilter chips
- About: BrandStory, Mission/Vision
- Contact: ContactForm, SocialLinks
- Shared: Navbar (with cart count badge), Footer
- Smooth animations via CSS transitions and Intersection Observer fade-ins
- Pastel color palette: white, beige (#F6EFE6), blush pink (#FADCE1), sage green (#A9CBB0/#2F6B4F)
