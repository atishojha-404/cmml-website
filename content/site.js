/* =====================================================================
   SITE-WIDE SETTINGS  (lab name, menu, contact info, sponsors, footer)
   ---------------------------------------------------------------------
   Edit the text between the quotes. Keep the commas and brackets.
   Text can use simple formatting:
     **bold**      *italic*      [link text](https://example.com)
   See README.md for a full editing guide.
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.site = {
  labShortName: "CMML",
  labName: "Computational Mechanics and Materials Lab",
  department: "Department of Mechanical Engineering",
  departmentUrl: "https://olemiss.edu/departments/engineering/mechanical-engineering/",
  university: "University of Mississippi",
  universityUrl: "https://olemiss.edu",

  /* Welcome pop-up shown when someone opens the website.
       enabled: true  = show it,  false = turn it off
       showOn:  "visit" = once per visit (closing it keeps it closed while
                          they click around; it returns next time they come)
                "page"  = on every page they open                      */
  welcome: {
    enabled: true,
    showOn: "visit",
    eyebrow: "Welcome",
    title: "Welcome to CMML",
    text: [
      "The **Computational Mechanics and Materials Lab** at the University of Mississippi is a multiscale modeling and simulation lab led by **Dr. Shan Jiang**.",
      "We connect atoms, particles and structures to understand how materials behave under extreme loading, and to design new materials and manufacturing processes."
    ],
    button: { label: "Explore our research", href: "research.html" }
  },

  /* Top menu. "children" makes a drop-down. Remove a line to hide a page. */
  nav: [
    { label: "Home", href: "index.html" },
    { label: "People", href: "people.html" },
    {
      label: "Research", href: "research.html",
      children: [
        { label: "Extreme Loading", href: "research.html#extreme-loading" },
        { label: "Multiscale Methods", href: "research.html#multiscale-methods" },
        { label: "Additive & In-Space Manufacturing", href: "research.html#additive-manufacturing" },
        { label: "Nanostructured Materials", href: "research.html#nanostructured-materials" },
        { label: "Our Toolbox", href: "research.html#toolbox" }
      ]
    },
    { label: "Publications", href: "publications.html" },
    { label: "Facilities", href: "facilities.html" },
    { label: "News", href: "news.html" },
    { label: "Openings", href: "openings.html" }
  ],

  contact: {
    name: "Dr. Shan Jiang",
    title: "Associate Professor and Assistant Chair, Mechanical Engineering",
    office: "201B Carrier Hall",
    address: "University of Mississippi, University, MS 38677",
    email: "jiang@olemiss.edu",
    phone: "662-915-5808"
  },

  /* Logos shown in the "Supported by" strip on the Home page. */
  sponsors: [
    { name: "National Science Foundation", logo: "assets/images/sponsors/nsf.png", url: "https://www.nsf.gov" },
    { name: "NASA", logo: "assets/images/sponsors/nasa.png", url: "https://www.nasa.gov" },
    { name: "U.S. Army Corps of Engineers", logo: "assets/images/sponsors/usace.png", url: "https://www.erdc.usace.army.mil" }
  ],

  footerLinks: [
    { label: "Dr. Jiang on Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=nDGKzOIAAAAJ&view_op=list_works&sortby=pubdate" },
    { label: "Mechanical Engineering", href: "https://olemiss.edu/departments/engineering/mechanical-engineering/" },
    { label: "School of Engineering", href: "https://engineering.olemiss.edu" },
    { label: "Mississippi Center for Supercomputing Research", href: "https://olemiss.edu/departments/it/mcsr" }
  ]
};
