/* =====================================================================
   NEWS PAGE
   To add a post: copy one { ... } block, paste it at the TOP of the
   list, and edit it. Posts are sorted by "date" automatically.
   - date:  "YYYY-MM" (e.g. "2026-07") or just "YYYY" if no month
   - tag:   Paper, Award, Grant, Talk, Defense, Welcome, Milestone, Feature
   - image, imageAlt, credit: optional (leave out or use "")
   - link:  optional { label: "...", href: "..." }
   Good topics: new papers, student defenses and graduations,
   conference talks, awards, new grants and new members.
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.news = {
  intro: "New papers, awards, grants and milestones from the lab, newest first.",

  posts: [
    {
      date: "2026-07",
      tag: "Paper",
      title: "New Study on Shielding Targets from Shock",
      text: "Sabal Panthee, Prabesh Ojha and Dr. Jiang show how the gap between a protective armor and its target changes the shock that reaches the target in ceramic–polymer–metal systems. The work, with collaborators at ERDC and UNLV, appears in the Journal of Composites Science.",
      image: "assets/images/news/fig_shock_gap_model.png",
      imageAlt: "Impactor, layered armor, gap and protected target",
      credit: "Figure 1 from S. Panthee, P. Ojha, H. Zhang, A. M. Rajendran, M. K. Shukla, S. L. Larson, S. Jiang, J. Compos. Sci. 10(7), 366 (2026), [doi:10.3390/jcs10070366](https://doi.org/10.3390/jcs10070366). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for web.",
      link: { label: "Read the paper", href: "https://doi.org/10.3390/jcs10070366" }
    },
    {
      date: "2026-04",
      tag: "Paper",
      title: "How Hot Spots Form in Shocked Explosive Crystals",
      text: "Dr. Jiang joins researchers from Lawrence Livermore National Laboratory, Los Alamos National Laboratory and the University of Missouri to study hot spot formation at grain boundaries in shock-compressed TATB. Published in The Journal of Physical Chemistry C.",
      link: { label: "Read the paper", href: "https://doi.org/10.1021/acs.jpcc.6c00496" }
    },
    {
      date: "2025-02",
      tag: "Paper",
      title: "Quartz Responds Differently to Shock in Different Directions",
      text: "A new atomistic study maps how oriented α-quartz single crystals respond to shock compression, with implications for sand, soils and regolith. Published in Materials Today Communications.",
      link: { label: "Read the paper", href: "https://doi.org/10.1016/j.mtcomm.2025.111902" }
    },
    {
      date: "2025-01",
      tag: "Grant",
      title: "NSF EPSCoR Fellowship Project Begins",
      text: "Dr. Jiang's three-year NSF project, \"Mechanical Testing and Modeling of Sustainable Moon-to-Mars Construction Materials Made from Planetary Regolith,\" is underway and runs through December 2027.",
      link: { label: "NSF award 2429027", href: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2429027" }
    },
    {
      date: "2024-12",
      tag: "Award",
      title: "Dr. Jiang Named NSF EPSCoR Research Fellow",
      text: "Dr. Jiang is one of three University of Mississippi faculty awarded NSF EPSCoR Research Fellowships in 2024, the first time the university has received three in one year. He will work with NASA Marshall Space Flight Center on 3D-printable construction materials made from lunar and Martian regolith.",
      link: { label: "Ole Miss News", href: "https://olemiss.edu/news/2024/12/epscor-rii-awards-24/index.html" }
    },
    {
      date: "2024-11",
      tag: "Paper",
      title: "Stronger Printed Parts from Better Sintering",
      text: "Work with NASA Marshall shows how heating rate and sintering temperature control the strength of sintered Ti/Al nanoparticle chains. Published in the Journal of Physics D: Applied Physics.",
      link: { label: "Read the paper", href: "https://doi.org/10.1088/1361-6463/ad8892" }
    },
    {
      date: "2023",
      tag: "Milestone",
      title: "Promotion to Associate Professor",
      text: "Dr. Jiang is promoted to Associate Professor of Mechanical Engineering."
    },
    {
      date: "2021-05",
      tag: "Feature",
      title: "From UM to the Moon and Mars",
      text: "Ole Miss News features the lab's NASA-funded research on building structures in space, including titanium alloys, simulated lunar regolith and wave propagation in silica.",
      link: { label: "Ole Miss News", href: "https://web20.olemiss.edu/news/wordpress/?p=105054" }
    },
    {
      date: "2018-10",
      tag: "Feature",
      title: "UM Scientists Further NASA's Mission to Mars",
      text: "Ole Miss News profiles Dr. Jiang's NASA EPSCoR project on atomic-level sintering during in-space additive manufacturing, and the student team behind it.",
      link: { label: "Ole Miss News", href: "https://web20.olemiss.edu/news/wordpress/?p=83102" }
    },
    {
      date: "2016",
      tag: "Milestone",
      title: "Dr. Jiang Joins Ole Miss",
      text: "Dr. Jiang joins the Department of Mechanical Engineering as an assistant professor.",
      link: { label: "Ole Miss News", href: "https://web20.olemiss.edu/news/wordpress/?p=66397" }
    }
  ]
};
