import { useState, useMemo } from 'react';
import {
  Brain, Activity, Rocket, Landmark, HeartPulse, Sprout,
  Car, Truck, Bot, Leaf, Compass, Sun, Shield,
  GraduationCap, AlertTriangle, Gamepad2, Layers, Coins,
  Search, Filter, X, ExternalLink, Download, Tag
} from 'lucide-react';

const themes = [
  { id: 'BIST-SIH01', title: 'Smart Automation', category: 'Software Edition', group: 'AI & Smart Tech', icon: Brain, description: 'Intelligent use of resources combining AI/ML to explore diverse data sources and extract valuable automated insights.', details: 'Develop AI-driven autonomous workflows, automated document processing, predictive intelligence, and natural language interfaces for enterprise and societal operations.', suggestedTech: 'Python, PyTorch, LangChain, OpenCV, FastAPI, React' },
  { id: 'BIST-SIH02', title: 'Fitness & Sports', category: 'Software Edition', group: 'Social & Health', icon: Activity, description: 'Innovative digital platforms to boost physical fitness activities, posture tracking, athletic training, and wellness assistance.', details: 'Create real-time computer-vision powered workout posture assistants, AI coaching assistants, gamified community fitness platforms, injury risk assessors, or athlete performance trackers.', suggestedTech: 'TensorFlow.js, MediaPipe, React Native, WebRTC' },
  { id: 'BIST-SIH03', title: 'Space Technology', category: 'Hardware Edition', group: 'Deep Tech', icon: Rocket, description: 'Applications in satellite data processing, telemetry analysis, rover mobility, and Earth observation beyond the atmosphere.', details: 'Design satellite imagery analysis pipelines for environmental mapping, ground station communication decoders, orbital debris trackers, or miniature payload telemetry loggers.', suggestedTech: 'GIS APIs, Python, GDAL, Embedded C/C++, Rust' },
  { id: 'BIST-SIH04', title: 'Heritage & Culture', category: 'Software Edition', group: 'Social & Heritage', icon: Landmark, description: 'Digital preservation, immersive AR/VR tours, and interactive portals showcasing Indian civilizational history and monuments.', details: 'Build 3D virtual exploration of historical monuments, AI translation tools for ancient scripts, digitized craft preservation platforms, and interactive cultural heritage learning games.', suggestedTech: 'Three.js, WebXR, React, Node.js, NLP models' },
  { id: 'BIST-SIH05', title: 'MedTech / BioTech / HealthTech', category: 'Hardware Edition', group: 'Social & Health', icon: HeartPulse, description: 'Cutting-edge digital health devices, remote vital monitors, diagnostic assistants, and healthcare management systems.', details: 'Develop non-invasive IoT vital monitoring devices, rural telemedicine diagnostic kiosks, AI-powered radiological screening aids, smart emergency response dispatchers.', suggestedTech: 'ESP32, Arduino, Flutter, WebSockets, FHIR standards' },
  { id: 'BIST-SIH06', title: 'Agriculture, FoodTech & Rural Development', category: 'Software Edition', group: 'Social & Green', icon: Sprout, description: 'Precision farming, crop disease detection, mandi price forecasting, and efficient agricultural supply chain logistics.', details: 'Build precision agriculture mobile apps with offline support, drone imagery analysis for soil and moisture mapping, direct-to-consumer farm produce marketplaces.', suggestedTech: 'YOLOv8, Flutter, Firebase, Satellite APIs' },
  { id: 'BIST-SIH07', title: 'Smart Vehicles', category: 'Hardware Edition', group: 'Deep Tech', icon: Car, description: 'Connected vehicle telemetry, ADAS safety warning systems, EV battery management, and collision avoidance hardware.', details: 'Prototype driver drowsiness and distraction detectors, smart CAN-bus data loggers, EV charging slot reservation and battery degradation analyzers.', suggestedTech: 'ROS, OpenCV, Raspberry Pi, CAN-bus Shield, C++' },
  { id: 'BIST-SIH08', title: 'Transportation & Logistics', category: 'Software Edition', group: 'AI & Smart Tech', icon: Truck, description: 'Solving urban transit congestion, dynamic route scheduling, freight optimization, and multimodal public transit tracking.', details: 'Develop algorithms for fleet dispatching, real-time public bus crowd density monitors, dynamic tolling simulations, and warehouse inventory tracking systems.', suggestedTech: 'Graph Algorithms, Mapbox, PostGIS, Golang, React' },
  { id: 'BIST-SIH09', title: 'Robotics and Drones', category: 'Hardware Edition', group: 'Deep Tech', icon: Bot, description: 'Autonomous robotic vehicles, disaster search-and-rescue UAVs, warehouse robotics, and agricultural spray drones.', details: 'Design autonomous path-planning robotic rovers, search-and-rescue drone payload systems with live video telemetry, obstacle avoidance rovers using LiDAR/ultrasonic arrays.', suggestedTech: 'ROS2, PX4, STM32, Arduino, Python, SLAM' },
  { id: 'BIST-SIH10', title: 'Clean & Green Technology', category: 'Hardware Edition', group: 'Social & Green', icon: Leaf, description: 'Automated waste segregation, sewage monitoring, air pollution tracking, and carbon offset auditing systems.', details: 'Build automated AI-powered dry/wet/e-waste segregation bins, real-time river and drain water quality sensor nodes, particulate matter air quality heatmaps.', suggestedTech: 'IoT Sensors, NodeMCU, Edge AI, MQTT, React' },
  { id: 'BIST-SIH11', title: 'Tourism', category: 'Software Edition', group: 'Social & Heritage', icon: Compass, description: 'Smart itinerary builders, multilingual travel assistants, eco-tourism promotion, and tourist safety distress networks.', details: 'Create AI-driven personalized travel recommendation engines, verified homestay tourism platforms, geo-fenced tourist SOS systems, and digital guides.', suggestedTech: 'React, Next.js, Vector Search, Geolocation APIs' },
  { id: 'BIST-SIH12', title: 'Renewable / Sustainable Energy', category: 'Hardware Edition', group: 'Social & Green', icon: Sun, description: 'Solar panel efficiency optimization, microgrid load balancers, energy storage monitors, and smart power meters.', details: 'Implement IoT-enabled rooftop solar energy yield predictors, automatic solar panel dust detection & cleaning triggers, smart peer-to-peer renewable energy trading ledgers.', suggestedTech: 'Current Sensors (ACS712), Microcontrollers, Time-Series DB' },
  { id: 'BIST-SIH13', title: 'Blockchain & Cybersecurity', category: 'Software Edition', group: 'AI & Smart Tech', icon: Shield, description: 'Decentralized identity, tamper-proof academic credentials, zero-trust network defenses, and threat intelligence.', details: 'Develop blockchain-verified digital degree and marksheet credential systems, phishing attack detection browser extensions, decentralized voting proofs.', suggestedTech: 'Solidity, Ethereum/Polygon, Web3.js, Rust, Python' },
  { id: 'BIST-SIH14', title: 'Smart Education', category: 'Software Edition', group: 'Social & Health', icon: GraduationCap, description: 'Adaptive learning tutors, AI exam evaluators, virtual interactive science labs, and accessible tools for special needs.', details: 'Build gamified adaptive learning systems that adjust to student learning speeds, voice-assisted educational platforms in regional Indian languages, VR science experiments.', suggestedTech: 'Next.js, Python, Whisper AI, WebRTC, Docker' },
  { id: 'BIST-SIH15', title: 'Disaster Management', category: 'Hardware Edition', group: 'Social & Health', icon: AlertTriangle, description: 'Early warning flood/landslide sensors, emergency mesh communications, disaster relief supply coordinators, and evacuation maps.', details: 'Create LoRa-based offline emergency mesh networks for flood-hit areas, real-time drone reconnaissance map stitchers for first responders.', suggestedTech: 'LoRaWAN, ESP32, Leaflet.js, WebSockets, Python' },
  { id: 'BIST-SIH16', title: 'Games & Toys', category: 'Software Edition', group: 'Social & Heritage', icon: Gamepad2, description: 'Educational STEM gaming, strategic board games grounded in Indian civilization, and interactive physical-digital toys.', details: 'Develop mobile and web-based games that teach algorithmic thinking, Vedic mathematics, physics fundamentals, or interactive smart toys.', suggestedTech: 'Unity, Godot, React, WebGL, Canvas API' },
  { id: 'BIST-SIH17', title: 'Miscellaneous', category: 'Software Edition', group: 'Deep Tech', icon: Layers, description: 'Cross-disciplinary open innovation tackling campus challenges, retail automation, and specialized utility tools.', details: 'Propose open-ended inventive software or hardware solutions that solve critical pain points in civic infrastructure, hostel management, library logistics.', suggestedTech: 'Any stack of choice (MERN, Flutter, Django, Golang)' },
  { id: 'BIST-SIH18', title: 'Fintech', category: 'Software Edition', group: 'AI & Smart Tech', icon: Coins, description: 'UPI innovation, micro-finance credit scoring for rural unbanked, fraud anomaly detection, and automated budget engines.', details: 'Build AI-assisted voice-based payment apps for non-literate users, UPI transaction failure auto-reconciliation systems, alternative credit assessment algorithms.', suggestedTech: 'Python, React, PostgreSQL, Secure OAuth, Fastify' },
];

const filterCategories = ['All Themes', 'Software Edition', 'Hardware Edition', 'AI & Smart Tech', 'Deep Tech', 'Social & Green'];

function Modal({ theme, onClose }) {
  if (!theme) return null;

  return (
    <div className="themes-modal-overlay" onClick={onClose}>
      <div className="themes-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="themes-modal-header">
          <div className="themes-modal-title-box">
            <span className="themes-modal-tag">{theme.id} · {theme.category}</span>
            <h3 className="themes-modal-title">{theme.title}</h3>
          </div>
          <button onClick={onClose} className="themes-modal-close">
            <X style={{ width: 16, height: 16 }} />
          </button>
        </div>

        <div className="themes-modal-body">
          <div className="themes-modal-meta">
            <div className="themes-modal-meta-item">
              <strong>Category:</strong> <span>{theme.category}</span>
            </div>
            <div className="themes-modal-meta-item">
              <strong>Group:</strong> <span>{theme.group}</span>
            </div>
          </div>

          <h4 className="themes-modal-subtitle">Theme Overview</h4>
          <p className="themes-modal-desc">{theme.details}</p>

          <div className="themes-modal-tech-box">
            <h4 className="themes-modal-subtitle" style={{ marginBottom: '0.375rem' }}>
              <Tag style={{ width: 14, height: 14, display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
              Recommended Technology Stack
            </h4>
            <p className="themes-modal-tech-text">{theme.suggestedTech}</p>
          </div>

          <div className="themes-modal-guideline">
            <strong>SIH Submission Guideline:</strong> Teams must submit a structured 5-slide PPT including problem definition, technical architecture diagram, use case flow, feasibility, and potential impact.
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
    <section id="themes" className="themes-section">
      <div className="themes-container" style={{ position: 'relative' }}>
        {/* Header */}
        <div className="themes-header" data-aos="fade-up">
          <div className="themes-badge">
            <span>Aligned with Smart India Hackathon (sih.gov.in)</span>
          </div>
          <h2 className="themes-title">
            Official <span className="gradient-text">SIH 18 Themes</span>
          </h2>
          <p className="themes-description">
            Explore all 18 nationwide problem statement categories covering both Software &amp; Hardware editions.
            Select any theme to view detailed specifications and recommended architectures.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div style={{ marginBottom: '3rem', width: '100%', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }} data-aos="fade-up" data-aos-delay="50">
          {/* Search Bar */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto' }}>
            <Search style={{ width: 16, height: 16, color: 'var(--color-bist-gold)', position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search themes, IDs, or technology keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%', paddingLeft: '2.75rem', paddingRight: '2.5rem', paddingTop: '0.75rem', paddingBottom: '0.75rem',
                borderRadius: '0.75rem', backgroundColor: 'var(--color-surface-input)', border: '1px solid var(--color-border-subtle)',
                fontSize: '0.875rem', color: 'var(--color-text-primary)', outline: 'none', transition: 'all 0.3s ease',
                boxShadow: 'var(--shadow-md)'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)', padding: '0.25rem', cursor: 'pointer', background: 'none', border: 'none'
                }}
              >
                <X style={{ width: 16, height: 16 }} />
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="hero-badge" style={{ fontSize: '10px' }}>
            <span>Showing <strong style={{ color: 'var(--color-bist-gold)', fontWeight: 700 }}>{filteredThemes.length}</strong> of 18 SIH Themes</span>
          </div>

          {/* Filter Pills */}
          <div className="themes-categories-nav">
            {filterCategories.map((filter) => {
              const count = filter === 'All Themes'
                ? themes.length
                : themes.filter(t => t.category === filter || t.group === filter).length;

              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`themes-category-tab${activeFilter === filter ? ' active' : ''}`}
                >
                  <span>{filter}</span>
                  <span style={{
                    fontSize: '9px', padding: '0 0.375rem', borderRadius: '9999px', fontWeight: 800,
                    backgroundColor: activeFilter === filter ? 'rgba(0,0,0,0.2)' : 'var(--color-dark-700)',
                    color: activeFilter === filter ? '#fff' : 'var(--color-bist-gold)',
                    marginLeft: '0.375rem'
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="themes-grid">
          {filteredThemes.map((theme, i) => (
            <button
              key={theme.id}
              onClick={() => setSelected(theme)}
              className="theme-card"
              data-aos="fade-up"
              data-aos-delay={(i % 6) * 40}
              style={{ cursor: 'pointer', textAlign: 'left' }}
            >
              <div className="theme-card-header">
                <div className="theme-card-icon-box">
                  <theme.icon style={{ width: 18, height: 18 }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <span className="theme-card-tag">{theme.id}</span>
                  <span className="theme-card-tag" style={{
                    backgroundColor: theme.category === 'Hardware Edition' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    color: theme.category === 'Hardware Edition' ? '#fb923c' : '#22d3ee',
                    borderColor: theme.category === 'Hardware Edition' ? 'rgba(249, 115, 22, 0.2)' : 'rgba(59, 130, 246, 0.2)'
                  }}>
                    {theme.category === 'Hardware Edition' ? 'Hardware' : 'Software'}
                  </span>
                </div>
              </div>

              <div className="theme-card-meta">
                <h3 className="theme-card-title">{theme.title}</h3>
              </div>
              <p className="theme-card-description">{theme.description}</p>

              <div className="theme-card-footer">
                <span className="theme-card-tech">
                  {theme.suggestedTech.split(',')[0]} &amp; more
                </span>
                <span className="theme-card-btn">Details →</span>
              </div>
            </button>
          ))}
        </div>

        {filteredThemes.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '4rem 0',
            background: 'var(--color-surface-card)', borderRadius: '1rem', width: '100%'
          }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>No themes matched your search "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveFilter('All Themes'); }}
              style={{
                marginTop: '0.75rem', fontSize: '12px', fontWeight: 600,
                color: 'var(--color-bist-gold)', background: 'none', border: 'none', cursor: 'pointer'
              }}
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* SIH Idea PPT download helper */}
        <div
          style={{
            marginTop: '3rem', background: 'var(--color-surface-card)', borderRadius: '1.5rem',
            padding: '1.5rem', border: '1px solid var(--color-border-accent)',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
            gap: '1rem', width: '100%'
          }}
          data-aos="fade-up"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
            <div style={{
              width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem',
              backgroundColor: 'rgba(56, 189, 248, 0.15)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              border: '1px solid rgba(56, 189, 248, 0.2)'
            }}>
              <Download style={{ width: 20, height: 20, color: 'var(--color-bist-gold)' }} />
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                SIH 2026 Idea Presentation Template
              </h4>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                Official 5-slide format required for idea screening during internal college rounds.
              </p>
            </div>
          </div>
          <a
            href="https://sih.gov.in/letters/2026/SIH2026-IDEA-Presentation-Format.pptx"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn-primary"
            style={{ fontSize: '12px', padding: '0.625rem 1.25rem', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Download style={{ width: 16, height: 16 }} /> Download Idea PPT Format
          </a>
        </div>
      </div>

      {/* Modal */}
      {selected && <Modal theme={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
