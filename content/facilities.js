/* =====================================================================
   FACILITIES PAGE
   Text formatting: **bold**  *italic*  [link text](url)
   ===================================================================== */
window.CMML = window.CMML || {};

CMML.facilities = {
  intro: "CMML is a computational lab: our main instruments are high-performance computers and simulation software. We also work closely with experimental partners on campus and at federal laboratories to test our predictions.",

  labSpace: {
    title: "Lab Space",
    image: "assets/images/facilities/placeholder_lab_space.png",
    imageAlt: "CMML lab workspace in Carrier Hall",
    text: "The lab is located in 126 E Carrier Hall, home of the Department of Mechanical Engineering. It has multiple student workstations and a shared meeting area."
  },

  hpc: {
    title: "High-Performance Computing",
    image: "assets/images/facilities/placeholder_hpc.png",
    imageAlt: "High-performance computing cluster",
    items: [
      "**[Mississippi Center for Supercomputing Research (MCSR)](https://olemiss.edu/departments/it/mcsr):** MCSR is based on the Ole Miss campus and has supported research computing in Mississippi since 1987. It provides free HPC accounts, GPU-enabled clusters, software environments and training to faculty and students at Mississippi's public universities. CMML uses MCSR for large parallel simulations."
    ]
  },

  software: [
    { purpose: "Molecular dynamics", software: "LAMMPS (open-source, parallel)" },
    { purpose: "Particle and continuum methods", software: "Abaqus" },
    { purpose: "Visualization and analysis", software: "OVITO, Python, MATLAB" },
    { purpose: "Programming and parallel computing", software: "Python, MPI, GPU computing" }
  ],

  collaborations: [
    "**U.S. Army Engineer Research and Development Center (ERDC), Vicksburg:** shock and impact research on protective materials and soil minerals",
    "**NASA Marshall Space Flight Center, Huntsville:** in-space manufacturing and regolith-based construction materials",
    "**University of Mississippi** colleagues in chemical, civil and mechanical engineering"
  ]
};
