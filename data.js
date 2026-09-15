// ============================================================================
// SITE CONTENT — edit this file to update the website. No HTML knowledge needed.
//
// This is the ONLY file you should need to touch for day-to-day updates
// (adding a paper, a talk, a job, etc). index.html reads this file and
// builds the page automatically — just save and refresh the browser.
//
// Rules:
//  - Keep the quotes around text.
//  - Put a comma after every entry except the last one in a list.
//  - To add a new item (e.g. a new paper), copy an existing block between
//    "{" and "}," and edit the copy — that avoids typos in the field names.
//  - Text fields marked "(HTML ok)" below may contain simple tags like
//    <a href="...">link text</a> if you want a clickable link inside them.
//    Everything else is plain text (no HTML needed).
// ============================================================================

const SITE_DATA = {

  profile: {
    name: "Amaya Dharmasiri",
    photo: "images/headshot.jpg",

    // Each string is one paragraph. (HTML ok, e.g. for links like <a href="...">Princeton Visual AI Lab</a>)
    bio: [
      "I am a 4th-year PhD student in the <a href=\"https://visualai.princeton.edu/\">Princeton Visual AI Lab</a>, advised by <a href=\"https://www.cs.princeton.edu/~olgarus/\">Dr. Olga Russakovsky</a>. My research lies at the intersection of Computer Vision and Machine Learning. I am broadly interested in building models and understanding data that leads to robust, responsible, and data-efficient AI.",
      "Before joining Princeton, I was a research assistant at <a href=\"https://mbzuai.ac.ae/\">Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)</a>, advised by <a href=\"https://salman-h-khan.github.io/\">Dr. Salman H. Khan</a> (MBZUAI) and <a href=\"https://scholar.google.com/citations?user=qYLOPxoAAAAJ&hl=en\">Dr. Sadeep Jayasumana</a> (Google Research). I received my Bachelor's degree in Electronics and Telecommunications Engineering from the <a href=\"https://uom.lk/\">University of Moratuwa</a>, Sri Lanka, where I completed my undergraduate thesis on learning representations for 3D point clouds and semantic manipulation of 3D point cloud objects, advised by <a href=\"https://ranga.staff.uom.lk/\">Dr. Ranga Rodrigo</a> and <a href=\"https://scholar.google.com/citations?user=V-YM7ecAAAAJ&hl=en\">Dr. Kanchana Thilakarathna</a>."
    ],

    interestsIntro: "I am excited about a range of problems at the intersections of Vision, Language, and Responsible AI, including:",
    interests: [
      "Challenges in data curation in scaling up AI models, and data selection in scaling down",
      "Analysis of data-centric mechanisms that lead to visual understanding and generalization",
      "Understanding and mitigating social biases perpetuated by large vision and language models"
    ],

    // Buttons under the bio, shown in this order.
    links: [
      { label: "Email", url: "mailto:amayadharmasiri@princeton.edu" },
      { label: "CV", url: "data/Amaya_Dharmasiri_CV.pdf" },
      { label: "Google Scholar", url: "https://scholar.google.ch/citations?user=a1MvT1AAAAAJ&hl=en" },
      { label: "X", url: "https://twitter.com/Amaya_Dharmasir" },
      { label: "Github", url: "https://github.com/theamaya" }
    ]
  },

  // Newest first. To add a new paper, copy one of these blocks and edit it.
  research: [
    {
      title: "CoMet: Context and Multiplicity Decomposition for Multimodal Uncertainty Estimation",
      authors: ["Sanghyuk Chun", "William Yang", "Amaya Dharmasiri", "Olga Russakovsky"],
      venue: "Arxiv Preprint",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2606.32012" }
      ]
    },
    {
      title: "Bias at the End of the Score",
      authors: ["Salma Abdel Magid", "Grace Guo", "Esin Tureci", "Amaya Dharmasiri", "Vikram V. Ramaswamy", "Hanspeter Pfister", "Olga Russakovsky"],
      venue: "CVPR 2026",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2604.13305" }
      ]
    },
    {
      title: "Presenting Large Language Models as Companions Affects What Mental Capacities People Attribute to Them",
      authors: ["Allison Chen", "Sunnie S. Y. Kim", "Angel Franyutti", "Amaya Dharmasiri", "Kushin Mukherjee", "Olga Russakovsky", "Judith E. Fan"],
      venue: "CHI 2026",
      links: [
        { label: "Paper", url: "https://dl.acm.org/doi/10.1145/3772318.3791049" }
      ]
    },
    {
      title: "The Impact of Coreset Selection on Spurious Correlations and Group Robustness",
      // Your own name in this list is automatically highlighted — just spell it exactly as in profile.name.
      authors: ["Amaya Dharmasiri", "William Yang", "Polina Kirichenko", "Lydia Liu", "Olga Russakovsky"],
      venue: "NeurIPS 2025",
      links: [
        { label: "Paper", url: "https://openreview.net/pdf?id=t7QJDaQsrI" },
        { label: "Project Page", url: "https://github.com/princetonvisualai/Robustness-impacts-of-coreset-selection" }
      ]
    },
    {
      title: "Portraying Large Language Models as Machines, Tools, or Companions Affects What Mental Capacities Humans Attribute to Them",
      authors: ["Allison Chen", "Sunnie SY Kim", "Amaya Dharmasiri", "Olga Russakovsky", "Judith E Fan"],
      venue: "CHI 2025, CogSci 2025",
      links: [
        { label: "Paper", url: "https://dl.acm.org/doi/full/10.1145/3706599.3719710" }
      ]
    },
    {
      title: "DETER: Detecting Edited Regions for Deterring Generative Manipulations",
      authors: ["Sai Wang", "Ye Zhu", "Ruoyu Wang", "Amaya Dharmasiri", "Olga Russakovsky", "Yu Wu"],
      venue: "Arxiv Preprint",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2312.10539" },
        { label: "Project Page", url: "https://deter2024.github.io/deter/" }
      ]
    },
    {
      title: "Cross-Modal Self-Training: Aligning Images and Pointclouds to learn Classification without Labels",
      authors: ["Amaya Dharmasiri", "Muzammal Naseer", "Salman Khan", "Fahad Shahbaz Khan"],
      venue: "CVPR 2024 Workshop Proceedings",
      links: [
        { label: "Paper", url: "https://openaccess.thecvf.com/content/CVPR2024W/3DMV/papers/Dharmasiri_Cross-Modal_Self-Training_Aligning_Images_and_Pointclouds_to_learn_Classification_without_CVPRW_2024_paper.pdf" },
        { label: "Code", url: "https://github.com/theamaya/CrossMoST" }
      ]
    },
    {
      title: "3DLatNav: Navigating generative latent spaces for semantic aware 3D object manipulation",
      authors: ["Amaya Dharmasiri", "Dinithi Dissanayake", "Isuru Dissanayake", "Mohamed Afham", "Ranga Rodrigo", "Kanchana Thilakarathna"],
      // Optional: use these two fields instead of/with "venue" when the venue text itself should link somewhere.
      venueLinkText: "Learning to Generate 3D Objects and Scenes",
      venueLinkUrl: "https://learn3dg.github.io/#accepted",
      venue: "ECCV 2022 Workshop",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2211.09770.pdf", newTab: true },
        { label: "Code", url: "https://github.com/theamaya/3DLatNav", newTab: true },
        { label: "Video", url: "https://drive.google.com/file/d/1-NMo44QMzLzYM2Mh7og2P3Xa8MgU8eyE/view", newTab: true }
      ]
    },
    {
      title: "CrossPoint: Self-Supervised Cross-Modal Contrastive Learning for 3D Point Cloud Understanding",
      authors: ["Mohamed Afham", "Isuru Dissanayake", "Dinithi Dissanayake", "Amaya Dharmasiri", "Kanchana Thilakarathna", "Ranga Rodrigo"],
      venue: "CVPR 2022",
      links: [
        { label: "Paper", url: "https://openaccess.thecvf.com/content/CVPR2022/papers/Afham_CrossPoint_Self-Supervised_Cross-Modal_Contrastive_Learning_for_3D_Point_Cloud_Understanding_CVPR_2022_paper.pdf", newTab: true },
        { label: "Code", url: "https://github.com/MohamedAfham/CrossPoint", newTab: true },
        { label: "Project page", url: "https://mohamedafham.github.io/CrossPoint/", newTab: true }
      ]
    },
    {
      title: "User configurable 3D object regeneration for spatial privacy",
      authors: ["Arpit Nama", "Amaya Dharmasiri", "Kanchana Thilakarathna", "Albert Y. Zomaya", "Jaybie Agullo de Guzman"],
      venue: "Arxiv Preprint",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2108.08273.pdf", newTab: true }
      ]
    },
    {
      title: "Viewport-aware dynamic 360-degree video segment categorization",
      authors: ["Amaya Dharmasiri", "Chamara Kattadige", "Vencent Zhang", "Kanchana Thilakarathna"],
      venue: "NOSSDAV at ACM MMSys 2021",
      links: [
        { label: "Paper", url: "https://dl.acm.org/doi/10.1145/3458306.3461000" },
        { label: "Code", url: "https://github.com/theamaya/Viewport-Aware-Dynamic-360-Video-Segment-Categorization" },
        { label: "Video", url: "https://youtu.be/M8ZGkTgw8HU" }
      ]
    },
    {
      title: "Multimodal Late-Fusion for stereo Object Detection",
      authors: ["Amaya Dharmasiri", "Ramith Hettiarachchi", "Isuru Dissanayake", "Sadeep Jayasumana"],
      venue: "",
      links: [
        { label: "Technical Report", url: "https://drive.google.com/file/d/12a0EJ77g08s0aqQuEBTNvrq1y3Gxhk22/view?usp=sharing" }
      ]
    }
  ],

  // Newest first. img: path under images/. imgMode "fit" crops/covers a fixed box (good for wide banner logos); "plain" (default) just sets a width.
  teaching: [
    {
      img: "images/University-of-Princeton-Emblem.png",
      imgAlt: "Princeton",
      imgMode: "plain",
      imgWidth: 200,
      title: "Teaching Assistant",
      // Each string is one line. (HTML ok)
      lines: [
        "Department of Computer Science, Princeton University",
        "COS429: Computer Vision - Fall 2024",
        "COS598A: Advanced Topics in Computer Science - AI Safety and Alignment - Spring 2025",
        "COSIW06: Designing Future Social Interactions with AR and AI - Fall 2025"
      ]
    },
    {
      img: "images/UOM.png",
      imgAlt: "UOM",
      imgMode: "fit",
      title: "Visiting lecturer",
      lines: [
        "Department of Electronic and Telecommunication Engineering, University of Moratuwa, Sri Lanka",
        "Open Course in \"Embedded Machine Learning for Edge Computing\" - <a href=\"data/Introduction_to_Machine_Learning.pdf\">Introduction to Machine Learning</a>",
        "Fall 2022"
      ]
    }
  ],

  // Newest first.
  experience: [
    {
      img: "images/datologyai.svg",
      imgAlt: "DatologyAI",
      imgMode: "plain",
      imgWidth: 150,
      title: "DatologyAI, Redwood City, California",
      lines: [
        "Research Intern",
        "May 2026 - August 2026"
      ]
    },
    {
      img: "images/mbzuai.png",
      imgAlt: "MBZUAI",
      imgMode: "plain",
      imgWidth: 150,
      title: "Mohamed Bin Zayed University of Artificial Intelligence, Abu Dhabi, United Arab Emirates",
      lines: [
        "Research Assistant",
        "July 2022 - July 2023"
      ]
    },
    {
      img: "images/veracity.png",
      imgAlt: "Veracity",
      imgMode: "plain",
      imgWidth: 150,
      title: "VeracityAI, Colombo, Sri Lanka",
      lines: [
        "Associate Machine Learning Engineer",
        "June 2021 - February 2022"
      ]
    },
    {
      img: "images/USYD.png",
      imgAlt: "USYD",
      imgMode: "plain",
      imgWidth: 150,
      title: "School of Computer Science, University of Sydney, Australia",
      lines: [
        "Visiting student researcher",
        "October 2020 - April 2021 Supervisor: <a href=\"https://scholar.google.com/citations?user=V-YM7ecAAAAJ&hl=en\">Dr. Kanchana Thilakarathna.</a>"
      ]
    }
  ],

  // Newest first.
  education: [
    {
      img: "images/University-of-Princeton-Emblem.png",
      imgAlt: "Princeton",
      imgMode: "plain",
      imgWidth: 200,
      title: "Princeton University",
      lines: [
        "Ph.D. in Computer Science",
        "September 2023 - Present"
      ]
    },
    {
      img: "images/UOM.png",
      imgAlt: "UOM",
      imgMode: "fit",
      title: "University of Moratuwa",
      lines: [
        "B.Sc. (Engineering) Electronics and Telecommunications",
        "August 2017 - July 2022"
      ]
    }
  ]

};
