/* =====================================================================
   PEOPLE PAGE
   To add a member: copy one { ... } block inside "members", paste it
   below, and change the values. To remove: delete the whole block.
   "photo" is optional. Leave it as "" and the site shows initials.
   Square photos (600 x 600 px) go in assets/images/people/.
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.people = {
  intro: "Meet the CMML team: our principal investigator, graduate and undergraduate researchers, alumni and collaborators.",

  groupPhoto: {
    image: "assets/images/people/placeholder_group_photo.png",
    alt: "CMML group photo"
  },

  pi: {
    name: "Dr. Shan Jiang",
    title: "Associate Professor and Assistant Chair, Department of Mechanical Engineering",
    photo: "assets/images/people/jiang.jpg",
    email: "jiang@olemiss.edu",
    phone: "662-915-5808",
    office: "201B Carrier Hall",
    links: [
      { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=nDGKzOIAAAAJ&view_op=list_works&sortby=pubdate" },
      { label: "University profile", href: "https://olemiss.edu/profiles/jiang" }
    ],
    biography: [
      "Dr. Shan Jiang is an Associate Professor and the Assistant Chair of Mechanical Engineering at the University of Mississippi, where he directs the Computational Mechanics and Materials Lab. He joined the faculty in 2016 and was promoted to associate professor in 2023.",
      "Before coming to Ole Miss, Dr. Jiang was a postdoctoral research fellow (2014–2016) in the Sewell and Thompson theoretical chemistry groups at the University of Missouri. He holds a Ph.D. in civil engineering from the University of Missouri (2014) and a Ph.D. in computational mechanics from Dalian University of Technology (2013), earned through a dual-Ph.D. program.",
      "His research combines multiscale modeling with high-performance computing to understand materials and structures under extreme conditions and in advanced manufacturing. The work has been funded by the NSF, NASA and the U.S. Army Corps of Engineers. In 2024 he was named an NSF EPSCoR Research Fellow to work with NASA Marshall Space Flight Center on 3D-printable construction materials made from lunar and Martian regolith."
    ],
    education: [
      "Ph.D., Civil Engineering, University of Missouri–Columbia, 2014",
      "Ph.D., Computational Mechanics (dual-Ph.D. program), Dalian University of Technology, 2013",
      "M.E., Computational Mechanics, Dalian University of Technology, 2009",
      "B.E., Engineering Mechanics, Dalian University of Technology, 2007"
    ],
    appointments: [
      "Assistant Chair, Mechanical Engineering, University of Mississippi",
      "Associate Professor, Mechanical Engineering, University of Mississippi, 2023–present",
      "Assistant Professor, Mechanical Engineering, University of Mississippi, 2016–2023",
      "Postdoctoral Research Fellow, Department of Chemistry, University of Missouri, 2014–2016"
    ],
    interests: [
      "Mechanics of materials and structures",
      "Multiscale modeling and simulation",
      "Thermo-mechanical response of materials and structures to extreme loading",
      "In-space additive manufacturing and construction",
      "High-performance computing for simulation-based engineering science"
    ],
    teaching: "Courses have included Statics, Engineering Graphics Fundamentals, Numerical Engineering Design and Analysis, and Mechanical Behavior of Engineering Materials."
  },

  /* Current members. Optional extras: scholar: "url", linkedin: "url" */
  members: [
    {
      name: "Sabal Panthee",
      role: "Ph.D. Student, Mechanical Engineering",
      focus: "Shock transmission in layered protective systems",
      email: "spanthee@go.olemiss.edu",
      photo: ""
    },
    {
      name: "Prabesh Ojha",
      role: "M.S. Student, Mechanical Engineering",
      focus: "Fivefold twinned nanowires",
      email: "pojha@go.olemiss.edu",
      photo: ""
    },
    {
      name: "Andew Smith",
      role: "M.S. Student, Mechanical Engineering",
      focus: "Mechanical properties of lunar regolith–cement composites",
      email: "Ahsmith5@go.olemiss.edu",
      photo: ""
    },
    {
      name: "Mohammed Zohaer Fardiaz",
      role: "Undergraduate Researcher",
      focus: "Polymer–clay systems",
      email: "mfardiaz@go.olemiss.edu",
      photo: ""
    }
  ],

  /* Alumni. Leave "now" as "" if the current position is unknown. */
  alumni: [
    { name: "Huadian Zhang", degree: "Ph.D., Mechanical Engineering", work: "Ti/Al nanoparticle sintering for additive manufacturing; shock response of α-quartz", now: "Center for Materials and Structures, University of Nevada, Las Vegas" },
    { name: "Jungmin Jeon", degree: "M.S., Mechanical Engineering", work: "Molecular dynamics of laser sintering of metal nanoparticles", now: "" },
    { name: "Ronald Smith", degree: "B.S., Civil Engineering", work: "Ti/Al core–shell nanoparticle melting (NASA EPSCoR)", now: "" },
    { name: "Ellie Dickens", degree: "B.S., Mechanical Engineering", work: "Titanium nanowire simulations; NASA Marshall co-op", now: "" },
    { name: "Katelyn Franklin", degree: "B.S., Mechanical Engineering", work: "Bimetallic nanoparticle heating and cooling simulations", now: "" },
    { name: "Abigail Hughes", degree: "B.S., Mechanical Engineering", work: "Parallel molecular dynamics simulations of alloy particles", now: "" }
  ],

  collaborators: [
    { names: "Arunachalam M. Rajendran", institution: "University of Nevada, Las Vegas (formerly Chair of Mechanical Engineering, University of Mississippi)" },
    { names: "Sasan Nouranian, Alexander M. Lopez", institution: "Chemical Engineering, University of Mississippi" },
    { names: "Hunain Alkhateb, Ahmed Al-Ostaz", institution: "Civil Engineering, University of Mississippi" },
    { names: "Yiwei Han", institution: "Mechanical Engineering, University of Mississippi" },
    { names: "Manoj K. Shukla, Steven L. Larson", institution: "Environmental Laboratory, U.S. Army Engineer Research and Development Center (ERDC)" },
    { names: "Michael R. Fiske, Jennifer E. Edmunson", institution: "NASA Marshall Space Flight Center" },
    { names: "Thomas D. Sewell, Zhen Chen", institution: "University of Missouri" },
    { names: "Matthew P. Kroonblawd", institution: "Lawrence Livermore National Laboratory" },
    { names: "Edward M. Kober, Nithin Mathew", institution: "Los Alamos National Laboratory" }
  ]
};
