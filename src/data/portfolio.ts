export type AttachmentType = "image" | "presentation" | "stl" | "cad" | "pdf";

export interface PortfolioAttachment {
  label: string;
  url: string;
  type: AttachmentType;
}

export interface GalleryItem {
  type: "image" | "video" | "stl";
  src: string;
  caption?: string;
  alt?: string;
}

export interface HeroMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface Subproject {
  id: string;
  title: string;
  status?: string;
  summary: string;
  highlights: string[];
  skills?: string[];
  media?: GalleryItem[];
  documents?: PortfolioAttachment[];
}

export interface DesignRetrospective {
  title: string;
  intro?: string;
  points: string[];
  takeaway?: string;
}

export interface RepoLink {
  label: string;
  url: string;
}

export interface PortfolioEntry {
  slug: string;
  title: string;
  organization: string;
  period: string;
  category: string;
  summary: string;
  details: string[];
  skills: string[];
  heroImage?: HeroMedia;
  subprojects?: Subproject[];
  retrospective?: DesignRetrospective;
  gallery?: GalleryItem[];
  attachments: PortfolioAttachment[];
  repos?: RepoLink[];
}

export interface Certification {
  code: string;
  title: string;
  issuer: string;
  /** Path to a PDF in /public/certificates/ (e.g. "/certificates/CSWP.pdf") or external credential URL. */
  url?: string;
}

export type Experience = PortfolioEntry;
export type Project = PortfolioEntry;

// Resume-sourced content.
// Media assets live in /public/experience/<slug>/, /public/projects/<slug>/, and /public/certificates/.
export const profile = {
  name: "Prashant Bhattarai",
  firstName: "Prashant",
  lastName: "Bhattarai",
  role: "Mechanical Engineering Student",
  tagline: "Designing autonomous systems.",
  summary:
    "Mechanical engineering student at Mississippi State University working across EV hardware integration, off-road autonomy, perception, and non-linear control.",
  location: "Starkville, Mississippi",
  email: "prashantbhattarai224@gmail.com",
  phone: "+1 662 518 1958",
  github: "https://github.com/prashant-bhattarai",
  linkedin: "https://www.linkedin.com/in/prashant-bhattarai2005",
  headshot: "/portrait.jpeg",
  resume: "/resume_Bhattarai_Prashant.pdf",
  education: {
    institution: "Mississippi State University",
    degree: "B.S. in Mechanical Engineering",
    gpa: "4.00 / 4.00",
    honors: "Tau Beta Pi Engineering Honor Society",
    graduation: "Expected May 2028",
    coursework: [
      "Sensor Processing for AVs (Grad Elective)",
      "Engineering Analysis (Python)",
      "Circuits I & Lab",
      "Modeling & Manufacturing",
      "Dynamics",
      "Statics",
      "Mechanics of Materials",
      "Materials for Mechanical Design",
      "Solid Mechanics Lab",
      "Fluid Mechanics",
      "Thermodynamics I & II",
      "Heat Transfer",
      "Linear Algebra",
      "Differential Equations",
      "Calculus I–IV",
      "Honors Physics I & II",
    ],
  },
};

export const experiences: Experience[] = [
  {
    slug: "ecocar-vehicle-integration",
    title: "Undergraduate Lead, Vehicle Hardware Integration",
    organization: "EcoCAR Innovation Challenge Program · Mississippi State University",
    period: "Aug 2026 — Present",
    category: "Vehicle integration",
    summary:
      "Leading vehicle hardware integration for the 2026 Blazer EV—from designing the Front High Voltage Junction Box in Siemens NX and building the sensor cart to managing subteam execution and closed-network CAD workflows.",
    details: [
      "Design and integrate the Front High Voltage Junction Box for the 2026 Blazer EV using Siemens NX.",
      "Lead baseline characterization testing and sensor cart development for vehicle hardware integration.",
      "Deploy a GitLab CAD version control workflow on the university’s closed network.",
      "Lead subteam task allocation, technical design presentations, and cross-subteam collaboration to keep hardware deliverables aligned across mechanical, electrical, and controls teams.",
    ],
    skills: ["System Integration", "SolidWorks", "Siemens NX", "3D Printing", "Git", "High Voltage"],
    heroImage: {
      src: "/experience/ecocar/EcoCAR.png",
      alt: "EcoCAR Vehicle Hardware Integration at Mississippi State University",
      caption: "EcoCAR Innovation Challenge · MSU",
    },
    // Add team or lab photos/videos to public/experience/ecocar/ and list them here:
    gallery: [
      { type: "image", src: "/experience/ecocar/Ecocar.jpeg", caption: "Vehicle Hardware Integration subteam" },
      // { type: "image", src: "/experience/ecocar/sensor-cart.jpg", caption: "Sensor cart fabrication & testing" },
    ],
    attachments: [],
  },
  {
    slug: "cavs-autonomous-vehicles",
    title: "Undergraduate Researcher",
    organization: "Center for Advanced Vehicular Systems (CAVS) · Mississippi State University",
    period: "Jan 2026 — Present",
    category: "Robotics & autonomy",
    summary:
      "Developing autonomous vehicle research across four distinct projects—from perception-based off-road convoys and 1/8-scale RC hardware integration to UAV-assisted map recovery and multi-agent path planning.",
    details: [
      "Engineer a perception-based leader-follower architecture for off-road convoys with minimal V2V communication, utilizing Camera-LiDAR fusion and progressing from ArUco to ML vehicle detection while maintaining independent local autonomy.",
      "Design mechanical sensor mounts and server heat exhausts for autonomous vehicles in SolidWorks, executing full embedded hardware integration (Jetson, LiDAR, camera, IMU) on 1/8-scale RC platforms applying DFM principles.",
      "Lead UAV-assisted map recovery research for AGVs, achieving 80% success across 50 MAVS simulation trials before deploying hardware on a Jetson-powered RC platform with ROS2, Nav2, and DLIO LiDAR-IMU SLAM.",
      "Benchmarked centralized vs. decentralized multi-agent navigation using CBS path planning, MAVS, and the NATURE stack.",
    ],
    subprojects: [
      {
        id: "leader-follower",
        title: "Perception-Based Leader–Follower Off-Road Convoy",
        status: "Current",
        summary:
          "Autonomous off-road convoy architecture operating with minimal V2V communication while preserving independent local obstacle avoidance and navigation.",
        highlights: [
          "Fused Camera and LiDAR perception pipelines to track the lead vehicle across unstructured off-road terrain.",
          "Progressed detection from fiducial ArUco tracking to ML-based vehicle detection for robust outdoor operation.",
          "Preserved independent local autonomy on the follower platform so each vehicle negotiates terrain safely without continuous V2V links.",
        ],
        skills: ["Camera-LiDAR Fusion", "ROS2", "ML Detection", "ArUco", "Off-Road Autonomy"],
        // Drop RViz/rosbag screen recordings (.mp4) or test photos in public/experience/cavs/leader-follower/
        media: [
          { type: "video", src: "/experience/cavs/leader-follower/rosbag.mp4", caption: "RViz2 rosbag replay — Camera-LiDAR tracking" },
          // { type: "image", src: "/experience/cavs/leader-follower/field-test.jpg", caption: "Off-road convoy hardware test" },
        ],
        documents: [
          // { label: "Leader-Follower Research Poster (PDF)", url: "/experience/cavs/leader-follower/poster.pdf", type: "pdf" },
        ],
      },
      {
        id: "rc-hardware-integration",
        title: "1/8-Scale Autonomous RC Platform & Custom Sensor Mounts",
        status: "Hardware & CAD",
        summary:
          "Mechanical design and full embedded systems integration converting 1/8-scale RC vehicles into repeatable autonomy testbeds.",
        highlights: [
          "Designed custom sensor mounts, compute enclosures, and server heat exhausts in SolidWorks applying DFM principles for 3D printing and fast field serviceability.",
          "Executed full embedded hardware integration of NVIDIA Jetson, LiDAR, monocular/depth camera, IMU, and power distribution on 1/8-scale RC platforms.",
        ],
        skills: ["SolidWorks", "DFM", "3D Printing", "NVIDIA Jetson", "Hardware Integration"],
        // Lead with assembled RC car photo + 1–2 hero STL mounts in public/experience/cavs/rc-integration/
        media: [
           { type: "image", src: "/experience/cavs/rc-integration/rc_1.JPG", caption: "Assembled autonomous RC platform with Jetson, LiDAR, camera & IMU" },
           { type: "image", src: "/experience/cavs/rc-integration/rc_2.JPG", caption: "Assembled autonomous RC platform with Jetson, LiDAR, camera & IMU" },
           { type: "image", src: "/experience/cavs/rc-integration/rc_3.JPG", caption: "Assembled autonomous RC platform with Jetson, LiDAR, camera & IMU" },
           { type: "image", src: "/experience/cavs/rc-integration/rc_4.JPG", caption: "Assembled autonomous RC platform with Jetson, LiDAR, camera & IMU" },
          // { type: "stl", src: "/experience/cavs/rc-integration/lidar-mount.stl", caption: "Custom SolidWorks LiDAR & camera mount (interactive 3D STL)" },
        ],
      },
      {
        id: "uav-map-recovery",
        title: "UAV-Assisted Map Recovery for Autonomous Ground Vehicles",
        status: "Simulation → Hardware",
        summary:
          "Cross-agent localization recovery using aerial map priors when ground vehicles lose SLAM registration in degraded environments.",
        highlights: [
          "Achieved an 80% recovery success rate across 50 off-road MAVS simulation trials.",
          "Deployed the localization and navigation stack to a Jetson-powered RC testbed running ROS2, Nav2, and DLIO LiDAR-IMU SLAM.",
        ],
        skills: ["ROS2", "Nav2", "DLIO SLAM", "MAVS", "NVIDIA Jetson"],
        // Drop symposium poster PNG/PDF or simulation clip in public/experience/cavs/uav-map-recovery/
        media: [
          { type: "image", src: "/experience/cavs/uav-map-recovery/poster.png", caption: "UAV-assisted map recovery research poster" },
          { type: "image", src: "/experience/cavs/uav-map-recovery/presentation.png", caption: "UAV-assisted map recovery research presentation" },
          { type: "video", src: "/experience/cavs/uav-map-recovery/uav-map.mp4", caption: "MAVS simulation & DLIO SLAM recovery clip" },
        ],
        documents: [
          { label: "UAV Map Recovery Poster (PDF)", url: "/experience/cavs/uav-map-recovery/poster.pdf", type: "pdf" },
        ],
      },
      {
        id: "multi-agent-navigation",
        title: "Centralized vs. Decentralized Multi-Agent Navigation",
        status: "Benchmarking",
        summary:
          "Comparative study of coordination strategies for autonomous ground vehicles navigating shared off-road environments.",
        highlights: [
          "Benchmarked centralized Conflict-Based Search (CBS) path planning against decentralized navigation policies.",
          "Evaluated scalability, collision avoidance, and mission completion across MAVS and the NATURE autonomy stack.",
        ],
        skills: ["CBS Path Planning", "MAVS", "NATURE Stack", "Multi-Agent Systems"],
        media: [
          { type: "image", src: "/experience/cavs/multi-agent/poster.png", caption: "CBS vs. decentralized multi-agent simulation research poster" },
          // { type: "video", src: "/experience/cavs/multi-agent/cbs-demo.mp4", caption: "CBS vs. decentralized multi-agent simulation" },
        ],
        documents: [
          { label: "CBS vs. decentralized multi-agent simulation Poster (PDF)", url: "/experience/cavs/multi-agent/poster.pdf", type: "pdf" },
        ],
      },
    ],
    skills: ["ROS2", "Nav2", "SLAM", "Camera-LiDAR Fusion", "NVIDIA Jetson", "SolidWorks", "MAVS", "NATURE"],
    heroImage: {
      src: "/experience/cavs/CAVS.png",
      alt: "Center for Advanced Vehicular Systems autonomous RC vehicle platform",
      caption: "CAVS · Autonomous RC Testbed",
    },
    attachments: [],
  },
  {
    slug: "additive-manufacturing-research",
    title: "Undergraduate Research Assistant",
    organization: "Industrial & Systems Engineering · Mississippi State University",
    period: "Aug 2025 — Nov 2025",
    category: "Advanced manufacturing",
    summary:
      "Designing structural lattice components across FDM, resin, and metal additive manufacturing to support ceramic nanocomposite fracture toughness research.",
    details: [
      "Designed structural lattice components using FDM, resin, and metal additive manufacturing to support BCM research on ceramic nanocomposite fracture toughness.",
      "Concurrently managed lab procurement and technical additive manufacturing workshops.",
    ],
    skills: ["Lattice Design", "FDM", "Resin Printing", "Metal Additive Manufacturing"],
    heroImage: {
      src: "/experience/additive-mfg/Lattice.png",
      alt: "Representative ceramic lattice structure for additive manufacturing research",
      caption: "Representative ceramic lattice structure",
    },
    attachments: [],
  },
  {
    slug: "usda-product-design",
    title: "Product Design Research Intern",
    organization: "USDA REEU — AI2F Summer Research Program · Mississippi State University",
    period: "Jun 2025 — Aug 2025",
    category: "Product design",
    summary:
      "Engineered a modular, AI-enabled field device from concept to deployment in SolidWorks, delivering an integrated hardware prototype for downstream PhD research.",
    details: [
      "Engineered a modular, AI-enabled field device from concept to deployment in SolidWorks through iterative prototyping.",
      "Delivered a fully integrated hardware prototype for downstream PhD research and presented findings at an undergraduate symposium.",
    ],
    retrospective: {
      title: "Design retrospective — what I’d improve today",
      intro:
        "This was my first full concept-to-prototype SolidWorks build. Looking back with subsequent CSWP, Siemens NX, and vehicle integration experience, I would refine three areas:",
      points: [
        "Ergonomics and weight distribution came second to packaging. The screen, computer, cameras and battery all sit above a single grip, so tilting the device puts torque on the wrist, and the side-mounted camera pulls it off-center. Today I’d use a two-handed, tablet-style layout with grips on both sides and the battery placed low, between the hands.",
        "The camera and cables feel added on rather than designed in. The side camera has its own external holder, and loose cables are exposed to snagging and strain at the connectors, with small hooks doing limited management. I’d move the camera inside the main enclosure, route the wiring through internal channels, and keep the battery, ports and camera accessible for service.",
        "The design wasn’t optimized for assembly. It relies on threaded fasteners, and the protruding bolts and nuts at the base of the grip could rub or catch the user’s hand. I’d combine parts, use snap fits and locating features for covers and the camera mount, and keep screws with recessed heads or heat-set inserts for load-bearing joints.",
      ],
      takeaway:
        "I designed around fitting the components together. Today I’d start with how the user holds, operates, and assembles the device, then package the electronics around that.",
    },
    skills: [
      "SolidWorks",
      "Design for Manufacturing & Assembly (DFMA)",
      "Iterative Design",
      "Product Design",
      "Hardware Prototyping",
    ],
    heroImage: {
      src: "/experience/usda-reeu/REEU.jpg",
      alt: "Modular AI-enabled field device prototype built for USDA REEU",
      caption: "USDA REEU · Integrated Field Prototype",
    },
    // Drop actual prototype photos and STL models into public/experience/usda-reeu/
    gallery: [
       { type: "image", src: "/experience/usda-reeu/prototype.jpg", caption: "Assembled field hardware prototype" },
       { type: "image", src: "/experience/usda-reeu/prototype2.JPG", caption: "Assembled digital field hardware prototype" },
       { type: "stl", src: "/experience/usda-reeu/assembly.STL", caption: "SolidWorks enclosure & frame assembly (3D STL)" },
    ],
    // Drop your technical report PDF into public/experience/usda-reeu/ and uncomment:
    attachments: [
       { label: "USDA REEU Technical Report (PDF)", url: "/experience/usda-reeu/technical-report.pdf", type: "pdf" },
    ],
  },
  {
    slug: "istvs-localization-research",
    title: "Undergraduate Research Assistant",
    organization: "ISTVS Student Chapter · Mississippi State University",
    period: "Feb 2025 — Apr 2025",
    category: "Vehicle localization",
    summary:
      "Benchmarked GPS-only vs. GPS/IMU sensor fusion localization on a Polaris MRZR in off-road environments.",
    details: [
      "Benchmarked GPS-only vs. GPS/IMU sensor fusion localization on a Polaris MRZR in off-road environments.",
    ],
    skills: ["GPS", "IMU", "Sensor Fusion", "Polaris MRZR"],
    heroImage: {
      src: "/experience/istvs-research/ISTVS-Research.png",
      alt: "Polaris MRZR off-road GPS/IMU localization testing",
      caption: "ISTVS · Polaris MRZR Field Testing",
    },
    // Drop your field photo or research poster in public/experience/istvs-research/
    gallery: [
       { type: "image", src: "/experience/istvs-research/poster.jpg", caption: "GPS vs. GPS/IMU localization research poster" },
    ],
    attachments: [
      // { label: "Localization Research Poster (PDF)", url: "/experience/istvs-research/poster.pdf", type: "pdf" },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "nonlinear-model-predictive-control",
    title: "Non-Linear Model Predictive Control (MPC)",
    organization: "Autonomous Controls Project",
    period: "Ongoing",
    category: "Dynamics & control",
    summary:
      "First-principles inverted pendulum dynamics, custom RK4 physics engine, and constrained discrete-time non-linear MPC in CasADi for hardware deployment.",
    details: [
      "Derived non-linear state-space dynamics for an inverted pendulum from first-principles mechanics and built a custom RK4 physics simulation engine.",
      "Formulated a discrete-time non-linear MPC controller in CasADi solving constrained real-time optimization while enforcing state and input limits for hardware deployment.",
    ],
    skills: ["Python", "NumPy", "CasADi", "RK4", "Non-Linear Control"],
    repos: [
      { label: "MPC Repository (GitHub)", url: "https://github.com/prashant-bhattarai/MPC" },
    ],
    heroImage: {
      src: "/projects/mpc/MPC.png",
      alt: "Non-linear MPC inverted pendulum simulation and constraint trajectories",
      caption: "CasADi Non-Linear MPC · RK4 Simulation",
    },
    gallery: [
      // { type: "video", src: "/projects/mpc/swing-up.mp4", caption: "Inverted pendulum swing-up & stabilization (RK4 + CasADi)" },
      // { type: "image", src: "/projects/mpc/trajectories.png", caption: "State & control input trajectories with active constraints" },
    ],
    attachments: [],
  },
  {
    slug: "synthetic-data-object-detection",
    title: "Synthetic Data Generation & Object Detection",
    organization: "Simulation & Perception Project",
    period: "Ongoing",
    category: "Simulation to reality",
    summary:
      "Synthetic-data pipeline in NVIDIA Isaac Sim Replicator and YOLO11s detector for fallen boxes, paired with a ROS2 inference node.",
    details: [
      "Built a synthetic-data pipeline in NVIDIA Isaac Sim Replicator and trained a YOLO11s detector for fallen boxes (0.99 val mAP50–95).",
      "Diagnosed a sim-to-real gap and iterated on the dataset while developing a ROS2 inference node.",
    ],
    skills: ["Isaac Sim", "YOLO11", "Python", "ROS2", "Synthetic Data"],
    repos: [
      { label: "Isaac Sim Synthetic Data (GitHub)", url: "https://github.com/prashant-bhattarai/Isaac_Sim_Synthetic_Data" },
    ],
    heroImage: {
      src: "/projects/synthetic-data/IsaacSim.jpg",
      alt: "NVIDIA Isaac Sim Replicator synthetic dataset scene",
      caption: "NVIDIA Isaac Sim · Replicator Scene",
    },
    gallery: [],
    attachments: [],
  },
  {
    slug: "robotics-perception",
    title: "Computer Vision & Robotics Perception",
    organization: "Robotics Perception Project",
    period: "Jun 2026",
    category: "Perception systems",
    summary:
      "C++ perception pipeline for AMR docking with real-time 6-DoF pose estimation under occlusion, paired with a vision-based safety interlock.",
    details: [
      "Developed a C++ perception pipeline for AMR docking using OpenCV’s solvePnP on multi-marker ArUco grids for real-time 6-DoF pose estimation under heavy occlusion, fused with a 6-state Kalman filter to eliminate tracking jitter.",
      "Built a vision-based safety interlock using MOG2 background subtraction and centroid tracking, cutting processed pixel area by over 60%.",
    ],
    skills: ["C++", "OpenCV", "ArUco", "Kalman Filtering", "Pose Estimation"],
    repos: [
      { label: "Fiducial Docking System (GitHub)", url: "https://github.com/prashant-bhattarai/Fiducial_Docking_System" },
      { label: "Intrusion Detection Safety Interlock (GitHub)", url: "https://github.com/prashant-bhattarai/Intrusion-Detection" },
    ],
    heroImage: {
      src: "/projects/robotics-perception/Perception.png",
      alt: "C++ OpenCV 6-DoF ArUco docking pose estimation and safety interlock",
      caption: "C++ OpenCV · 6-DoF Pose & Safety Interlock",
    },
    gallery: [
      // { type: "video", src: "/projects/robotics-perception/aruco-docking.mp4", caption: "6-DoF ArUco pose tracking under partial occlusion" },
      // { type: "image", src: "/projects/robotics-perception/kalman-plot.png", caption: "Raw solvePnP vs. 6-state Kalman-filtered pose" },
      // { type: "video", src: "/projects/robotics-perception/intrusion-interlock.mp4", caption: "MOG2 safety interlock with ROI & centroid tracking" },
    ],
    attachments: [],
  },
];

export const leadership: PortfolioEntry[] = [
  {
    slug: "advanced-manufacturing-society",
    title: "Chief of Additive Manufacturing",
    organization: "Advanced Manufacturing Society",
    period: "Feb 2025 — Present",
    category: "Leadership & education",
    summary:
      "Leading hands-on technical workshops on additive manufacturing, 3D modeling, and manual/CNC machining for 250+ students.",
    details: [
      "Lead hands-on technical workshops on additive manufacturing, 3D modeling, and manual/CNC machining.",
      "Expose 250+ students to industrial fabrication workflows and SolidWorks certification training.",
    ],
    skills: ["Additive Manufacturing", "3D Modeling", "CNC Machining", "SolidWorks"],
    heroImage: {
      src: "/experience/ams/AMS.jpg",
      alt: "Advanced Manufacturing Society hands-on workshop at Mississippi State University",
      caption: "Advanced Manufacturing Society · MSU",
    },
    // Drop workshop photos into public/experience/ams/
    gallery: [
       { type: "image", src: "/experience/ams/workshop-1.png", caption: "Additive manufacturing & CAD workshop" },
    ],
    attachments: [
       { label: "Additive Manufacturing Workshop 1", url: "/experience/ams/technical-report.pdf", type: "pdf" },
       { label: "Additive Manufacturing Workshop 2", url: "/experience/ams/technical-report2.pdf", type: "pdf" },
    ],
  },
  {
    slug: "istvs-vice-president",
    title: "Vice President",
    organization: "International Society for Terrain-Vehicle Systems (ISTVS)",
    period: "Apr 2025 — Present",
    category: "Leadership & terramechanics",
    summary:
      "Co-organized the inaugural ISTVS competition with Virginia Tech and Pretoria (3rd overall), optimizing wheel performance via SolidWorks and YADE DEM.",
    details: [
      "Co-organized the inaugural ISTVS competition with Virginia Tech and Pretoria, placing 3rd overall.",
      "Modeled wheels in SolidWorks and ran YADE DEM simulations to optimize rolling resistance and drawbar pull.",
    ],
    skills: ["SolidWorks", "YADE DEM", "Wheel Design", "Terramechanics"],
    heroImage: {
      src: "/experience/istvs-vp/ISTVS-VP.jpg",
      alt: "ISTVS Student Competition wheel design and team",
      caption: "ISTVS Competition · 3rd Place Overall",
    },
    // Drop team/competition photos into public/experience/istvs-vp/
    gallery: [
       { type: "image", src: "/experience/istvs-vp/ISTVS_01.jpg", caption: "ISTVS competition tyres" },
       { type: "image", src: "/experience/istvs-vp/ISTVS-VP.jpg", caption: "ISTVS competition" },
    ],
    // Drop your 3rd-place technical report PDF into public/experience/istvs-vp/ and uncomment:
    attachments: [
       { label: "ISTVS Technical Report (PDF)", url: "/experience/istvs-vp/technical-report.pdf", type: "pdf" },
    ],
  },
];

export const skillGroups = [
  {
    title: "Robotics & Autonomy",
    skills: ["ROS2", "Nav2", "SLAM", "Sensor Fusion", "Path Planning", "Hardware Integration", "MAVS", "NATURE"],
  },
  {
    title: "Programming & Software",
    skills: [
      "Python",
      "C/C++",
      "MATLAB",
      "Simulink",
      "RoadRunner",
      "Linux",
      "Docker/Podman",
      "Git",
      "OpenCV",
      "NumPy",
      "CasADi",
      "Isaac Sim",
    ],
  },
  {
    title: "Mechanical & Manufacturing",
    skills: ["SolidWorks", "Siemens NX", "Fusion", "FEA", "GD&T", "DFM", "CNC/CAM"],
  },
  {
    title: "Quality & Process Engineering",
    skills: ["Six Sigma Green Belt", "DMAIC", "SPC", "Process Capability (Cp/Cpk)", "Root Cause Analysis", "Lean", "5S"],
  },
];

export const certifications: Certification[] = [
  {
    code: "CSWP",
    title: "SOLIDWORKS Professional",
    issuer: "Dassault Systèmes",
    url: "/certificates/CSWP.pdf",
  },
  {
    code: "CSWA",
    title: "SOLIDWORKS Associate",
    issuer: "Dassault Systèmes",
    url: "/certificates/CSWA.pdf",
  },
  {
    code: "CSWA-AM",
    title: "Additive Manufacturing",
    issuer: "Dassault Systèmes",
    url: "/certificates/CSWA AM.pdf",
  },
  {
    code: "ACE",
    title: "CNC Machining",
    issuer: "America’s Cutting Edge",
    url: "/certificates/Institute ACE Certification.pdf",
  },
  {
    code: "SIX SIGMA",
    title: "Green Belt",
    issuer: "Quality & Process",
    url: "/certificates/Six Sigma Certificate.pdf",
  },
  {
    code: "GD&T",
    title: "Geometric Dimensioning",
    issuer: "ASME Y14.5",
    // Drop GD&T.pdf in public/certificates/ and uncomment:
    // url: "/certificates/GD&T.pdf",
  },
];
