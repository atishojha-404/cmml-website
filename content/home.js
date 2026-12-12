/* =====================================================================
   HOME PAGE
   Text formatting: **bold**  *italic*  [link text](url)
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.home = {
  hero: {
    eyebrow: "University of Mississippi · Mechanical Engineering",
    title: "Computational Mechanics and Materials Lab",
    subtitle: "From atoms to structures: simulating materials for extreme environments, advanced manufacturing and space exploration.",
    image: "assets/images/hero_banner.png",
    imageAlt: "Abstract banner of atoms, particles and a layered structure carrying a stress wave",
    buttons: [
      { label: "Explore Our Research", href: "research.html" },
      { label: "Join the Lab", href: "openings.html" }
    ]
  },

  welcome: {
    title: "Welcome to CMML",
    paragraphs: [
      "The Computational Mechanics and Materials Lab (CMML) is a research group in the Department of Mechanical Engineering at the University of Mississippi, led by Dr. Shan Jiang. We develop multiscale simulation methods that predict how engineering materials deform, fail and transform under shock, impact, heat and manufacturing processes.",
      "Our models connect the physics of atoms to the performance of real components. Molecular dynamics captures behavior at the nanoscale. Coarse-grained and particle-based continuum methods, such as the material point method, carry that physics up to engineering scales. Our research has been supported by the National Science Foundation, NASA and the U.S. Army Corps of Engineers."
    ]
  },

  /* Counter band ("CMML at a glance"). Numbers count up when scrolled into view.
     Each item uses EITHER
       count: "..."  = counted automatically from the content files:
                       "publications", "members", "alumni",
                       "collaborators", "researchThrusts"
       value: 25     = a number you type yourself (e.g. h-index, citations)
     suffix: "+" (optional) is added after the number, e.g. 25+
     Delete the whole "stats" block to hide the section.             */
  stats: {
    eyebrow: "CMML at a glance",
    title: "Modeling Materials Across Every Scale",
    text: "We bring molecular dynamics, particle methods and high-performance computing together to answer practical questions about materials in extreme environments, from atoms to engineering structures.",
    items: [
      { label: "Publications", count: "publications" },
      { label: "Research Thrusts", count: "researchThrusts" },
      { label: "Current Members", count: "members" },
      { label: "Graduated Students", count: "alumni" },
      { label: "Collaborating Groups", count: "collaborators" }
    ]
  },

  /* "What we do" cards. "credit" is shown under the image when present. */
  cards: [
    {
      title: "Materials Under Extreme Loading",
      text: "Shock and impact response of ceramics, layered composites, protective systems and energetic crystals.",
      image: "assets/images/research/fig_plate_impact_model.png",
      imageAlt: "Finite element model of a plate impact on layered armor",
      credit: "Fig. 2, Zhang et al., J. Compos. Sci. 8, 159 (2024), CC BY 4.0",
      href: "research.html#extreme-loading"
    },
    {
      title: "Multiscale Simulation Methods",
      text: "New methods that link molecular dynamics, coarse-grained models and the material point method.",
      image: "assets/images/research/diagram_multiscale_framework.png",
      imageAlt: "Diagram linking atomistic, mesoscale and continuum simulations to applications",
      href: "research.html#multiscale-methods"
    },
    {
      title: "Additive and In-Space Manufacturing",
      text: "Sintering of metal nanoparticles, and construction materials made from lunar and Martian regolith.",
      image: "assets/images/research/fig_sintering_TiAl_nanoparticles.png",
      imageAlt: "Snapshots of Ti–Al nanoparticles sintering as temperature rises",
      credit: "Fig. 11, Zhang et al., J. Compos. Sci. 6, 126 (2022), CC BY 4.0",
      href: "research.html#additive-manufacturing"
    },
    {
      title: "High-Performance Computing",
      text: "Large parallel simulations that make engineering-scale predictions possible.",
      image: "assets/images/facilities/placeholder_hpc.png",
      imageAlt: "High-performance computing cluster",
      href: "facilities.html#hpc"
    }
  ],

  joinUs: {
    title: "Join Us",
    text: "We are recruiting motivated Ph.D., M.S. and undergraduate researchers. See Openings for current positions and how to apply.",
    button: { label: "See Openings", href: "openings.html" }
  },

  /* How many of the newest News items to show on the home page (0 hides the section). */
  latestNewsCount: 3
};
