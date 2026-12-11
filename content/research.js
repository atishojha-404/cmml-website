/* =====================================================================
   RESEARCH PAGE
   Each "thrust" is one research area. "id" is used in links
   (research.html#id) so keep it short, lowercase, with dashes.
   If you add/remove a thrust, also update the Research drop-down
   in content/site.js.
   Text formatting: **bold**  *italic*  [link text](url)
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.research = {
  intro: "CMML builds computational tools that follow materials across scales, from individual atoms to engineering components, and uses them to answer practical questions. How does a protective layer stop a shock wave? How do metal powders fuse during 3D printing? Can lunar soil become a building material? Our work is organized into four connected research thrusts.",

  thrusts: [
    {
      id: "extreme-loading",
      title: "Materials and Structures Under Extreme Loading",
      summary: "Shock waves and high-speed impacts push materials far beyond everyday limits, compressing, heating and fracturing them within billionths of a second. We model these events to understand how damage begins and spreads, and to guide the design of materials that resist it.",
      image: "assets/images/research/fig_plate_impact_model.png",
      imageAlt: "Finite element model of a plate impact on layered armor",
      caption: "Finite element model of a plate impact on a layered ceramic–polymer–metal armor protecting a target.",
      credit: "Figure 2 from H. Zhang, A. M. Rajendran, M. K. Shukla, S. Nouranian, A. Al-Ostaz, S. L. Larson, S. Jiang, J. Compos. Sci. 8(5), 159 (2024), [doi:10.3390/jcs8050159](https://doi.org/10.3390/jcs8050159). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for web.",
      topics: [
        "Direction-dependent shock response and failure of α-quartz, a main component of sand, soils and regolith",
        "Shock transmission through layered ceramic–polymer–metal protective systems",
        "Impact response of polymer and fiber-reinforced composites",
        "Hot spot formation and fracture in energetic molecular crystals such as TATB and β-HMX"
      ],
      papers: [
        { text: "Panthee et al., J. Compos. Sci. (2026)", doi: "10.3390/jcs10070366" },
        { text: "Zhang et al., Materials Today Communications (2025)", doi: "10.1016/j.mtcomm.2025.111902" },
        { text: "Kroonblawd et al., J. Phys. Chem. C (2026)", doi: "10.1021/acs.jpcc.6c00496" }
      ],
      sponsor: "U.S. Army Corps of Engineers, through the Engineer Research and Development Center (ERDC) in Vicksburg, Mississippi."
    },
    {
      id: "multiscale-methods",
      title: "Multiscale and Particle-Based Simulation Methods",
      summary: "No single simulation method works at every scale. Molecular dynamics resolves atoms but cannot reach the size of a real part; continuum methods reach engineering scales but need material models as input. We develop methods that connect the two.",
      image: "assets/images/research/diagram_multiscale_framework.png",
      imageAlt: "Diagram linking atomistic, mesoscale and continuum simulations to applications",
      caption: "How CMML connects atomistic, mesoscale and continuum simulations to engineering applications.",
      credit: "",
      wideImage: true,
      topics: [
        "The material point method (MPM) and generalized interpolation MPM (GIMP), including noise control for shock simulations",
        "Concurrent and hierarchical coupling of molecular dynamics, coarse-grained models, dissipative particle dynamics and MPM",
        "Fluid–structure interaction with full thermal coupling",
        "Particle-based methods for micro- and mesoscale flows"
      ],
      papers: [
        { text: "Zhang et al., Computational Particle Mechanics (2023)", doi: "10.1007/s40571-023-00590-1" },
        { text: "Su et al., Computational Particle Mechanics (2020)", doi: "10.1007/s40571-019-00261-0" },
        { text: "Jiang et al., Computer Methods in Applied Mechanics and Engineering (2015)", doi: "10.1016/j.cma.2015.08.009" }
      ],
      sponsor: ""
    },
    {
      id: "additive-manufacturing",
      title: "Additive Manufacturing and In-Space Construction",
      summary: "NASA's plans for the Moon and Mars depend on building with materials found in space, because hauling construction materials from Earth is impractical. We simulate the processes that turn metal powders and planetary soil into solid, reliable parts.",
      image: "assets/images/research/fig_sintering_TiAl_nanoparticles.png",
      imageAlt: "Snapshots of Ti–Al nanoparticles sintering as temperature rises",
      caption: "Atomic configurations of stacked Ti–Al core–shell nanoparticles as they sinter and melt during heating.",
      credit: "Figure 11 from H. Zhang, Y. Su, Y. Han, S. Jiang, J. Compos. Sci. 6(5), 126 (2022), [doi:10.3390/jcs6050126](https://doi.org/10.3390/jcs6050126). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for web.",
      topics: [
        "Atomic-scale sintering and melting of titanium, aluminum and Ti/Al core–shell nanoparticles during laser additive manufacturing",
        "Mechanical testing and modeling of construction materials made from lunar and Martian regolith and their simulants",
        "Ionic liquids for recovering metals from Martian regolith",
        "Simulation and machine learning to identify binder–regolith mixtures that survive extreme temperature swings"
      ],
      papers: [
        { text: "Zhang et al., J. Phys. D: Appl. Phys. (2025)", doi: "10.1088/1361-6463/ad8892" },
        { text: "Zhang et al., J. Compos. Sci. (2022)", doi: "10.3390/jcs6050126" },
        { text: "Asiaee et al., J. Mol. Liq. (2020)", doi: "10.1016/j.molliq.2020.114208" }
      ],
      sponsor: "NASA EPSCoR, the NSF EPSCoR Research Fellowship program and NASA Marshall Space Flight Center."
    },
    {
      id: "nanostructured-materials",
      title: "Nanostructured and Composite Materials",
      summary: "Small-scale structure often controls the properties of advanced materials. We study how defects, interfaces and fillers change strength and heat transport.",
      image: "assets/images/research/fig_TiAl_core_shell.png",
      imageAlt: "Cross-sections of three Ti–Al core–shell nanoparticles",
      caption: "Ti–Al core–shell nanoparticle models with titanium core fractions of 3%, 12% and 30%.",
      credit: "Figure 1 from H. Zhang, Y. Su, Y. Han, S. Jiang, J. Compos. Sci. 6(5), 126 (2022), [doi:10.3390/jcs6050126](https://doi.org/10.3390/jcs6050126). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for web.",
      wideImage: true,
      topics: [
        "Thermal conductivity of polymer/graphene nanocomposites",
        "Deformation of metal nanowires and nanoparticle chains",
        "Effects of voids and grain boundaries on mechanical failure"
      ],
      papers: [
        { text: "Mansourian-Tabaei et al., Polymer Composites (2023)", doi: "10.1002/pc.27645" },
        { text: "Jia et al., Modelling Simul. Mater. Sci. Eng. (2024)", doi: "10.1088/1361-651x/ad1cd0" },
        { text: "Su et al., Computational Particle Mechanics (2019)", doi: "10.1007/s40571-018-0205-8" }
      ],
      sponsor: ""
    }
  ],

  toolbox: [
    { scale: "Atomistic", tools: "Molecular dynamics with LAMMPS, using a range of interatomic potentials" },
    { scale: "Mesoscale", tools: "Coarse-grained molecular dynamics, dissipative particle dynamics, smoothed particle hydrodynamics" },
    { scale: "Continuum", tools: "Material point method, generalized interpolation MPM, finite element analysis" },
    { scale: "Data and design", tools: "Response surface methods and machine learning for materials design" },
    { scale: "Computing", tools: "Parallel simulations on campus and national high-performance computing clusters" }
  ]
};
