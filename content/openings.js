/* =====================================================================
   OPENINGS PAGE
   Change "status" to update a position. Set open: false to show it
   as closed (grey badge) instead of deleting it.
   Text formatting: **bold**  *italic*  [link text](url)
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.openings = {
  intro: "CMML welcomes curious, motivated people who want to use computation to solve real engineering problems. Undergraduates need no prior simulation experience. Graduate applicants should be ready to learn quickly and work independently.",

  positions: [
    {
      title: "Ph.D. Students",
      status: "Open for Fall/Spring 2027",
      open: true,
      text: "We expect to admit a few Ph.D. students in Mechanical Engineering, supported as graduate research assistants with a stipend and tuition support. Projects may include:",
      list: [
        "Shock and impact response of ceramics, composites and protective systems",
        "Development of the material point method and other multiscale methods",
        "Modeling of regolith-based construction materials for the Moon and Mars"
      ],
      backgroundTitle: "Preferred background",
      background: [
        "B.S. or M.S. in mechanical, civil or aerospace engineering, engineering mechanics, materials science or physics",
        "Coursework in solid mechanics, continuum mechanics or numerical methods",
        "Programming in C++, Fortran or Python, and comfort working in Linux",
        "Experience with molecular dynamics (LAMMPS), finite element or particle methods, or HPC is a plus"
      ]
    },
    {
      title: "M.S. Students",
      status: "Open",
      open: true,
      text: "Thesis-based M.S. students join one of the lab's funded projects. Strong M.S. students are encouraged to continue to the Ph.D."
    },
    {
      title: "Undergraduate Researchers",
      status: "Open year-round",
      open: true,
      text: "Undergraduates in mechanical, civil, chemical and aerospace engineering are welcome. More than 15 undergraduates have trained in the lab, and several have worked on NASA-funded projects or interned at NASA Marshall Space Flight Center. Students learn to run and analyze simulations and can earn research credit, or paid positions when funding allows."
    },
    {
      title: "Postdoctoral Researchers and Visiting Scholars",
      status: "Inquiries welcome",
      open: true,
      text: "We welcome inquiries from researchers experienced in computational mechanics, molecular dynamics or particle methods, especially those who bring their own fellowship or visiting-scholar funding."
    }
  ],

  howToApply: [
    "Email Dr. Jiang at [jiang@olemiss.edu](mailto:jiang@olemiss.edu) with the subject line **\"CMML Prospective [Ph.D./M.S./Undergraduate/Postdoc] – [Your Name]\"**.",
    "Attach a CV, unofficial transcripts and a one-page statement on your research interests and why CMML is a good fit. Postdoctoral applicants should also attach two representative papers.",
    "Graduate applicants must also apply to the Mechanical Engineering program through the [University of Mississippi Graduate School](https://gradschool.olemiss.edu). Questions about admission can go to the department's graduate program coordinator, listed on the [Mechanical Engineering academics page](https://olemiss.edu/departments/engineering/mechanical-engineering/academics/)."
  ],

  note: "Because of the volume of email, Dr. Jiang may not reply to every inquiry. Applicants whose background fits a current opening will be contacted for an interview."
};
