# Design specifications
Sources: references/ui-ux/desktop/desktop-v1.pdf and mobile/mobile-v1.pdf. Preserve approved composition, hierarchy, whitespace and asymmetric layout. Desktop reference 1440px; mobile 390px. Use fluid responsive layouts, not fixed screenshot dimensions.

- Navigation: VOLUMÉ logo; Studio, Works, Approach, Contact anchor links; accessible mobile menu.
- Hero: Shaping spaces. Defining experiences. Offset serif lines, second italic; introductory copy from PDF; full-width hero image. Keep architecture visible on mobile.
- Studio: preserve PDF copy and editorial composition.
- Works: The Courtyard House — Residential Architecture; Monolith Residence — Contemporary Living; The Quiet Pavilion — Cultural Architecture. Replace placeholder project names, location/year and photograph labels with these real display labels for fictional concepts. No project detail pages.
- Approach: Space, Material, Light; preserve PDF text, staggered desktop columns and stacked mobile layout.
- Closing: Let us build quietly. Preserve dark composition. Replace fictional contact/address/social links with a discreet concept disclosure and a functional link to the author's portfolio https://zakaryaerouane-portfolio.vercel.app/. Footer: Independent architectural concept. Personal design project by Zakaryae Rouane. Remove UX Pilot export watermark.

Images (source dimensions; desktop slot; mobile slot):
- hero.webp: 1344×756; 1440×540; 390×460.
- courtyard-house.webp: 1248×832; 960×620; 390×300.
- monolith-residence.webp: 1024×1024; 480×460; 318×340.
- quiet-pavilion.webp: 1248×832; 840×520; 318×260.
All in references/assets/. Preserve originals; optimize derived production files without unnecessary upscaling. Check object-position at each breakpoint. Images are generated concepts, not photographs of verified built works.

Motion: restrained entrance text/image reveals and optional subtle parallax, no scroll hijacking. Respect reduced motion and ensure content visible without JS. No invented features.
