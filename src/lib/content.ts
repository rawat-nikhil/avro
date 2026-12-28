export const company = {
  name: "AVRO Engineers & Technocrafts",
  shortName: "AVRO",
  tagline: "Serving Quality Simply",
  headline: "Precision moulds, dies & tooling for automotive sealing.",
  lead: "Design, manufacturing and injection moulding under one roof in the Gurugram–Manesar industrial belt, Delhi NCR.",
  iso: "ISO 9001:2015",
  web: "https://www.avrotech.co.in",
  webLabel: "www.avrotech.co.in",
  phone: "+91 99620 10887",
  phoneHref: "tel:+919962010887",
  whatsappHref: "https://wa.me/919962010887",
  email: "info@avrotech.co.in",
  emailAlt: "avro.engg@yahoo.co.in",
  gstin: "06AZWPP1806G1Z3",
  address:
    "Kila No. 20/1, Binola Industrial Area, Haryana 122413, India (Delhi NCR, Gurugram–Manesar belt)",
  addressShort: "Binola Industrial Area, Haryana",
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/engineering", label: "Engineering" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/programs", label: "Programs" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
] as const;

export const homeChapters = [
  {
    href: "/infrastructure",
    eyebrow: "Infrastructure",
    title: "One of the best tool rooms in Delhi-NCR.",
    image: "/images/tool-room.jpg",
    alt: "AVRO tool room with VMCs, EDM and assembly benches",
    width: 1672,
    height: 941,
  },
  {
    href: "/engineering",
    eyebrow: "Design & engineering",
    title: "Engineered before it is machined.",
    image: "/images/cad-slider.jpg",
    alt: "Slider and insert detail designed in CATIA V5",
    width: 1600,
    height: 900,
  },
  {
    href: "/products",
    eyebrow: "Products",
    title: "From our toolroom to the sealing line.",
    image: "/images/extrusion-dies.jpg",
    alt: "Wire-cut rubber extrusion dies",
    width: 1200,
    height: 900,
  },
  {
    href: "/quality",
    eyebrow: "Quality",
    title: "Serving quality simply.",
    image: "/images/plastic-mould.jpg",
    alt: "Complete plastic injection mould build",
    width: 1200,
    height: 900,
  },
] as const;

export const engineeringPage = {
  eyebrow: "Design & engineering",
  heroTitle: "Engineered before it is machined.",
  heroTagline:
    "CATIA V5, mould-flow simulation, and a 59-point checklist before steel is cut.",
  screenTitle: "From screen to steel",
  screenTagline:
    "Slider and insert detail from a live mould program, designed in CATIA V5.",
  toolDesignTitle: "Inside a live tool design",
  toolDesignTagline:
    "Mould base with slider packs, weather-seal corner-mould mechanisms and multi-plate tool designs, from live programs.",
} as const;

export const programsPage = {
  eyebrow: "Program experience",
  title: "Trusted on automotive sealing programs.",
} as const;

export const engagementSteps = [
  "Part data / sample",
  "DFM & quotation",
  "Design approval",
  "Weekly time plan",
  "T0 trial",
  "Corrections",
  "Dispatch",
] as const;

export const productStories = [
  {
    eyebrow: "Extrusion & seals",
    title: "Dies and profiles for EPDM sealing lines.",
    body: "Wire-cut rubber extrusion dies, moulded corner joints on extruded seal, and EPDM profile development for hood, door and tailgate programs.",
    images: [
      {
        src: "/images/extrusion-dies.jpg",
        alt: "Wire-cut rubber extrusion dies",
        caption: "Wire-cut rubber extrusion dies",
      },
      {
        src: "/images/corner-joint.jpg",
        alt: "Moulded corner joint on extruded seal",
        caption: "Moulded corner joint on extruded seal",
      },
      {
        src: "/images/epdm-profiles.jpg",
        alt: "EPDM sealing profiles",
        caption: "EPDM sealing profiles",
      },
    ],
  },
  {
    eyebrow: "Moulded components",
    title: "Clips, covers and in-house tooling for seal assemblies.",
    body: "Injection-moulded clips and fasteners, textured and gloss cover plates, plus preforming and end-cap tooling designed on our floor.",
    images: [
      {
        src: "/images/push-clips.jpg",
        alt: "Plastic push clips and fasteners",
        caption: "Plastic push clips & fasteners",
      },
      {
        src: "/images/cover-textured.jpg",
        alt: "Injection-moulded cover plate, textured",
        caption: "Cover plate, textured finish",
      },
      {
        src: "/images/cover-gloss.jpg",
        alt: "Injection-moulded cover plate, gloss finish",
        caption: "Cover plate, gloss finish",
      },
      {
        src: "/images/preforming-tool.jpg",
        alt: "Seal preforming tooling designed in-house",
        caption: "Seal preforming tooling",
      },
      {
        src: "/images/endcap-mould.jpg",
        alt: "End-cap mould designed in-house",
        caption: "End-cap mould",
      },
    ],
  },
  {
    eyebrow: "Injection & die-cast moulds",
    title: "Complete mould builds ready for trial.",
    body: "Plastic injection moulds and aluminium die-casting tools built, assembled and corrected in-house before dispatch.",
    images: [
      {
        src: "/images/plastic-mould.jpg",
        alt: "Complete plastic injection mould",
        caption: "Plastic injection mould, complete build",
      },
      {
        src: "/images/mould-halves.jpg",
        alt: "Injection mould core and cavity halves",
        caption: "Core and cavity halves",
      },
      {
        src: "/images/diecast-mould.jpg",
        alt: "Aluminium die-casting mould",
        caption: "Aluminium die-casting mould",
      },
      {
        src: "/images/diecast-with-part.jpg",
        alt: "Die-casting mould with cast part",
        caption: "Die-casting mould with cast part",
      },
    ],
  },
  {
    eyebrow: "Special-purpose machines",
    title: "SPMs built for weatherstrip and seal operations.",
    body: "Notching and punching machines engineered around your seal geometry and cycle-time targets.",
    images: [
      {
        src: "/images/notching-spm.jpg",
        alt: "Weather-strip notching special purpose machine",
        caption: "Weather-strip notching SPM",
      },
      {
        src: "/images/punching-spm.jpg",
        alt: "Seal punching special purpose machine",
        caption: "Seal punching SPM",
      },
    ],
  },
] as const;

export const stats = [
  { value: "59", label: "checks on the design checklist before steel is cut" },
  { value: "260 T", label: "largest in-house moulding machine" },
  { value: "3", label: "VMCs in-house, fourth being added" },
  { value: "5", label: "injection moulding machines, 80 to 260 T" },
] as const;

export const about = {
  eyebrow: "About us",
  title: "One roof. From part design to moulded component.",
  paragraphs: [
    "AVRO Engineers & Technocrafts is an ISO 9001:2015 certified tool room and injection moulding unit at Binola Industrial Area, Haryana, in the Gurugram–Manesar manufacturing belt of Delhi NCR.",
    "We design and build precision plastic injection moulds, rubber extrusion dies, special purpose machines and checking / drilling fixtures, and we mould production parts on our own machines. One vendor answers for design, tool build and moulded supply.",
    "Our work centres on automotive sealing systems: door-seal clip moulds, glass-run-channel joint moulds, and extrusion dies for hood, door and tailgate seals.",
  ],
  callout:
    "A well-established, trusted supplier of weatherstrip sealing tooling, plastic moulds and moulded plastic components.",
};

export const capabilities = [
  {
    title: "Injection Mould Design",
    body: "3D mould design in CATIA V5 with mould-flow simulation and DFM review. 2-plate, 3-plate, hot-runner, lifter and slider tools.",
  },
  {
    title: "Mould Manufacturing",
    body: "In-house VMC machining, EDM, grinding, polishing and assembly, with documented design checklists and plan-vs-actual tracking.",
  },
  {
    title: "Injection Moulding",
    body: "Production moulding on five machines from 80 to 260 tons, running engineering plastics such as PA46, PA66 and POM.",
  },
  {
    title: "Rubber Extrusion Dies",
    body: "Extrusion dies for EPDM automotive seals: hood seals, door seals and tailgate seals, engineered for balanced flow.",
  },
  {
    title: "SPM & Fixtures",
    body: "Special purpose machines, clip drilling fixtures and checking fixtures designed around your part and cycle-time targets.",
  },
  {
    title: "Scanning & Reverse Engineering",
    body: "3D scanning and product design for joints, inserts and legacy parts, plus laser engraving for tool and part marking.",
  },
] as const;

export const engagement =
  "Typical engagement: part data / sample → DFM & quotation → design approval → machining on a weekly time plan → T0 trial → corrections → dispatch.";

export const machining = [
  { item: "Vertical machining centres (VMC)", value: "3" },
  { item: "Die-sinking EDM, ZNC 300", value: "1" },
  { item: "Milling machines", value: "in-house" },
  { item: "Surface grinders", value: "2" },
  { item: "Tapping machine", value: "1" },
  { item: "Laser marking / engraving", value: "1" },
  { item: "Grinding, polishing & assembly", value: "in-house" },
] as const;

export const moulding = [
  { item: "Injection moulding machines, 80 to 260 T", value: "5" },
  { item: "Rubber transfer moulding machine", value: "1" },
  { item: "Mould trial facility, T0 and correction", value: "in-house" },
  { item: "Materials run: PA46, PA66, POM, PP", value: "" },
] as const;

export const plantUtilities = [
  { value: "5 T", label: "EOT crane over the tool room and moulding shop" },
  { value: "63 kVA", label: "Diesel generator set keeps machines running" },
  { value: "Compressor", label: "Shop air line for machining and moulding" },
] as const;

export const engineering = [
  {
    title: "Design discipline",
    body: "Every mould passes a documented 59-point design checklist covering parting lines, ejection, cooling, venting and tool-life rules.",
  },
  {
    title: "DFM & flow simulation",
    body: "Mould-flow checks and DFM reviews flag filling, weld-line and warpage risks before manufacturing begins.",
  },
  {
    title: "Transparent project tracking",
    body: "Each project ships with a week-wise, plan-vs-actual time plan, so you know what is running and when your tool reaches T0.",
  },
  {
    title: "Tool life by design",
    body: "Lifters sized for life, generous wall sections, chamfered plate edges and serviceable insert construction as standard.",
  },
] as const;

export const screenToSteel = [
  {
    title: "Lifters & sliders, sized for life",
    body: "Side actions and serviceable inserts engineered for long tool life, not just first article.",
  },
  {
    title: "Cooling & venting planned in 3D",
    body: "Channels, vents and ejection laid out in the model before steel is cut.",
  },
  {
    title: "Checklist-approved release",
    body: "Our 59-point design checklist gates every tool before machining begins.",
  },
] as const;

export const programs = [
  "Door-seal clip moulds in PA46 / PA66 for a global Tier-1 sealing manufacturer",
  "Glass-run-channel joint moulds, LH/RH mirror pairs, for a new Indian OEM vehicle program",
  "Rubber extrusion dies for hood, door and tailgate seals",
  "Clip pitch drilling fixtures for seal assemblies",
  "3D scanning & product design for joint and insert development",
] as const;

export const confidentiality =
  "Confidentiality first: customer names, drawings and part data stay under NDA. References on request.";

export const products = [
  {
    src: "/images/extrusion-dies.jpg",
    alt: "Wire-cut rubber extrusion dies",
    title: "Wire-cut rubber extrusion dies",
  },
  {
    src: "/images/corner-joint.jpg",
    alt: "Moulded corner joint on extruded seal",
    title: "Moulded corner joint on extruded seal",
  },
  {
    src: "/images/cover-textured.jpg",
    alt: "Injection-moulded cover plate, textured",
    title: "Injection-moulded cover plate, textured",
  },
  {
    src: "/images/cover-gloss.jpg",
    alt: "Injection-moulded cover plate, gloss finish",
    title: "Injection-moulded cover plate, gloss finish",
  },
  {
    src: "/images/push-clips.jpg",
    alt: "Plastic push clips and fasteners",
    title: "Plastic push clips & fasteners",
  },
  {
    src: "/images/epdm-profiles.jpg",
    alt: "EPDM sealing profiles",
    title: "EPDM sealing profiles",
  },
  {
    src: "/images/preforming-tool.jpg",
    alt: "Seal preforming tooling designed in-house",
    title: "Seal preforming tooling, designed in-house",
  },
  {
    src: "/images/endcap-mould.jpg",
    alt: "End-cap mould designed in-house",
    title: "End-cap mould, designed in-house",
  },
] as const;

export const toolBuilds = [
  {
    src: "/images/plastic-mould.jpg",
    alt: "Complete plastic injection mould",
    title: "Plastic injection mould, complete build",
  },
  {
    src: "/images/mould-halves.jpg",
    alt: "Injection mould core and cavity halves",
    title: "Injection mould, core and cavity halves",
  },
  {
    src: "/images/diecast-mould.jpg",
    alt: "Aluminium die-casting mould",
    title: "Aluminium die-casting mould",
  },
  {
    src: "/images/diecast-with-part.jpg",
    alt: "Die-casting mould with cast part",
    title: "Die-casting mould with cast part",
  },
  {
    src: "/images/notching-spm.jpg",
    alt: "Weather-strip notching special purpose machine",
    title: "Weather-strip notching SPM, built in-house",
  },
  {
    src: "/images/punching-spm.jpg",
    alt: "Seal punching special purpose machine",
    title: "Seal punching SPM, built in-house",
  },
] as const;

export const qualityCards = [
  {
    title: "Certified system",
    body: "ISO 9001:2015 certified quality management across design, machining and moulding, with documented formats and revisions.",
  },
  {
    title: "Checked at every step",
    body: "Design checklists before release, in-process inspection, and T0 trial reports with correction loops until sign-off.",
  },
  {
    title: "Promises kept visible",
    body: "Week-wise time plans shared upfront and tracked against actuals, so delivery commitments stay honest.",
  },
] as const;

export const processSteps = [
  {
    n: "1",
    title: "Design",
    body: "DFM, flow simulation and checklist-approved 3D design.",
  },
  {
    n: "2",
    title: "Build",
    body: "Machining, EDM, polishing and assembly on a tracked plan.",
  },
  {
    n: "3",
    title: "Trial",
    body: "T0 trials in-house, correction loops until sign-off.",
  },
  {
    n: "4",
    title: "Supply",
    body: "Production moulding from 80 to 260 T, dispatch on schedule.",
  },
] as const;

export const whyStay =
  "Why customers stay: straight answers on feasibility and cost, designs that respect tool life, one accountable team. Most of our work is repeat business.";
