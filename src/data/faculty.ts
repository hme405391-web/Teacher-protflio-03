/**
 * ============================================================================
 * CENTRALIZED FACULTY DATA FILE
 * ============================================================================
 *
 * Replace the clearly labeled fictional demo data below with the teacher's
 * verified information when ready. Every page, card, metadata tag, timeline
 * entry, publication listing, and footer link reads directly from this file.
 *
 * Quick replacement checklist:
 *  1. Update `isDemoData` to `false` once real information is entered.
 *  2. Replace `profilePhoto` with the faculty member's portrait path (e.g.
 *     "/images/portrait.jpg" inside `public/`).
 *  3. Set `cvPdfUrl` to the real PDF path (e.g. "/files/faculty-cv.pdf") to
 *     enable direct PDF downloading. Leave as `null` when no PDF is attached.
 *  4. Replace biography, qualifications, experience, subjects, research,
 *     publications, achievements, contact info, and social links below.
 */

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface AcademicHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  thesisTitle?: string;
  honors?: string;
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  institution: string;
  department: string;
  location: string;
  startYear: string;
  endYear: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
}

export interface SubjectEntry {
  id: string;
  code: string;
  title: string;
  level: 'Undergraduate' | 'Graduate';
  term: 'Fall' | 'Spring' | 'Annual';
  credits: number;
  enrollmentTypical: string;
  description: string;
  topics: string[];
  outcomes: string[];
  prerequisites: string;
  format: string;
  featured?: boolean;
}

export interface ResearchProject {
  id: string;
  title: string;
  period: string;
  status: 'Active' | 'Completed';
  role: string;
  fundingSource: string;
  grantCode: string;
  theme: string;
  summary: string;
  objectives: string[];
  collaborators: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  featured?: boolean;
}

export type PublicationType =
  | 'Journal Article'
  | 'Conference Paper'
  | 'Book Chapter'
  | 'Technical Report';

export interface PublicationEntry {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  type: PublicationType;
  volumeIssue?: string;
  pages?: string;
  doi: string;
  abstract: string;
  keywords: string[];
  featured?: boolean;
}

export type AchievementCategory =
  | 'Award'
  | 'Fellowship'
  | 'Certification'
  | 'Keynote'
  | 'Service';

export interface AchievementEntry {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: AchievementCategory;
  location?: string;
  summary: string;
  citationNote?: string;
  credentialId?: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface TeachingPhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface OfficeHourSlot {
  day: string;
  time: string;
  location: string;
  note: string;
}

export interface FacultyData {
  /** Set to `false` once actual faculty data replaces this fictional demo profile. */
  isDemoData: boolean;
  demoNotice: string;
  developedBy: string;
  name: string;
  shortName: string;
  honorifics: string;
  designation: string;
  college: string;
  department: string;
  universityLocation: string;
  profilePhoto: string;
  profilePhotoAlt: string;
  campusPhoto: string;
  campusPhotoAlt: string;
  lectureHallPhoto: string;
  lectureHallPhotoAlt: string;
  /**
   * Direct link to a real CV PDF file (e.g., "/cv/Dr-Name-CV.pdf").
   * When `null`, the site transparently shows a printable CV summary and notes
   * that the official PDF has not yet been uploaded.
   */
  cvPdfUrl: string | null;
  cvLastUpdated: string;
  heroIntro: string;
  shortTagline: string;
  biography: string[];
  academicFocusAreas: string[];
  languages: string[];
  researchInterests: { title: string; description: string }[];
  teachingPhilosophy: TeachingPhilosophyPillar[];
  highlights: AcademicHighlight[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  subjects: SubjectEntry[];
  research: ResearchProject[];
  publications: PublicationEntry[];
  achievements: AchievementEntry[];
  contact: {
    email: string;
    phone: string;
    officeBuilding: string;
    officeRoom: string;
    mailingAddress: string[];
    departmentSecretary: string;
    officeHours: OfficeHourSlot[];
    advisingNote: string;
  };
  socialLinks: SocialLink[];
}

export const FACULTY_DATA: FacultyData = {
  isDemoData: true,
  demoNotice:
    'Fictional demonstration profile. Replace all records in src/data/faculty.ts with verified faculty information before publishing.',
  developedBy: 'DYPOEI Incubation Center',
  name: 'Dr. Margaret Halstead',
  shortName: 'Dr. Halstead',
  honorifics: 'Ph.D., P.E.',
  designation: 'Associate Professor of Environmental Systems Engineering',
  college: 'Westfield College of Engineering & Applied Sciences',
  department: 'Department of Environmental & Civil Systems',
  universityLocation: 'Alderbrook, Massachusetts',
  profilePhoto: '/src/assets/images/faculty_portrait_1798204496709.jpg',
  profilePhotoAlt:
    'Editorial portrait of Dr. Margaret Halstead (fictional demo faculty profile) standing in a sunlit university office beside oak bookshelves.',
  campusPhoto: '/src/assets/images/campus_quadrangle_1798204495741.jpg',
  campusPhotoAlt:
    'Limestone and brick quadrangle courtyard at Westfield College of Engineering (fictional demo campus imagery).',
  lectureHallPhoto: '/src/assets/images/lecture_hall_1798204496614.jpg',
  lectureHallPhotoAlt:
    'Walnut-paneled university symposium hall prepared for a faculty keynote lecture.',
  cvPdfUrl: null,
  cvLastUpdated: 'August 2026 (Demo Preview)',
  heroIntro:
    'Investigating resilient urban watersheds, nature-based stormwater infrastructure, and open hydrological modeling—bridging laboratory precision with civic stewardship.',
  shortTagline: 'Water Systems · Urban Hydrology · Infrastructure Resilience',
  biography: [
    'Dr. Margaret Halstead (fictional demo profile) serves as an Associate Professor in the Department of Environmental & Civil Systems at Westfield College of Engineering & Applied Sciences. Her scholarship examines how aging municipal water networks and river basins respond to intensifying precipitation regimes and land-use change.',
    'Before joining Westfield College, she completed postdoctoral research in coupled surface-groundwater modeling and spent several years advising regional watershed districts on low-impact drainage rehabilitation. Across both classroom instruction and applied field work, she emphasizes transparent modeling, reproducible open data, and collaborative engagement with municipal engineers.',
    'She currently directs the Urban Watershed Dynamics Group (demo lab), mentoring undergraduate capstone teams, master’s scholars, and doctoral researchers studying flood attenuation, green corridor performance, and equitable water access across small and mid-sized communities.'
  ],
  academicFocusAreas: [
    'Urban Stormwater Hydrology & Flood Attenuation',
    'Distributed Hydrological Sensor Networks',
    'Nature-Based Drainage & Riparian Restoration',
    'Uncertainty Quantification in Climate-Impacted Water Planning',
    'Reproducible Open-Source Environmental Simulation'
  ],
  languages: ['English (Native)', 'French (Professional Reading & Academic Exchange)'],
  researchInterests: [
    {
      title: 'Green-Gray Infrastructure Integration',
      description:
        'Evaluating how bioretention corridors, permeable pavements, and legacy storm sewers perform together under compound rainfall events.'
    },
    {
      title: 'Continuous Watershed Telemetry',
      description:
        'Developing low-power acoustic and turbidity sensing arrays suited for winterized freshwater tributaries and municipal outfalls.'
    },
    {
      title: 'Risk-Informed Municipal Adaptation',
      description:
        'Translating ensemble hydrological forecasts into transparent capital-planning benchmarks for town engineers and watershed boards.'
    }
  ],
  teachingPhilosophy: [
    {
      number: '01',
      title: 'First Principles Before Software',
      description:
        'Students master mass balance, dimensional analysis, and physical intuition by hand before calibrating computational watershed models.'
    },
    {
      number: '02',
      title: 'Field & Laboratory Grounding',
      description:
        'Every core course connects theoretical equations with flume experiments, archival gauge records, or direct neighborhood site observations.'
    },
    {
      number: '03',
      title: 'Public-Serving Engineering Judgment',
      description:
        'Coursework frames technical trade-offs alongside maintenance realities, environmental justice, and clear written communication for civic stakeholders.'
    }
  ],
  highlights: [
    {
      value: '14+',
      label: 'Years in Academia',
      detail: 'Teaching, advising, and applied research (demo)'
    },
    {
      value: '28',
      label: 'Selected Publications',
      detail: 'Journal papers, chapters, and reports (demo)'
    },
    {
      value: '6',
      label: 'Courses Taught',
      detail: 'Undergraduate and graduate curriculum (demo)'
    },
    {
      value: '11',
      label: 'Funded Projects',
      detail: 'Principal and co-investigator studies (demo)'
    }
  ],
  education: [
    {
      id: 'edu-phd',
      degree: 'Doctor of Philosophy (Ph.D.)',
      field: 'Civil & Environmental Engineering',
      institution: 'Northbridge Institute of Technology (Demo)',
      location: 'Cambridge, MA',
      startYear: '2009',
      endYear: '2013',
      thesisTitle:
        'Coupled Surface-Subsurface Attenuation in Partially Urbanized Temperate Watersheds',
      honors: 'Departmental Dissertation Distinction (Fictional)',
      summary:
        'Doctoral work combined controlled hydraulic flume experiments with three seasons of field instrumentation across four suburban catchments.'
    },
    {
      id: 'edu-ms',
      degree: 'Master of Science (M.S.)',
      field: 'Hydrology & Water Resources',
      institution: 'State University of Millbrook (Demo)',
      location: 'Millbrook, NY',
      startYear: '2007',
      endYear: '2009',
      thesisTitle: 'Seasonal Sediment Transport Signatures in Post-Industrial Tributaries',
      honors: 'Graduate Research Fellowship (Fictional)',
      summary:
        'Focused on suspended sediment budgeting, open-channel hydraulics, and statistical analysis of multi-decade river gauge records.'
    },
    {
      id: 'edu-bs',
      degree: 'Bachelor of Science (B.S.)',
      field: 'Environmental Engineering',
      institution: 'Alder Creek University (Demo)',
      location: 'Burlington, VT',
      startYear: '2003',
      endYear: '2007',
      honors: 'Summa Cum Laude (Fictional)',
      summary:
        'Undergraduate honors curriculum emphasizing fluid mechanics, aqueous chemistry, land surveying, and watershed ecology.'
    }
  ],
  experience: [
    {
      id: 'exp-assoc-prof',
      role: 'Associate Professor (Tenured)',
      institution: 'Westfield College of Engineering & Applied Sciences (Demo)',
      department: 'Department of Environmental & Civil Systems',
      location: 'Alderbrook, MA',
      startYear: '2020',
      endYear: 'Present',
      isCurrent: true,
      summary:
        'Leads the Urban Watershed Dynamics Group, teaches core undergraduate fluid mechanics and graduate hydrology seminars, and chairs the departmental curriculum review committee.',
      responsibilities: [
        'Supervises 4 doctoral candidates, 3 master’s researchers, and annual undergraduate capstone teams.',
        'Serves as Principal Investigator on regional stormwater resilience and open telemetry initiatives.',
        'Coordinates cross-department laboratory modernization for environmental hydraulics instruction.'
      ]
    },
    {
      id: 'exp-asst-prof',
      role: 'Assistant Professor',
      institution: 'Westfield College of Engineering & Applied Sciences (Demo)',
      department: 'Department of Environmental & Civil Systems',
      location: 'Alderbrook, MA',
      startYear: '2015',
      endYear: '2020',
      summary:
        'Established the college’s first continuous river-bank teaching station and redesigned the sophomore Environmental Systems studio around local watershed data.',
      responsibilities: [
        'Developed three new graduate electives in computational hydrology and water infrastructure planning.',
        'Built formal municipal partnerships enabling students to evaluate neighborhood drainage proposals.',
        'Authored foundational peer-reviewed articles on winterized bioretention media performance.'
      ]
    },
    {
      id: 'exp-postdoc',
      role: 'Postdoctoral Research Fellow',
      institution: 'Great Lakes Watershed Research Center (Demo)',
      department: 'Applied Hydrological Modeling Division',
      location: 'Ann Arbor, MI',
      startYear: '2013',
      endYear: '2015',
      summary:
        'Contributed to regional multi-basin water balance modeling and co-developed open verification scripts for comparing ensemble precipitation forecasts.',
      responsibilities: [
        'Integrated snowmelt-runoff observations from 18 collaborative watershed monitoring stations.',
        'Mentored visiting summer undergraduate fellows on reproducible scientific data workflows.'
      ]
    },
    {
      id: 'exp-engineer',
      role: 'Staff Water Resources Analyst (Part-Time / Summer)',
      institution: 'Merrimack Valley Environmental Associates (Demo)',
      department: 'Stormwater & Municipal Planning Practice',
      location: 'Lowell, MA',
      startYear: '2008',
      endYear: '2011',
      summary:
        'Assisted municipal civil engineering teams with culvert sizing assessments, wetland buffer delineations, and technical public hearing exhibits.',
      responsibilities: [
        'Prepared drainage delineation maps and hydrologic summary appendices for town planning boards.',
        'Supported seasonal field stream-flow gauging and water quality grab sampling.'
      ]
    }
  ],
  subjects: [
    {
      id: 'sub-ecs210',
      code: 'ECS 210',
      title: 'Fluid Mechanics & Open-Channel Hydraulics',
      level: 'Undergraduate',
      term: 'Fall',
      credits: 4,
      enrollmentTypical: '48 students',
      description:
        'Fundamental principles of hydrostatics, conservation of mass and momentum, pressurized pipe networks, and steady open-channel flow with weekly laboratory flume exercises.',
      topics: [
        'Fluid properties & hydrostatic forces',
        'Control volume analysis & Bernoulli equation',
        'Pipe friction & municipal distribution loops',
        'Hydraulic jumps, weirs & channel design'
      ],
      outcomes: [
        'Apply integral conservation laws to analyze hydraulic structures.',
        'Design efficient gravity-flow channels and verify results experimentally.'
      ],
      prerequisites: 'MATH 180, PHYS 150',
      format: 'Lecture + 2-hour Hydraulics Lab',
      featured: true
    },
    {
      id: 'sub-ecs340',
      code: 'ECS 340',
      title: 'Engineering Hydrology & Watershed Analysis',
      level: 'Undergraduate',
      term: 'Spring',
      credits: 3,
      enrollmentTypical: '36 students',
      description:
        'Quantitative study of the terrestrial water cycle, rainfall-runoff transformations, flood frequency estimation, and practical watershed delineation for civil infrastructure.',
      topics: [
        'Precipitation statistics & design storms',
        'Infiltration, evapotranspiration & soil moisture',
        'Unit hydrograph & routing methods',
        'Extreme value flood frequency analysis'
      ],
      outcomes: [
        'Construct calibrated runoff models from public stream-gauge archives.',
        'Evaluate flood-risk return periods with explicit uncertainty bounds.'
      ],
      prerequisites: 'ECS 210, STAT 205',
      format: 'Lecture + GIS Studio',
      featured: true
    },
    {
      id: 'sub-ecs425',
      code: 'ECS 425',
      title: 'Sustainable Urban Drainage & Capstone Studio',
      level: 'Undergraduate',
      term: 'Spring',
      credits: 4,
      enrollmentTypical: '24 students',
      description:
        'Team-based senior design studio addressing real-style stormwater challenges through green infrastructure, hydraulic sizing, maintenance planning, and civic presentation.',
      topics: [
        'Bioretention & permeable pavement hydraulics',
        'Life-cycle maintenance & cost trade-offs',
        'Regulatory compliance & public engagement',
        'Technical memo drafting & oral defense'
      ],
      outcomes: [
        'Deliver a complete conceptual drainage retrofit package for a municipal corridor.',
        'Communicate engineering trade-offs clearly to non-technical stakeholders.'
      ],
      prerequisites: 'ECS 340 or permission of instructor',
      format: 'Design Studio + Site Fieldwork',
      featured: true
    },
    {
      id: 'sub-ecs610',
      code: 'ECS 610',
      title: 'Distributed Hydrological Modeling',
      level: 'Graduate',
      term: 'Fall',
      credits: 3,
      enrollmentTypical: '18 students',
      description:
        'Advanced numerical approaches for spatially explicit catchment simulation, parameter identifiability, sensitivity testing, and reproducible computational workflows.',
      topics: [
        'Gridded surface-subsurface coupling',
        'Bayesian calibration & equifinality',
        'Global sensitivity analysis methods',
        'Open scientific code & archival practices'
      ],
      outcomes: [
        'Critically evaluate structural assumptions in contemporary watershed models.',
        'Publish reproducible simulation notebooks documenting calibration diagnostics.'
      ],
      prerequisites: 'Graduate standing & programming familiarity',
      format: 'Seminar + Computational Lab'
    },
    {
      id: 'sub-ecs645',
      code: 'ECS 645',
      title: 'Climate Resilience in Water Infrastructure',
      level: 'Graduate',
      term: 'Spring',
      credits: 3,
      enrollmentTypical: '16 students',
      description:
        'Interdisciplinary seminar exploring non-stationary precipitation projections, adaptive design standards, and equitable capital investment for coastal and inland water utilities.',
      topics: [
        'Non-stationarity in IDF curves',
        'Downscaled ensemble interpretation',
        'Asset vulnerability & equity frameworks',
        'Adaptive pathways policy analysis'
      ],
      outcomes: [
        'Synthesize climate science uncertainties into actionable design criteria.',
        'Author a publishable policy brief addressing a regional infrastructure dilemma.'
      ],
      prerequisites: 'ECS 340 or equivalent graduate course',
      format: 'Reading Seminar + Policy Workshop'
    },
    {
      id: 'sub-ecs112',
      code: 'ECS 112',
      title: 'Introduction to Environmental Systems',
      level: 'Undergraduate',
      term: 'Annual',
      credits: 3,
      enrollmentTypical: '60 students',
      description:
        'Foundational overview of water, air, and urban resource systems for first-year engineers, introducing mass-balance reasoning and field observation ethics.',
      topics: [
        'Environmental mass & energy balances',
        'Municipal water supply fundamentals',
        'Watershed ecology & land-use links',
        'Engineering ethics & community impact'
      ],
      outcomes: [
        'Solve foundational environmental balance problems accurately.',
        'Articulate how physical infrastructure shapes local ecological health.'
      ],
      prerequisites: 'None',
      format: 'Lecture + Weekly Field Discussion'
    }
  ],
  research: [
    {
      id: 'res-urban-flume',
      title: 'Hybrid Green-Gray Attenuation Under Extreme Rainfall',
      period: '2024 – 2027',
      status: 'Active',
      role: 'Principal Investigator',
      fundingSource: 'National Civic Infrastructure Foundation (Demo Grant)',
      grantCode: 'NCIF-2024-0412',
      theme: 'Urban Stormwater',
      summary:
        'Combining physical flume testing with coupled numerical simulations to determine optimal placement of bioretention cells upstream of aging brick trunk sewers.',
      objectives: [
        'Quantify peak-flow lag times across staggered porous media assemblies.',
        'Measure winter freeze-thaw effects on infiltration capacity and nutrient retention.',
        'Release open-access design nomograms tailored for municipal public works teams.'
      ],
      collaborators: [
        'Urban Watershed Dynamics Group (Westfield College)',
        'City of Alderbrook Department of Public Works (Demo)'
      ],
      imageUrl: '/src/assets/images/hydrology_lab_1798204497075.jpg',
      imageAlt:
        'Transparent hydraulic flume channel inside a sunlit university environmental engineering laboratory.',
      imageCaption: 'Fig. 1 — Recirculating acrylic flume assembly used for bioretention weir trials (demo imagery).',
      featured: true
    },
    {
      id: 'res-river-telemetry',
      title: 'Low-Power Winterized Watershed Telemetry Network',
      period: '2023 – 2026',
      status: 'Active',
      role: 'Co-Principal Investigator',
      fundingSource: 'Regional Freshwater Stewardship Alliance (Demo Grant)',
      grantCode: 'RFSA-2023-118',
      theme: 'Field Sensing',
      summary:
        'Deploying a network of solar-assisted river-stage, turbidity, and temperature stations across headwater tributaries to detect early spring runoff anomalies.',
      objectives: [
        'Maintain 96%+ uptime across sub-freezing winter conditions using passive shielding.',
        'Benchmark optical turbidity proxies against laboratory suspended-solid assays.',
        'Provide public watershed councils with clean seasonal summary datasets.'
      ],
      collaborators: [
        'Alderbrook River Basin Council (Demo)',
        'Department of Computer & Sensor Systems (Demo)'
      ],
      imageUrl: '/src/assets/images/field_watershed_1798204497084.jpg',
      imageAlt:
        'Minimal stainless steel solar-powered hydrological sensor station mounted beside a calm river watershed.',
      imageCaption: 'Fig. 2 — Prototype solar-assisted stream-monitoring node along an upper watershed bank (demo imagery).',
      featured: true
    },
    {
      id: 'res-adaptive-culverts',
      title: 'Prioritizing Culvert Upgrades in Small Rural Towns',
      period: '2021 – 2024',
      status: 'Completed',
      role: 'Principal Investigator',
      fundingSource: 'New England Municipal Engineering Trust (Demo Grant)',
      grantCode: 'NEMET-2021-089',
      theme: 'Climate Adaptation',
      summary:
        'Created a transparent triage scoring matrix helping resource-constrained town highway departments sequence culvert replacements for flood safety and aquatic passage.',
      objectives: [
        'Surveyed 64 representative road-stream crossings across three counties.',
        'Paired hydraulic overtopping thresholds with road detour criticality scores.',
        'Delivered an open spreadsheet workbook adopted in regional planning workshops.'
      ],
      collaborators: [
        'Westfield Civic Policy Center (Demo)',
        'County Transportation Advisory Group (Demo)'
      ]
    },
    {
      id: 'res-snowmelt-sediment',
      title: 'Micro-Scale Sediment Pulses During Rain-on-Snow Events',
      period: '2018 – 2021',
      status: 'Completed',
      role: 'Principal Investigator',
      fundingSource: 'College Faculty Research Endowment (Demo)',
      grantCode: 'WC-FRE-2018-14',
      theme: 'Watershed Processes',
      summary:
        'Documented how rapid mid-winter thaws mobilize stored street grit and fine organic particles into urban streams outside traditional summer sampling windows.',
      objectives: [
        'Captured event-scale turbidity curves across 22 distinct winter thaw episodes.',
        'Demonstrated seasonal bias in annual sediment load estimates drawn from monthly grabs.'
      ],
      collaborators: ['Westfield Chemistry Core Facility (Demo)']
    }
  ],
  publications: [
    {
      id: 'pub-2026-01',
      title: 'Performance Envelopes of Staggered Bioretention Terraces During Back-to-Back Storm Events',
      authors: ['Halstead, M.', 'Okafor, D.', 'Brenner, L.'],
      year: 2026,
      venue: 'Journal of Urban Water Systems (Demo Journal)',
      type: 'Journal Article',
      volumeIssue: '42(1)',
      pages: '14–31',
      doi: '10.0000/demo-juws.2026.014',
      abstract:
        'Controlled flume experiments evaluate how antecedent soil saturation affects detention efficiency across tiered bioretention cells under sequential 2-year and 10-year synthetic rainfall pulses.',
      keywords: ['bioretention', 'antecedent moisture', 'flume experiment', 'urban runoff'],
      featured: true
    },
    {
      id: 'pub-2025-02',
      title: 'Winter Reliability Benchmarks for Solar-Assisted Headwater Stage and Turbidity Stations',
      authors: ['Halstead, M.', 'Chen, R.', 'Patel, S.'],
      year: 2025,
      venue: 'Environmental Monitoring & Instrumentation Review (Demo)',
      type: 'Journal Article',
      volumeIssue: '18(4)',
      pages: '203–220',
      doi: '10.0000/demo-emir.2025.203',
      abstract:
        'Reports 24 months of operational reliability, sensor drift, and ice-interference mitigation from twelve open-source hydrological monitoring stations in temperate northeastern basins.',
      keywords: ['telemetry', 'hydrology', 'winter sensing', 'open hardware'],
      featured: true
    },
    {
      id: 'pub-2025-01',
      title: 'Designing Transparent Triage Workbooks for Small-Town Culvert Modernization',
      authors: ['Morales, E.', 'Halstead, M.'],
      year: 2025,
      venue: 'Proceedings of the Annual Symposium on Resilient Civil Infrastructure (Demo)',
      type: 'Conference Paper',
      pages: '88–95',
      doi: '10.0000/demo-srci.2025.088',
      abstract:
        'Presents participatory design lessons learned from municipal workshops focused on translating hydrologic overtopping simulations into practical multi-year capital budgets.',
      keywords: ['culverts', 'municipal planning', 'decision support', 'adaptation'],
      featured: true
    },
    {
      id: 'pub-2024-02',
      title: 'Uncertainty-Aware Design Storms for Mid-Sized Northeastern Watersheds',
      authors: ['Halstead, M.', 'Alvarez, T.'],
      year: 2024,
      venue: 'Water Infrastructure Handbook, 3rd Edition (Demo Press)',
      type: 'Book Chapter',
      pages: '141–168',
      doi: '10.0000/demo-wih.2024.ch07',
      abstract:
        'Surveys practical methods for incorporating non-stationary intensity-duration-frequency intervals into stormwater sizing manuals without obscuring engineering assumptions.',
      keywords: ['IDF curves', 'non-stationarity', 'design standards'],
      featured: false
    },
    {
      id: 'pub-2024-01',
      title: 'Reproducible Calibration Protocols in Undergraduate Hydrology Education',
      authors: ['Halstead, M.'],
      year: 2024,
      venue: 'Journal of Engineering Curriculum & Pedagogy (Demo)',
      type: 'Journal Article',
      volumeIssue: '31(2)',
      pages: '72–86',
      doi: '10.0000/demo-jecp.2024.072',
      abstract:
        'Documents learning gains across four cohorts when students transition from opaque spreadsheet macros to annotated, version-controlled watershed calibration notebooks.',
      keywords: ['engineering education', 'reproducibility', 'hydrology'],
      featured: false
    },
    {
      id: 'pub-2023-02',
      title: 'Seasonal Bias in Suspended Sediment Load Estimates Under Rain-on-Snow Regimes',
      authors: ['Brenner, L.', 'Halstead, M.', 'Kim, J.'],
      year: 2023,
      venue: 'Regional Hydrology Letters (Demo)',
      type: 'Journal Article',
      volumeIssue: '11(3)',
      pages: '115–129',
      doi: '10.0000/demo-rhl.2023.115',
      abstract:
        'High-frequency turbidity measurements indicate that excluding mid-winter thaw episodes can underestimate annual urban tributary sediment export by 18 to 34 percent.',
      keywords: ['sediment transport', 'rain-on-snow', 'monitoring'],
      featured: false
    },
    {
      id: 'pub-2023-01',
      title: 'Alderbrook River Basin Screening Report: Priority Corridors for Green Drainage',
      authors: ['Halstead, M.', 'Westfield Urban Watershed Dynamics Group'],
      year: 2023,
      venue: 'Westfield College Civic Technical Report Series (Demo)',
      type: 'Technical Report',
      volumeIssue: 'Report No. 2023-04',
      pages: '1–44',
      doi: '10.0000/demo-wctrs.2023.04',
      abstract:
        'Public technical monograph summarizing impervious-cover mapping, detention siting criteria, and maintenance checklists prepared for local watershed stewardship stakeholders.',
      keywords: ['technical report', 'green corridors', 'watershed screening'],
      featured: false
    },
    {
      id: 'pub-2022-01',
      title: 'Evaluating Subsurface Storage Trade-Offs in Retrofitted Urban Streetscapes',
      authors: ['Halstead, M.', 'Nolan, P.'],
      year: 2022,
      venue: 'International Conference on Sustainable Drainage Systems (Demo)',
      type: 'Conference Paper',
      pages: '214–223',
      doi: '10.0000/demo-icsds.2022.214',
      abstract:
        'Compares structural soil cells and shallow permeable subbases across utility-dense urban corridors with constrained right-of-way footprints.',
      keywords: ['streetscapes', 'subsurface storage', 'utility conflicts'],
      featured: false
    },
    {
      id: 'pub-2021-01',
      title: 'Hydraulic Hysteresis in Partially Vegetated Stormwater Channels',
      authors: ['Halstead, M.', 'Okafor, D.'],
      year: 2021,
      venue: 'Journal of Applied Hydraulics Research (Demo)',
      type: 'Journal Article',
      volumeIssue: '59(5)',
      pages: '402–418',
      doi: '10.0000/demo-jahr.2021.402',
      abstract:
        'Examines seasonal vegetation stiffness changes and corresponding stage-discharge hysteresis loops in restored urban drainage swales.',
      keywords: ['open-channel flow', 'vegetation roughness', 'hysteresis'],
      featured: false
    },
    {
      id: 'pub-2019-01',
      title: 'Comparative Field Audit of Permeable Interlocking Concrete Pavements After Five Winters',
      authors: ['Halstead, M.', 'Grant, H.', 'Patel, S.'],
      year: 2019,
      venue: 'Journal of Urban Water Systems (Demo Journal)',
      type: 'Journal Article',
      volumeIssue: '35(2)',
      pages: '89–104',
      doi: '10.0000/demo-juws.2019.089',
      abstract:
        'Assesses surface infiltration decay, winter sanding effects, and vacuum sweeping recovery rates across six municipal demonstration parking lots.',
      keywords: ['permeable pavement', 'maintenance', 'cold climate'],
      featured: false
    }
  ],
  achievements: [
    {
      id: 'ach-teaching-award',
      title: 'Westfield Distinguished Undergraduate Teaching Award',
      organization: 'Westfield College Faculty Senate (Demo)',
      year: '2025',
      category: 'Award',
      location: 'Alderbrook, MA',
      summary:
        'Recognized for redesigning the fluid mechanics and senior stormwater studio sequence around field-measured watershed problems and structured peer mentorship.',
      citationNote: 'Annual college-wide honor conferred by student and peer nomination (fictional).',
      imageUrl: '/src/assets/images/lecture_hall_1798204496614.jpg',
      imageAlt: 'University symposium lecture hall where faculty awards and keynotes are hosted.',
      featured: true
    },
    {
      id: 'ach-keynote',
      title: 'Invited Keynote: Civic Resilience & Small-Watershed Engineering',
      organization: 'Regional Water Resources Forum (Demo)',
      year: '2024',
      category: 'Keynote',
      location: 'Providence, RI',
      summary:
        'Delivered the opening plenary address on transparent hydrological modeling and partnerships between university laboratories and municipal public works departments.',
      citationNote: 'Plenary speaker, 32nd Annual Forum (fictional).',
      featured: true
    },
    {
      id: 'ach-fellowship',
      title: 'Senior Fellow in Applied Infrastructure Pedagogy',
      organization: 'Northeast Engineering Educators Consortium (Demo)',
      year: '2023',
      category: 'Fellowship',
      location: 'Boston, MA',
      summary:
        'Two-year fellowship supporting collaborative curriculum guides for integrating open-source data literacy into sophomore and junior civil engineering courses.',
      featured: true
    },
    {
      id: 'ach-pe',
      title: 'Licensed Professional Engineer (P.E.) — Demo Credential',
      organization: 'State Board of Engineering Registration (Placeholder)',
      year: '2018',
      category: 'Certification',
      credentialId: 'DEMO-PE-00000',
      summary:
        'Placeholder entry demonstrating how professional licensure and board certifications are displayed cleanly with renewal details.',
      citationNote: 'Replace with real license number and issuing board.'
    },
    {
      id: 'ach-cfm',
      title: 'Certified Floodplain Modeling Specialist (Demo)',
      organization: 'National Watershed Practitioners Association (Demo)',
      year: '2022',
      category: 'Certification',
      credentialId: 'DEMO-FMS-0482',
      summary:
        'Continuing-education certification covering updated two-dimensional hydraulic modeling guidelines and community floodplain mapping standards.'
    },
    {
      id: 'ach-editorial',
      title: 'Associate Editor & Curriculum Committee Chair',
      organization: 'Journal of Urban Water Systems (Demo) / Dept. ECS',
      year: '2021 – Present',
      category: 'Service',
      summary:
        'Coordinates double-anonymous peer review for 18–24 manuscripts annually and oversees accreditation outcome mapping for the undergraduate curriculum.'
    }
  ],
  contact: {
    email: 'm.halstead@westfield-demo.edu',
    phone: '+1 (555) 010-2480',
    officeBuilding: 'Alden Engineering Hall',
    officeRoom: 'Room 314B',
    mailingAddress: [
      'Department of Environmental & Civil Systems',
      'Westfield College of Engineering & Applied Sciences (Demo)',
      '120 College Avenue, Alderbrook, MA 01002'
    ],
    departmentSecretary: 'Academic Office · ecs-office@westfield-demo.edu (Demo)',
    officeHours: [
      {
        day: 'Tuesdays',
        time: '10:00 AM – 12:00 PM',
        location: 'Alden Hall 314B',
        note: 'Undergraduate coursework & advising'
      },
      {
        day: 'Thursdays',
        time: '2:00 PM – 4:00 PM',
        location: 'Alden Hall 314B or Video',
        note: 'Research & graduate thesis inquiries'
      },
      {
        day: 'By Appointment',
        time: 'Flexible',
        location: 'Remote or On-Campus',
        note: 'External collaborations & speaking requests'
      }
    ],
    advisingNote:
      'Prospective graduate students and municipal collaborators are encouraged to include a brief note summarizing their research interests or project timeframe.'
  },
  socialLinks: [
    {
      id: 'scholar',
      label: 'Google Scholar',
      href: 'https://scholar.google.com/',
      handle: 'Demo Profile Placeholder',
      isPlaceholder: true
    },
    {
      id: 'orcid',
      label: 'ORCID',
      href: 'https://orcid.org/',
      handle: '0000-0000-0000-0000 (Demo)',
      isPlaceholder: true
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/',
      handle: 'Demo Profile Placeholder',
      isPlaceholder: true
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/',
      handle: 'Demo Lab Repository',
      isPlaceholder: true
    }
  ]
};
