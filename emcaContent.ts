// emcaContent.ts — Content-only module for EMCA Homes (Kitwe & Lusaka)
// Bind directly to existing UI components without modifying layout or CSS.

export const emcaContent = {
  brand: {
    name: "EMCA Homes",
    tagline: "Move-In Ready Executive Apartments in Kitwe & Lusaka",
    trustBadge: "Rated 9.7–10/10 by Guests • Superhost Managed",
  },

  hero: {
    headline: "More Space Than a Hotel. Ready From Day One.",
    subheadline:
      "Fully furnished executive apartments in Kitwe’s peaceful Riverside and Lusaka’s Zamtel Flats—with transparent daily Kwacha rates starting at K850.",
    primaryCta: "View Apartments",
    secondaryCta: "Book Direct",
  },

  missionStatement: {
    title: "Our Mission",
    body: "To give business travelers, consultants, and families across Zambia spacious, move-in ready apartments that deliver the privacy of home, the reliability of executive hospitality, and honest local pricing—without the compromises of cramped hotel rooms.",
  },

  overview: {
    title: "Who We Are",
    shortSummary:
      "EMCA Homes is a professionally managed serviced apartment brand operating across Zambia’s two key economic corridors—Kitwe and Lusaka.",
    body: "Whether you are in the Copperbelt for mining and corporate projects or in Lusaka for business and family travel, EMCA Homes eliminates the friction of short- and extended-stay living. Every apartment arrives fully furnished with spacious living areas, equipped kitchens, reliable Wi-Fi, and 24-hour security so you can unpack and get straight to work or rest.",
    stats: [
      { label: "Cities Covered", value: "Kitwe & Lusaka" },
      { label: "Daily Rates From", value: "K850 / Day" },
      { label: "Guest Rating", value: "9.7–10 / 10" },
      { label: "Floorplans Up To", value: "228 m²" },
    ],
  },

  competitiveAdvantages: {
    title: "The EMCA Advantage",
    subtitle: "Built for how modern travelers actually live and work.",
    items: [
      {
        id: "space",
        title: "Unmatched Living Space",
        description:
          "Enjoy generous multi-bedroom layouts—up to 228 m² in Kitwe and 3-bedroom duplex living in Lusaka—giving you separate rooms to work, dine, and unwind.",
      },
      {
        id: "transparent-pricing",
        title: "Transparent Kwacha Pricing",
        description:
          "Clear daily rates from K850 to K1,500 with zero hidden booking markups. Book direct and keep more value than USD-priced hotels.",
      },
      {
        id: "two-city-corridor",
        title: "Kitwe & Lusaka Presence",
        description:
          "One trusted hospitality standard across both the Copperbelt’s industrial hub and Zambia’s capital city—ideal for repeat corporate travel.",
      },
      {
        id: "move-in-ready",
        title: "Move-In Ready From Day One",
        description:
          "Full kitchens, in-unit laundry, air conditioning, high-speed Wi-Fi, and smart streaming TVs mean zero setup from night one.",
      },
      {
        id: "prime-neighborhoods",
        title: "Quiet, Connected Locations",
        description:
          "Stay in secure residential pockets—Mukuba Road in Riverside, Kitwe (minutes from CBU and Nkana Mall) and Zamtel Flats in Lusaka.",
      },
      {
        id: "proven-management",
        title: "Verified Superhost Standards",
        description:
          "Backed by 5 years of Superhost experience, daily housekeeping, private gated parking, and 24-hour security.",
      },
    ],
  },

  whyChooseUs: {
    title: "Why Guests Choose EMCA Homes",
    subtitle: "Everything you need for a seamless stay, nothing you don’t.",
    pillars: [
      {
        heading: "Better Value for Teams & Families",
        copy: "Why pay for two or three separate hotel rooms when one private 2- or 3-bedroom apartment gives everyone privacy, a full kitchen, and a shared lounge for less?",
      },
      {
        heading: "Built for Work & Rest",
        copy: "Dedicated workspaces, fast Wi-Fi, and quiet residential surroundings make it easy to take calls by day and recharge in peace at night.",
      },
      {
        heading: "Flexible Short or Extended Stays",
        copy: "Book for a single night, a project week, or a multi-month assignment without locking into rigid long-term residential leases.",
      },
      {
        heading: "Zero Surprises at Check-In",
        copy: "Professionally cleaned, inspected, and maintained between every stay—delivering consistent comfort backed by top guest reviews.",
      },
    ],
  },

  properties: [
    {
      id: "emca-kitwe-1",
      name: "EMCA Homes Kitwe",
      city: "Kitwe",
      location: "Mukuba Road, Riverside, Kitwe",
      pricePerDay: "K1,500",
      priceUnit: "per day",
      specs: "2 Bedrooms • 2 Bathrooms • 192 m²",
      badge: "Top Rated",
      summary:
        "Spacious 2-bedroom executive apartment in peaceful Riverside, featuring a full kitchen, dedicated workspace, balcony, free Wi-Fi, AC, and gated parking.",
      idealFor: "Corporate travelers, consultants & families",
    },
    {
      id: "emca-kitwe-2",
      name: "EMCA Homes Kitwe 2",
      city: "Kitwe",
      location: "1 Mukuba Road, Riverside, Kitwe",
      pricePerDay: "K1,500",
      priceUnit: "per day",
      specs: "2 Bedrooms • 228 m² Floorplan",
      badge: "Largest Layout",
      summary:
        "Recently renovated 2-bedroom residence offering extra-wide living and dining space, full kitchen, in-unit laundry, 24-hour security, and quiet privacy.",
      idealFor: "Mining & corporate executives, extended stays",
    },
    {
      id: "emca-lusaka-duplex",
      name: "EMCA Homes Lusaka — Duplex",
      city: "Lusaka",
      location: "Zamtel Flats, Lusaka",
      pricePerDay: "K1,200",
      priceUnit: "per day",
      specs: "3 Bedrooms • 3 Bathrooms • Duplex",
      badge: "Best for Groups",
      summary:
        "Expansive 3-bedroom, 3-bathroom duplex apartment at Zamtel Flats—offering multi-level privacy and standout value for corporate teams or families in Lusaka.",
      idealFor: "Project teams, diplomats & family stays",
    },
    {
      id: "emca-lusaka-standard",
      name: "EMCA Homes Lusaka",
      city: "Lusaka",
      location: "Zamtel Flats, Lusaka",
      pricePerDay: "K850",
      priceUnit: "per day",
      specs: "Furnished Apartment • Zamtel Flats",
      badge: "Best Value",
      summary:
        "Smart, move-in ready Lusaka apartment combining everyday comfort, privacy, and central access at an unbeatable daily rate.",
      idealFor: "Solo business travelers & budget-smart stays",
    },
  ],
} as const;
