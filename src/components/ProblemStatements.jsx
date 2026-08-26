import { useState, useMemo } from 'react';
import {
  Brain, Activity, Rocket, Landmark, HeartPulse, Sprout,
  Car, Truck, Bot, Leaf, Compass, Sun, Shield,
  GraduationCap, AlertTriangle, Gamepad2, Layers, Coins,
  Search, Filter, X, ExternalLink, Download, Tag
} from 'lucide-react';

const themes = [
  {
    id: 'BIST-SIH01',
    title: 'Smart Automation',
    category: 'Software Edition',
    group: 'AI & Smart Tech',
    icon: Brain,
    color: 'from-purple-500 to-indigo-600',
    description: 'Intelligent use of resources combining AI/ML to explore diverse data sources and extract valuable automated insights.',
    details: 'Develop AI-driven autonomous workflows, automated document processing, predictive intelligence, and natural language interfaces for enterprise and societal operations. Focus on minimizing repetitive manual overhead using modern machine learning and computer vision architectures.',
    suggestedTech: 'Python, PyTorch, LangChain, OpenCV, FastAPI, React',
  },
  {
    id: 'BIST-SIH02',
    title: 'Fitness & Sports',
    category: 'Software Edition',
    group: 'Social & Health',
    icon: Activity,
    color: 'from-rose-500 to-red-600',
    description: 'Innovative digital platforms to boost physical fitness activities, posture tracking, athletic training, and wellness assistance.',
    details: 'Create real-time computer-vision powered workout posture assistants, AI coaching assistants, gamified community fitness platforms, injury risk assessors, or athlete performance trackers for grassroots sports programs across institutions.',
    suggestedTech: 'TensorFlow.js, MediaPipe, React Native, WebRTC',
  },
  {
    id: 'BIST-SIH03',
    title: 'Space Technology',
    category: 'Hardware Edition',
    group: 'Deep Tech',
    icon: Rocket,
    color: 'from-blue-600 to-violet-700',
    description: 'Applications in satellite data processing, telemetry analysis, rover mobility, and Earth observation beyond the atmosphere.',
    details: 'Design satellite imagery analysis pipelines for environmental mapping, ground station communication decoders, orbital debris trackers, or miniature payload telemetry loggers compatible with CubeSat and geospatial data standards.',
    suggestedTech: 'GIS APIs, Python, GDAL, Embedded C/C++, Rust',
  },
  {
    id: 'BIST-SIH04',
    title: 'Heritage & Culture',
    category: 'Software Edition',
    group: 'Social & Heritage',
    icon: Landmark,
    color: 'from-amber-500 to-yellow-600',
    description: 'Digital preservation, immersive AR/VR tours, and interactive portals showcasing Indian civilizational history and monuments.',
    details: 'Build 3D virtual exploration of historical monuments, AI translation tools for ancient scripts, digitized craft preservation platforms, and interactive cultural heritage learning games that connect youth with indigenous art and architecture.',
    suggestedTech: 'Three.js, WebXR, React, Node.js, NLP models',
  },
  {
    id: 'BIST-SIH05',
    title: 'MedTech / BioTech / HealthTech',
    category: 'Hardware Edition',
    group: 'Social & Health',
    icon: HeartPulse,
    color: 'from-red-500 to-pink-600',
    description: 'Cutting-edge digital health devices, remote vital monitors, diagnostic assistants, and healthcare management systems.',
    details: 'Develop non-invasive IoT vital monitoring devices, rural telemedicine diagnostic kiosks, AI-powered radiological screening aids, smart emergency response dispatchers, or cold-chain pharmaceutical tracking systems.',
    suggestedTech: 'ESP32, Arduino, Flutter, WebSockets, FHIR standards',
  },
  {
    id: 'BIST-SIH06',
    title: 'Agriculture, FoodTech & Rural Development',
    category: 'Software Edition',
    group: 'Social & Green',
    icon: Sprout,
    color: 'from-emerald-500 to-green-600',
    description: 'Precision farming, crop disease detection, mandi price forecasting, and efficient agricultural supply chain logistics.',
    details: 'Build precision agriculture mobile apps with offline support, drone imagery analysis for soil and moisture mapping, direct-to-consumer farm produce marketplaces, or smart storage humidity/temperature controllers to prevent harvest spoilage.',
    suggestedTech: 'YOLOv8, Flutter, Firebase, Satellite APIs',
  },
  {
    id: 'BIST-SIH07',
    title: 'Smart Vehicles',
    category: 'Hardware Edition',
    group: 'Deep Tech',
    icon: Car,
    color: 'from-cyan-500 to-blue-600',
    description: 'Connected vehicle telemetry, ADAS safety warning systems, EV battery management, and collision avoidance hardware.',
    details: 'Prototype driver drowsiness and distraction detectors, smart CAN-bus data loggers, EV charging slot reservation and battery degradation analyzers, or autonomous vehicle lane/obstacle tracking modules.',
    suggestedTech: 'ROS, OpenCV, Raspberry Pi, CAN-bus Shield, C++',
  },
  {
    id: 'BIST-SIH08',
    title: 'Transportation & Logistics',
    category: 'Software Edition',
    group: 'AI & Smart Tech',
    icon: Truck,
    color: 'from-orange-500 to-amber-600',
    description: 'Solving urban transit congestion, dynamic route scheduling, freight optimization, and multimodal public transit tracking.',
    details: 'Develop algorithms for fleet dispatching, real-time public bus crowd density monitors, dynamic tolling simulations, and warehouse inventory tracking systems with RFID/QR automation.',
    suggestedTech: 'Graph Algorithms, Mapbox, PostGIS, Golang, React',
  },
  {
    id: 'BIST-SIH09',
    title: 'Robotics and Drones',
    category: 'Hardware Edition',
    group: 'Deep Tech',
    icon: Bot,
    color: 'from-indigo-600 to-cyan-600',
    description: 'Autonomous robotic vehicles, disaster search-and-rescue UAVs, warehouse robotics, and agricultural spray drones.',
    details: 'Design autonomous path-planning robotic rovers, search-and-rescue drone payload systems with live video telemetry, obstacle avoidance rovers using LiDAR/ultrasonic arrays, or robotic arms for precision sorting.',
    suggestedTech: 'ROS2, PX4, STM32, Arduino, Python, SLAM',
  },
  {
    id: 'BIST-SIH10',
    title: 'Clean & Green Technology',
    category: 'Hardware Edition',
    group: 'Social & Green',
    icon: Leaf,
    color: 'from-teal-500 to-emerald-600',
    description: 'Automated waste segregation, sewage monitoring, air pollution tracking, and carbon offset auditing systems.',
    details: 'Build automated AI-powered dry/wet/e-waste segregation bins, real-time river and drain water quality sensor nodes, particulate matter air quality heatmaps, or campus circular-economy waste tracking dashboards.',
    suggestedTech: 'IoT Sensors, NodeMCU, Edge AI, MQTT, React',
  },
  {
    id: 'BIST-SIH11',
    title: 'Tourism',
    category: 'Software Edition',
    group: 'Social & Heritage',
    icon: Compass,
    color: 'from-sky-500 to-blue-600',
    description: 'Smart itinerary builders, multilingual travel assistants, eco-tourism promotion, and tourist safety distress networks.',
    details: 'Create AI-driven personalized travel recommendation engines, verified homestay tourism platforms, geo-fenced tourist SOS systems, and digital guides highlighting off-beat cultural destinations across Madhya Pradesh and India.',
    suggestedTech: 'React, Next.js, Vector Search, Geolocation APIs',
  },
  {
    id: 'BIST-SIH12',
    title: 'Renewable / Sustainable Energy',
    category: 'Hardware Edition',
    group: 'Social & Green',
    icon: Sun,
    color: 'from-amber-400 to-orange-500',
    description: 'Solar panel efficiency optimization, microgrid load balancers, energy storage monitors, and smart power meters.',
    details: 'Implement IoT-enabled rooftop solar energy yield predictors, automatic solar panel dust detection & cleaning triggers, smart peer-to-peer renewable energy trading ledgers, or industrial energy conservation trackers.',
    suggestedTech: 'Current Sensors (ACS712), Microcontrollers, Time-Series DB',
  },
  {
    id: 'BIST-SIH13',
    title: 'Blockchain & Cybersecurity',
    category: 'Software Edition',
    group: 'AI & Smart Tech',
    icon: Shield,
    color: 'from-slate-500 to-indigo-700',
    description: 'Decentralized identity, tamper-proof academic credentials, zero-trust network defenses, and threat intelligence.',
    details: 'Develop blockchain-verified digital degree and marksheet credential systems, phishing attack detection browser extensions, decentralized voting proofs, or smart contract auditing tools for financial security.',
    suggestedTech: 'Solidity, Ethereum/Polygon, Web3.js, Rust, Python',
  },
  {
    id: 'BIST-SIH14',
    title: 'Smart Education',
    category: 'Software Edition',
    group: 'Social & Health',
    icon: GraduationCap,
    color: 'from-blue-500 to-indigo-600',
    description: 'Adaptive learning tutors, AI exam evaluators, virtual interactive science labs, and accessible tools for special needs.',
    details: 'Build gamified adaptive learning systems that adjust to student learning speeds, voice-assisted educational platforms in regional Indian languages, VR science experiments, and automatic code evaluation sandboxes.',
    suggestedTech: 'Next.js, Python, Whisper AI, WebRTC, Docker',
  },
  {
    id: 'BIST-SIH15',
    title: 'Disaster Management',
    category: 'Hardware Edition',
    group: 'Social & Health',
    icon: AlertTriangle,
    color: 'from-red-600 to-amber-600',
    description: 'Early warning flood/landslide sensors, emergency mesh communications, disaster relief supply coordinators, and evacuation maps.',
    details: 'Create LoRa-based offline emergency mesh networks for flood-hit areas, real-time drone reconnaissance map stitchers for first responders, crowd-sourced crisis relief coordination portals, and early landslide seismic monitors.',
    suggestedTech: 'LoRaWAN, ESP32, Leaflet.js, WebSockets, Python',
  },
  {
    id: 'BIST-SIH16',
    title: 'Games & Toys',
    category: 'Software Edition',
    group: 'Social & Heritage',
    icon: Gamepad2,
    color: 'from-fuchsia-500 to-pink-600',
    description: 'Educational STEM gaming, strategic board games grounded in Indian civilization, and interactive physical-digital toys.',
    details: 'Develop mobile and web-based games that teach algorithmic thinking, Vedic mathematics, physics fundamentals, or interactive smart toys that respond to children voice inputs for cognitive development.',
    suggestedTech: 'Unity, Godot, React, WebGL, Canvas API',
  },
  {
    id: 'BIST-SIH17',
    title: 'Miscellaneous',
    category: 'Software Edition',
    group: 'Deep Tech',
    icon: Layers,
    color: 'from-purple-600 to-blue-600',
    description: 'Cross-disciplinary open innovation tackling campus challenges, retail automation, and specialized utility tools.',
    details: 'Propose open-ended inventive software or hardware solutions that solve critical pain points in civic infrastructure, hostel management, library logistics, or innovative consumer digital utilities.',
    suggestedTech: 'Any stack of choice (MERN, Flutter, Django, Golang)',
  },
  {
    id: 'BIST-SIH18',
    title: 'Fintech',
    category: 'Software Edition',
    group: 'AI & Smart Tech',
    icon: Coins,
    color: 'from-yellow-500 to-amber-600',
    description: 'UPI innovation, micro-finance credit scoring for rural unbanked, fraud anomaly detection, and automated budget engines.',
    details: 'Build AI-assisted voice-based payment apps for non-literate users, UPI transaction failure auto-reconciliation systems, alternative credit assessment algorithms for MSMEs, or automated personal wealth management planners.',
    suggestedTech: 'Python, React, PostgreSQL, Secure OAuth, Fastify',
  },
];

const filterCategories = ['All Themes', 'Software Edition', 'Hardware Edition', 'AI & Smart Tech', 'Deep Tech', 'Social & Green'];

function Modal({ theme, onClose }) {
  if (!theme) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.color} flex items-center justify-center shrink-0 shadow-md`}>
              <theme.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-bist-gold/15 text-bist-gold border border-bist-gold/30">
                  {theme.id}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-bist-navy/50 text-bist-royal border border-bist-navy-light/40">
                  {theme.category}
                </span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary">{theme.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-left">
          <div>
            <h4 className="text-xs uppercase tracking-wider text-bist-gold font-semibold mb-1">Theme Overview</h4>
            <p className="text-text-secondary leading-relaxed text-sm md:text-base">{theme.details}</p>
          </div>

          <div className="bg-dark-900/60 rounded-xl p-4 border border-bist-gold/15">
            <h4 className="text-xs uppercase tracking-wider text-text-primary font-semibold mb-1.5 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-bist-gold" /> Recommended Technology Stack
            </h4>
            <p className="text-sm font-mono text-bist-gold-light">{theme.suggestedTech}</p>
          </div>

          <div className="bg-white/3 rounded-xl p-4 border border-white/5 space-y-2">
            <p className="text-xs text-text-muted">
              <strong className="text-text-secondary">SIH Submission Guideline:</strong> Teams must submit a structured 5-slide PPT including problem definition, technical architecture diagram, use case flow, feasibility, and potential impact.
            </p>
            <div className="pt-1 flex items-center gap-3">
              <a
                href="#register"
                onClick={onClose}
                className="text-xs font-bold text-bist-gold hover:underline inline-flex items-center gap-1"
              >
                Register for this theme →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProblemStatements() {
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All Themes');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThemes = useMemo(() => {
    return themes.filter((item) => {
      const matchesFilter =
        activeFilter === 'All Themes' ||
        item.category === activeFilter ||
        item.group === activeFilter;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="themes" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-bist-royal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-bist-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative">
        {/* Header */}
        <div className="w-full flex flex-col items-center justify-center text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-bist-gold/10 border border-bist-gold/25 text-bist-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Aligned with Smart India Hackathon (sih.gov.in)</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary text-center w-full">
            Official <span className="gradient-text">SIH 18 Themes</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-sm sm:text-base text-center">
            Explore all 18 nationwide problem statement categories covering both Software &amp; Hardware editions.
            Select any theme to view detailed specifications and recommended architectures.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-12 w-full max-w-3xl mx-auto flex flex-col items-center gap-5" data-aos="fade-up" data-aos-delay="50">
          {/* Centered Search Bar */}
          <div className="relative w-full max-w-xl mx-auto">
            <Search className="w-4.5 h-4.5 text-bist-gold absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search themes, IDs, or technology keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-dark-800/90 border border-bist-gold/25 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-bist-gold focus:ring-2 focus:ring-bist-gold/20 transition-all shadow-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-bist-gold p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Centered Results Counter Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-800 border border-white/5 text-xs text-text-muted">
            <span>Showing <strong className="text-bist-gold font-bold">{filteredThemes.length}</strong> of 18 SIH Themes</span>
          </div>

          {/* Centered Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-bist-gold mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </div>
            {filterCategories.map((filter) => {
              const count = filter === 'All Themes'
                ? themes.length
                : themes.filter(t => t.category === filter || t.group === filter).length;

              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeFilter === filter
                      ? 'bg-bist-gold text-dark-900 shadow-md shadow-bist-gold/25 font-bold scale-105'
                      : 'bg-dark-800/80 text-text-secondary hover:text-text-primary hover:bg-dark-700 border border-white/5'
                  }`}
                >
                  <span>{filter}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                    activeFilter === filter
                      ? 'bg-dark-900/30 text-dark-900'
                      : 'bg-dark-700 text-bist-gold'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of 18 Themes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
          {filteredThemes.map((theme, i) => (
            <button
              key={theme.id}
              onClick={() => setSelected(theme)}
              className="group text-center glass rounded-2xl p-6 card-hover cursor-pointer border border-white/5 hover:border-bist-gold/30 transition-all flex flex-col justify-between items-center"
              data-aos="fade-up"
              data-aos-delay={(i % 6) * 40}
            >
              <div className="flex flex-col items-center w-full">
                <div className="flex items-center justify-between w-full gap-2 mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${theme.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-md`}>
                    <theme.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-dark-900 text-bist-gold border border-bist-gold/20">
                      {theme.id}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      theme.category === 'Hardware Edition'
                        ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        : 'bg-blue-500/10 text-cyan-400 border border-blue-500/20'
                    }`}>
                      {theme.category === 'Hardware Edition' ? 'Hardware' : 'Software'}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-base font-bold text-text-primary mb-2 leading-tight group-hover:text-bist-gold transition-colors text-center">
                  {theme.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-3 mb-4 text-center">
                  {theme.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between w-full">
                <span className="text-[11px] text-text-secondary font-medium truncate max-w-[180px]">
                  {theme.suggestedTech.split(',')[0]} &amp; more
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-bist-gold group-hover:translate-x-0.5 transition-transform">
                  Details →
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredThemes.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl">
            <p className="text-text-secondary text-base">No themes matched your search "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveFilter('All Themes'); }}
              className="mt-3 text-xs font-semibold text-bist-gold hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* SIH Idea PPT download helper */}
        <div className="mt-12 glass rounded-2xl p-6 border border-bist-gold/20 flex flex-col md:flex-row items-center justify-between gap-4" data-aos="fade-up">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-bist-gold/20 flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 text-bist-gold" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-text-primary">SIH 2026 Idea Presentation Template</h4>
              <p className="text-xs text-text-secondary">Official 5-slide format required for idea screening during internal college rounds.</p>
            </div>
          </div>
          <a
            href="https://sih.gov.in/letters/2026/SIH2026-IDEA-Presentation-Format.pptx"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs !py-2.5 !px-5 whitespace-nowrap flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download Idea PPT Format
          </a>
        </div>
      </div>

      {/* Modal */}
      {selected && <Modal theme={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
