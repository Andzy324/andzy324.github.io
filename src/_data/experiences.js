export default [
  {
    id: 'agile-robots', title: 'World Models for Robotics & Dexterous Manipulation', date: 'Jun 2026 – Present',
    type: 'Research Intern / Working Student (Research) · WRD Team, Agile Robots SE', area: 'generation',
    logos: [{ src: '/assets/logos/agile-robots.svg', width: 1024, height: 168, alt: 'Agile Robots logo' }, { src: '/assets/logos/agile-wrd.png', width: 434, height: 156, alt: 'Agile WRD logo', className: 'logo-wrd' }],
    mentors: [{ people: [{ name: 'Mahdi Mustapha Hamad', url: 'https://scholar.google.com/citations?hl=en&user=snIHZzcAAAAJ' }], organization: 'Tech Lead, Robot Learning Applications · Agile Robots SE' }],
    contributions: ['Studying how coding agents use policy failures in simulation to refine the code that generates robot manipulation demonstrations.', 'Training policies via imitation learning on different demonstration sets and comparing task success on the same held-out scenes.', 'Explored contact cues in egocentric human and robot data as supervision for world action models.']
  },
  {
    id: 'tum-masters-thesis', title: 'Interactive World Models for Understanding and Manipulating Articulated Objects', date: 'Ongoing',
    type: 'Master’s Thesis · TUM Computer Vision Group', area: 'perception',
    logos: [{ src: '/assets/logos/tum-cvg.png', width: 720, height: 121, alt: 'TUM Computer Vision Group banner' }, { src: '/assets/logos/tum-wordmark.png', width: 7292, height: 2458, alt: 'Technical University of Munich wordmark' }],
    mentors: [
      { people: [{ name: 'Xi Wang', url: 'https://xiwang1212.github.io/homepage/' }], organization: 'Thesis Supervisor' },
      { people: [{ name: 'Daniel Cremers', url: 'https://cvg.cit.tum.de/members/cremers' }], organization: 'Thesis Examiner · TUM Computer Vision Group' }
    ],
    contributions: [
      'Researching 3D hand reconstruction from egocentric video of people interacting.'
    ]
  },
  {
    id: 'camp-research', title: 'Open-World Object Pose & Canonical Representation', date: 'Oct 2025 – Mar 2026',
    type: 'Research Collaboration · TUM CAMP', area: 'perception',
    logos: [{ src: '/assets/logos/tum-camp.png', width: 774, height: 435, alt: 'TUM CAMP logo' }],
    mentors: [
      { people: [{ name: 'Junwen Huang', url: 'https://demianhj.github.io/' }], organization: 'PhD Candidate · TUM CAMP' },
      { people: [{ name: 'Slobodan Ilic', url: 'https://www.cs.cit.tum.de/camp/members/senior-affiliates/slobodan-ilic/' }], organization: 'Adjunct Professor · TUM CAMP; Senior Research Scientist · Siemens' },
      { people: [{ name: 'Benjamin Busam', url: 'https://www.professoren.tum.de/busam-benjamin' }], organization: 'Professor & Chair · TUM Photogrammetry and Remote Sensing' }
    ],
    contributions: [
      'Co-authored <a href="#pose-anything-anywhere">Pose Anything Anywhere (PANY)</a>, a method for model-free 6D object pose estimation from arbitrary visual references.',
      '<a href="#ov-nocs">OV-NOCS</a> combines 3D assets from multiple sources to provide consistent object-coordinate supervision for pose estimation. I built and integrated the pipeline for canonical orientation annotation, coordinate transformations, and generation and validation of aligned RGB images, masks, and normalized object coordinate maps.'
    ]
  },
  {
    id: 'funcanon-research', title: 'Functional Canonicalization for Robot Manipulation', date: 'Jul – Sep 2025',
    type: 'Research Project · TUM Info6 / Agile Robots SE', area: 'embodied',
    logos: [{ src: '/assets/logos/tum-info6.png', width: 458, height: 382, alt: 'TUM Info6 Knoll group mark' }, { src: '/assets/logos/agile-robots.svg', width: 1024, height: 168, alt: 'Agile Robots logo' }],
    mentors: [
      { people: [{ name: 'Zhenshan Bing', url: 'https://www.ce.cit.tum.de/en/air/people/zhenshan-bing-prof-drrernat/' }], organization: 'Professor · TUM Info6' },
      { people: [{ name: 'Alois Christian Knoll', url: 'https://www.ce.cit.tum.de/air/people/prof-dr-ing-habil-alois-knoll/' }], organization: 'Professor & Chair · TUM Info6' },
      { people: [{ name: 'Jianwei Zhang', url: 'https://tams.informatik.uni-hamburg.de/people/zhang/index.php' }], organization: 'Professor & Head · University of Hamburg TAMS' }
    ],
    contributions: ['<a href="#funcanon">FUNCanon</a> aligns objects by function to transfer manipulation trajectories across shapes. I curated category-level 3D meshes, standardized their orientations, and grouped them by function.', 'Contributed to affordance-guided alignment and developed visualizations to assess correspondences between action-relevant regions across shapes.']
  },
  {
    id: 'video-captioning', title: 'Enhancing Video Captioning via Reinforcement Learning', date: 'Nov 2024 – Jun 2025',
    type: 'Guided Research · Tresp Lab, LMU Munich', area: 'generation',
    logos: [{ src: '/assets/logos/tresp-lab.png', width: 464, height: 480, alt: 'TRESP Lab logo', label: 'TRESP Lab' }, { src: '/assets/logos/lmu.svg', width: 760, height: 398, alt: 'LMU Munich logo' }],
    mentors: [{ people: [{ name: 'Ruotong Liao', url: 'https://mayhugotong.github.io/' }], organization: 'PhD Researcher · TRESP Lab, LMU Munich' }],
    contributions: ['Designed a composite reward for temporal alignment, linguistic fidelity, and brevity in <a href="#video-captioning-project">highlight-aware video captioning</a>.', 'Compared UVCOM/Lighthouse temporal predictors, clause-level aggregation, and GRPO versus DAPO training on QVHighlights.']
  },
  {
    id: 'rwth-aachen', title: 'Production Metrology & Quality Management', date: 'Mar – Jun 2022',
    type: 'Research Intern · WZL, RWTH Aachen University',
    logos: [{ src: '/assets/logos/wzl.svg', width: 361, height: 91, alt: 'WZL, RWTH Aachen University logo' }], mentors: [],
    contributions: ['Developed laser spot localization and supported multi-sensor axis-error detection.']
  },
  {
    id: 'saic-volkswagen', title: 'Intelligent Driving', date: 'Jul – Sep 2021',
    type: 'Intern · SAIC VOLKSWAGEN',
    logos: [{ src: '/assets/logos/saic-volkswagen.svg', width: 600, height: 200, alt: 'SAIC Volkswagen logo' }], mentors: [],
    contributions: ['Built ORB-SLAM-based indoor perception and Ackermann lane-following; our team placed second in the AutoPro Smart Driving Competition.']
  }
];
