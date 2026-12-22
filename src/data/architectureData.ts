export interface VideoAsset {
  landscape: string;
  portrait?: string;
  poster: string;
  posterPortrait?: string;
  credit: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  category: string;
  location: string;
  year: string;
  shortDescription: string;
  architecturalNarrative: string;
  structuralSystem: string;
  primaryMaterials: string;
  scope: string;
  video: VideoAsset;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  video: VideoAsset;
  secondary?: boolean;
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  video: VideoAsset;
}

export const HERO_VIDEO: VideoAsset = {
  landscape: 'https://videos.pexels.com/video-files/38675652/16428547_3840_2160_30fps.mp4',
  portrait: 'https://videos.pexels.com/video-files/40807361/17436023_2160_3840_30fps.mp4',
  poster:
    'https://images.pexels.com/videos/38675652/architecture-blue-sky-contemporary-architecture-elegant-home-38675652.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
  posterPortrait:
    'https://images.pexels.com/videos/40807361/pexels-photo-40807361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
  credit: 'Alef Morais / Pexels',
};

export const INTRO_VIDEO: VideoAsset = {
  landscape: 'https://videos.pexels.com/video-files/7168645/7168645-uhd_3840_2160_25fps.mp4',
  portrait: 'https://videos.pexels.com/video-files/6221103/6221103-uhd_2160_4096_25fps.mp4',
  poster: 'https://images.pexels.com/videos/7168645/pexels-photo-7168645.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
  posterPortrait:
    'https://images.pexels.com/videos/6221103/pexels-photo-6221103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
  credit: 'Tima Miroshnichenko & cottonbro / Pexels',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'villa-monolith',
    code: 'PRJ — 01',
    name: 'VILLA MONOLITH',
    category: 'Private Residential',
    location: 'Malibu Coast, California',
    year: '2025',
    shortDescription:
      'Cantilevered board-formed concrete volumes anchored into coastal bedrock, framing uninterrupted Pacific horizons.',
    architecturalNarrative:
      'Engineered to withstand severe coastal wind shear while reading as effortless weightless planes. Deep overhangs temper solar gain across floor-to-ceiling low-iron glazing, creating seamless indoor-outdoor continuity.',
    structuralSystem: 'Post-tensioned cast-in-place concrete & concealed steel moment frames',
    primaryMaterials: 'Board-formed architectural concrete, honed travertine, blackened bronze',
    scope: 'Full Architecture, Structural Engineering & Turnkey Construction',
    video: {
      landscape: '/reels/villa-monolith.mp4',
      poster: '/reels/villa-monolith.jpg',
      credit: 'Alef Morais / Pexels',
    },
  },
  {
    id: 'aether-tower',
    code: 'PRJ — 02',
    name: 'AETHER TOWER',
    category: 'Commercial Landmark',
    location: 'Zurich West, Switzerland',
    year: '2025',
    shortDescription:
      'A rhythmic diagrid commercial headquarters defined by precision recessed terraces and acoustic double-skin glazing.',
    architecturalNarrative:
      'Conceived as an urban vertical campus, Aether Tower integrates deep structural loggias that regulate microclimate and frame alpine vistas. Every facade module was prefabricated off-site to millimeter tolerances.',
    structuralSystem: 'Composite structural steel core with perimeter concrete shear piers',
    primaryMaterials: 'Anodized brushed aluminum, structural triple-glazing, Jura limestone',
    scope: 'Architectural Design, Structural Engineering & General Contracting',
    video: {
      landscape: '/reels/aether-tower.mp4',
      poster: '/reels/aether-tower.jpg',
      credit: 'Zetong Li & Marc Espejo / Pexels',
    },
  },
  {
    id: 'pavilion-solstice',
    code: 'PRJ — 03',
    name: 'PAVILION SOLSTICE',
    category: 'Hospitality & Resort',
    location: 'Algarve, Portugal',
    year: '2024',
    shortDescription:
      'Low-slung limestone pavilions arranged around reflection pools, engineered for passive thermal comfort and serenity.',
    architecturalNarrative:
      'Oriented strictly to solar azimuth angles, the hospitality sanctuary pairs monumental masonry walls with delicate cantilevered timber-and-steel roof canopies that float above terraced water courts.',
    structuralSystem: 'Reinforced concrete plinth with long-span structural steel roof trusses',
    primaryMaterials: 'Local Portuguese limestone, raw cedar, brushed marine-grade steel',
    scope: 'Masterplanning, Architecture, Construction Management & Interior Architecture',
    video: {
      landscape: '/reels/pavilion-solstice.mp4',
      poster: '/reels/pavilion-solstice.jpg',
      credit: 'Alef Morais & Nothing Ahead / Pexels',
    },
  },
  {
    id: 'nexus-cantilever',
    code: 'PRJ — 04',
    name: 'NEXUS CANTILEVER',
    category: 'Industrial & Cultural',
    location: 'Frankfurt, Germany',
    year: '2024',
    shortDescription:
      'Exposed structural steel and monolithic concrete volumes engineered for column-free exhibition and studio spans.',
    architecturalNarrative:
      'Celebrating raw engineering honesty, Nexus eliminates interior columns across a 42-meter clear span. Acoustic concrete baffles and clerestory daylight monitors transform industrial utility into museum-grade architecture.',
    structuralSystem: 'Long-span Vierendeel steel trusses on deep micropile foundations',
    primaryMaterials: 'Exposed fair-faced concrete, weathered corten & structural steel',
    scope: 'Structural Engineering, Architecture & Design-Build Execution',
    video: {
      landscape: '/reels/nexus-cantilever.mp4',
      poster: '/reels/nexus-cantilever.jpg',
      credit: 'Simo Herold & Hafize Balcı / Pexels',
    },
  },
  {
    id: 'horizon-estate',
    code: 'PRJ — 05',
    name: 'HORIZON ESTATE',
    category: 'Luxury Residential',
    location: 'Westlake Hills, Austin',
    year: '2025',
    shortDescription:
      'A multi-pavilion stone and glass sanctuary sculpted around limestone ridges and mature live-oak canopies.',
    architecturalNarrative:
      'Built as an enduring generational residence, Horizon Estate steps gently down a terraced escarpment. Precision steel fenestration and geothermal hydronic slabs deliver silent, museum-grade environmental control.',
    structuralSystem: 'Hybrid structural steel frame with insulated concrete shear walls',
    primaryMaterials: 'Split-face Texas limestone, architectural bronze, thermally broken steel',
    scope: 'Turnkey Architecture, Engineering, Construction & Landscape Integration',
    video: {
      landscape: '/reels/horizon-estate.mp4',
      poster: '/reels/horizon-estate.jpg',
      credit: 'Hamza Awan & Alef Morais / Pexels',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'architecture-design',
    index: '01',
    title: 'Architecture & Design',
    tag: 'Primary Discipline',
    summary:
      'Spatial concepting, site-responsive massing, architectural detailing, and 3D BIM coordination crafted for timeless permanence.',
    deliverables: ['Masterplanning & Feasibility', 'Architectural Concept & Schematic', 'BIM & Technical Documentation'],
    video: {
      landscape: 'https://videos.pexels.com/video-files/7168430/7168430-uhd_3840_2160_25fps.mp4',
      poster: 'https://images.pexels.com/videos/7168430/pexels-photo-7168430.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Tima Miroshnichenko / Pexels',
    },
  },
  {
    id: 'residential-construction',
    index: '02',
    title: 'Residential Construction',
    tag: 'Primary Discipline',
    summary:
      'Bespoke luxury villas, hillside estates, and architectural private homes executed with uncompromising site supervision.',
    deliverables: ['Custom Concrete & Steel Homes', 'Complex Terrain & Coastal Builds', 'Turnkey Envelope & MEP Integration'],
    video: {
      landscape: 'https://videos.pexels.com/video-files/19630917/19630917-uhd_3840_2160_60fps.mp4',
      poster:
        'https://images.pexels.com/videos/19630917/advertisement-backyard-bird-s-eye-view-birdonflight-19630917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'binary Ego / Pexels',
    },
  },
  {
    id: 'commercial-construction',
    index: '03',
    title: 'Commercial Construction',
    tag: 'Primary Discipline',
    summary:
      'Flagship corporate headquarters, boutique hospitality developments, and high-performance multi-story structures.',
    deliverables: ['High-Rise & Mid-Rise Structures', 'Curtain Wall & Facade Engineering', 'Strict Schedule & Cost Governance'],
    video: {
      landscape: 'https://videos.pexels.com/video-files/20568183/20568183-uhd_3840_2160_30fps.mp4',
      poster:
        'https://images.pexels.com/videos/20568183/building-cranes-construction-site-high-rise-construction-new-apartment-builds-20568183.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'David Pickup / Pexels',
    },
  },
  {
    id: 'structural-engineering',
    index: '04',
    title: 'Structural Engineering',
    tag: 'Primary Discipline',
    summary:
      'Seismic resilience, long-span cantilevers, geotechnical foundations, and post-tensioned concrete systems engineered in-house.',
    deliverables: ['Deep Foundations & Retention', 'Post-Tensioned & Steel Frames', 'Value Engineering & Load Optimization'],
    video: {
      landscape: 'https://videos.pexels.com/video-files/30810788/13178195_3840_2160_60fps.mp4',
      poster:
        'https://images.pexels.com/videos/30810788/view-of-long-thanh-international-airport-in-vietnam-30810788.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Toàn BDS / Pexels',
    },
  },
  {
    id: 'project-development',
    index: '05',
    title: 'Project Development',
    tag: 'Primary Discipline',
    summary:
      'End-to-end stewardship from land acquisition due diligence and permitting to procurement, commissioning, and handover.',
    deliverables: ['Pre-Construction & Permitting', 'Open-Book Procurement', 'Executive Owner Representation'],
    video: {
      landscape: 'https://videos.pexels.com/video-files/35082942/14862655_1920_1080_60fps.mp4',
      poster: 'https://images.pexels.com/videos/35082942/pexels-photo-35082942.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Nothing Ahead / Pexels',
    },
  },
  {
    id: 'interior-design',
    index: '06',
    title: 'Interior Design',
    tag: 'Complementary Atelier',
    summary:
      'Architectural interior curation, bespoke stonework, millwork, and lighting design aligned seamlessly with the structural shell.',
    deliverables: ['Material & Stone Curation', 'Architectural Lighting Design', 'Custom Joinery & Spatial Styling'],
    secondary: true,
    video: {
      landscape: 'https://videos.pexels.com/video-files/40807458/17436301_3840_2160_30fps.mp4',
      poster:
        'https://images.pexels.com/videos/40807458/architectural-photography-contemporary-home-interior-design-luxury-interiors-40807458.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Alef Morais / Pexels',
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'CONCEPT',
    subtitle: 'Site Intelligence & Architectural Thesis',
    description:
      'Every landmark begins on the land. We analyze topography, solar paths, soil conditions, and zoning envelopes to establish a clear architectural thesis and realistic capital budget.',
    deliverable: 'Geotechnical Brief · Massing Studies · Feasibility Matrix',
    video: {
      landscape: 'https://videos.pexels.com/video-files/38611489/16398609_1920_1080_25fps.mp4',
      poster:
        'https://images.pexels.com/videos/38611489/architecture-building-business-business-building-38611489.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Jakub Zerdzicki / Pexels',
    },
  },
  {
    step: '02',
    title: 'DESIGN',
    subtitle: 'Volumetric Precision & Materiality',
    description:
      'Spatial proportions, structural rhythm, and natural daylighting are refined through full 3D architectural modeling and physical stone, concrete, and metal mockups.',
    deliverable: 'Architectural Package · 3D Digital Twin · Material Palette',
    video: {
      landscape: 'https://videos.pexels.com/video-files/40808151/17436667_1920_1080_30fps.mp4',
      poster: 'https://images.pexels.com/videos/40808151/modern-facade-40808151.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Alef Morais / Pexels',
    },
  },
  {
    step: '03',
    title: 'ENGINEERING',
    subtitle: 'Structural Rigor & Zero-Conflict BIM',
    description:
      'Before a single cubic meter of concrete is poured, our structural and MEP engineers clash-test every steel beam, rebar cage, conduit, and post-tension tendon digitally.',
    deliverable: 'Structural Calculations · Clash-Free BIM · Permit Drawings',
    video: {
      landscape: 'https://videos.pexels.com/video-files/39924255/17034404_2160_3840_30fps.mp4',
      poster:
        'https://images.pexels.com/videos/39924255/pexels-photo-39924255.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
      credit: 'Sergei Starostin / Pexels',
    },
  },
  {
    step: '04',
    title: 'CONSTRUCTION',
    subtitle: 'Disciplined Execution & Field Mastery',
    description:
      'Dedicated site directors, structural inspectors, and master concrete & steel crews execute with military scheduling, laser-verified tolerances, and weekly visual reporting.',
    deliverable: 'Laser-Leveled Structural Shell · QA/QC Logs · Weekly Drone Reels',
    video: {
      landscape: 'https://videos.pexels.com/video-files/14134326/14134326-uhd_3840_2160_25fps.mp4',
      poster: 'https://images.pexels.com/videos/14134326/pexels-photo-14134326.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'utopia 36 / Pexels',
    },
  },
  {
    step: '05',
    title: 'DELIVERY',
    subtitle: 'Commissioning & Generational Handover',
    description:
      'Comprehensive systems testing, facade sealing certification, architectural lighting calibration, and an effortless white-glove handover built to endure for decades.',
    deliverable: 'Commissioning Dossier · As-Built Archive · Structural Warranty',
    video: {
      landscape: 'https://videos.pexels.com/video-files/39576523/16868251_3840_2160_30fps.mp4',
      poster:
        'https://images.pexels.com/videos/39576523/architecture-beach-exterior-home-39576523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
      credit: 'Alef Morais / Pexels',
    },
  },
];

export const WHY_CHOOSE_VIDEOS = {
  foundations: {
    landscape: 'https://videos.pexels.com/video-files/34199756/14495376_2160_3840_30fps.mp4',
    poster: 'https://images.pexels.com/videos/34199756/concrete-34199756.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
    credit: 'SÀI GÒN BÊ TÔNG / Pexels',
  },
  timelapse: {
    landscape: 'https://videos.pexels.com/video-files/9425993/9425993-uhd_3840_2160_30fps.mp4',
    poster:
      'https://images.pexels.com/videos/9425993/building-city-sky-construction-engineering-9425993.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
    credit: 'Site Engine / Pexels',
  },
};

export const INTERIOR_VIDEOS = {
  staircase: {
    landscape: 'https://videos.pexels.com/video-files/38413576/16311811_2160_3840_30fps.mp4',
    poster:
      'https://images.pexels.com/videos/38413576/architectural-detail-luxury-home-minimalist-design-modern-interior-38413576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
    credit: 'Alef Morais / Pexels',
  },
  atrium: {
    landscape: 'https://videos.pexels.com/video-files/38675643/16428573_3840_2160_30fps.mp4',
    poster:
      'https://images.pexels.com/videos/38675643/architectural-design-contemporary-home-double-height-entrance-hall-38675643.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
    credit: 'Alef Morais / Pexels',
  },
  skylight: {
    landscape: 'https://videos.pexels.com/video-files/38675646/16428548_3840_2160_30fps.mp4',
    poster:
      'https://images.pexels.com/videos/38675646/architectural-detail-ceiling-design-contemporary-home-interior-design-38675646.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
    credit: 'Alef Morais / Pexels',
  },
};

export const CLOSING_VIDEO: VideoAsset = {
  landscape: 'https://videos.pexels.com/video-files/14134195/14134195-uhd_3840_2160_25fps.mp4',
  portrait: 'https://videos.pexels.com/video-files/34708753/14711711_1080_1920_60fps.mp4',
  poster: 'https://images.pexels.com/videos/14134195/pexels-photo-14134195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200',
  posterPortrait:
    'https://images.pexels.com/videos/34708753/pexels-photo-34708753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630',
  credit: 'utopia 36 & Nothing Ahead / Pexels',
};
