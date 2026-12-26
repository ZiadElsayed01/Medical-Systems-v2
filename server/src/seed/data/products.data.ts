import type { ProductStatus } from "../../types/contracts";

export interface SeedProduct {
  companyName: string;
  name: string;
  quickOverview: string;
  description: string;
  features: string;
  equipmentComponents: string;
  options: string;
  applications: string;
  specificationImageUrl: string;
  isBestSeller: boolean;
  productStatus: ProductStatus;
  images: string[];
  brochures: Array<{ name: string; fileUrl: string }>;
}

const SAMPLE_PDF_SPEC =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

const IMG = {
  mri: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
  ct: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1000&q=80",
  ultrasound:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
  monitor:
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80",
  surgery:
    "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1000&q=80",
  lab: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
  lab2: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80",
  icu: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80",
  hospital:
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1000&q=80",
  device:
    "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80",
  scope:
    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1000&q=80",
  clinic:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
  xray: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1000&q=80",
  dental:
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
};

export const seedProductsData: SeedProduct[] = [
  // =========================================================================
  // 1. MedTech Imaging Systems (5 products)
  // =========================================================================
  {
    companyName: "MedTech Imaging Systems",
    name: "MagnetoScan 3.0T Superconducting MRI",
    quickOverview:
      "Ultra-high-field 3.0 Tesla wide-bore MRI scanner featuring AI-accelerated deep-learning reconstruction and acoustic noise reduction.",
    description:
      "The MagnetoScan 3.0T delivers exceptional signal-to-noise ratio and sub-millimeter anatomical detail across neuro, cardiac, musculoskeletal, and oncology workflows. Its 70 cm wide bore and whisper-quiet gradient sequences significantly reduce patient claustrophobia while cutting scan times by up to 45%.",
    features:
      "• 3.0 Tesla zero-boil-off superconducting magnet\n• 70 cm patient-friendly wide bore with ambient LED lighting\n• AI DeepRecon image reconstruction (up to 45% faster exams)\n• Acoustic noise reduction up to 78% for quiet scanning\n• Automated coil detection and DICOM 3.0 / PACS integration",
    equipmentComponents:
      "Superconducting magnet assembly, High-slew-rate gradient coils, 32-channel RF receive array, Motorized detachable patient table, Operator workstation, Cryocooler chiller unit",
    options:
      "64-channel neurovascular head/neck coil, Dedicated breast biopsy coil, Cardiac gating & perfusion suite, MR spectroscopy package, In-bore patient cinema system",
    applications:
      "Neurology, Oncology staging, Cardiac MRI, Orthopedics & Sports Medicine, Vascular Angiography, Pediatric Imaging",
    specificationImageUrl: IMG.mri,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.mri, IMG.xray, IMG.hospital],
    brochures: [
      { name: "MagnetoScan-3T-Technical-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "MagnetoScan-3T-Site-Planning-Guide.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "MedTech Imaging Systems",
    name: "OptimaCT 128-Slice Dual-Energy Scanner",
    quickOverview:
      "High-speed 128-slice computed tomography platform with spectral dual-energy imaging and ultra-low radiation dose protocols.",
    description:
      "Engineered for high-volume radiology and trauma centers, the OptimaCT 128-Slice performs full-body trauma scans in seconds and freeze-frame coronary CTA even at elevated heart rates. Model-based iterative reconstruction lowers radiation dose by up to 72% without sacrificing diagnostic clarity.",
    features:
      "• 128-slice acquisition with 0.28 s gantry rotation speed\n• Fast kV-switching Dual-Energy spectral imaging\n• Low-dose iterative reconstruction (up to 72% dose savings)\n• Metal artifact reduction (MAR) for orthopedic implants\n• Real-time automated bolus tracking",
    equipmentComponents:
      "78 cm aperture CT gantry, 8.0 MHU liquid-metal-bearing X-ray tube, Stellar solid-state detector array, 227 kg bariatric patient table, Dual-monitor reconstruction console",
    options:
      "Coronary calcium scoring & plaque analysis, Brain stroke perfusion suite, Virtual colonoscopy, CT fluoroscopy biopsy kit, Lung nodule AI CAD",
    applications:
      "Emergency Trauma, Coronary CT Angiography, Oncology, Pulmonology, Stroke Perfusion, Interventional Biopsy",
    specificationImageUrl: IMG.ct,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.ct, IMG.mri, IMG.clinic],
    brochures: [
      { name: "OptimaCT-128-Clinical-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "OptimaCT-128-Dose-Performance-Report.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "MedTech Imaging Systems",
    name: "SonoElite 4D Premium Ultrasound System",
    quickOverview:
      "Multi-specialty 4D color Doppler ultrasound workstation with shear-wave elastography and AI-assisted OB/cardiac measurements.",
    description:
      "SonoElite 4D combines single-crystal broadband transducer technology with a 23.8-inch OLED display to produce crystal-clear grayscale, microvascular Doppler, and lifelike 4D fetal rendering. Automated measurement tools streamline daily throughput in busy radiology and OB/GYN clinics.",
    features:
      "• 23.8-inch medical OLED monitor + 13.3-inch gesture touchscreen\n• Single-crystal convex, linear, phased-array, and 4D volume probes\n• 2D Shear-Wave Elastography for liver and breast assessment\n• AI Auto-OB, Auto-EF cardiac ejection fraction, and Auto-IMT\n• Microvascular flow imaging for slow-velocity perfusion",
    equipmentComponents:
      "Mobile ergonomic console, 4 active transducer ports, Gel warmer, Integrated thermal & DICOM printer interface, Internal lithium battery backup",
    options:
      "4D transvaginal volume probe, Transesophageal (TEE) cardiac probe, Contrast-enhanced ultrasound (CEUS), Needle visualization biopsy package",
    applications:
      "Obstetrics & Gynecology, Echocardiography, Abdominal Radiology, Vascular Doppler, Musculoskeletal, Urology",
    specificationImageUrl: IMG.ultrasound,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.ultrasound, IMG.scope, IMG.clinic],
    brochures: [
      { name: "SonoElite-4D-System-Overview.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "MedTech Imaging Systems",
    name: "RadPro Wireless Digital X-Ray System",
    quickOverview:
      "Ceiling-suspended digital radiography suite with dual wireless CsI flat-panel detectors and auto-tracking table/wall stand.",
    description:
      "RadPro DR brings effortless positioning and instant 2-second image preview to high-throughput radiography departments. Auto-stitching for full-spine and long-leg orthopedic studies is completed seamlessly with minimal patient radiation.",
    features:
      "• 80 kW high-frequency generator with automatic exposure control (AEC)\n• Dual wireless 17x17 inch CsI flat-panel detectors (IP67 rated)\n• Motorized ceiling tube suspension with auto-tracking\n• Full-spine and lower-extremity auto-stitching software\n• 2-second image acquisition with DICOM Worklist & PACS push",
    equipmentComponents:
      "Ceiling-mounted X-ray tube crane, Elevating floating-top table, Tilting upright Bucky wall stand, 2 wireless flat-panel detectors, Touch acquisition workstation",
    options:
      "Pediatric low-dose filter grid, Portable battery-powered mobile DR upgrade, Dual-energy chest bone suppression",
    applications:
      "General Radiography, Chest Imaging, Orthopedics, Trauma & Emergency, Spine & Scoliosis Stitching",
    specificationImageUrl: IMG.xray,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.xray, IMG.ct],
    brochures: [
      { name: "RadPro-DR-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "MedTech Imaging Systems",
    name: "FluoroFlex 3D Mobile C-Arm",
    quickOverview:
      "Compact mobile flat-panel C-arm delivering real-time 2D fluoroscopy and intraoperative 3D cone-beam CT reconstruction.",
    description:
      "Designed for orthopedic, spine, and vascular operating rooms, FluoroFlex 3D features a distortion-free 30x30 cm CMOS flat-panel detector and active liquid cooling for prolonged interventional cases without thermal shutdown.",
    features:
      "• 30x30 cm CMOS flat-panel detector with high DQE\n• Intraoperative 3D CBCT reconstruction for screw verification\n• Active liquid cooling for continuous long-duration fluoroscopy\n• Laser aimers on tube and detector for dose-free positioning\n• Dual 27-inch medical monitors on articulating trolley",
    equipmentComponents:
      "Counterbalanced C-arm gantry, High-output rotating anode X-ray tube, Flat-panel detector, Dual-display mobile viewing station, Wireless footswitch",
    options:
      "Vascular DSA roadmapping package, Surgical navigation interface, Sterile drape kits, Dose area product (DAP) meter",
    applications:
      "Spine Surgery, Orthopedic Trauma, Vascular Interventional Procedures, Pain Management, Urology",
    specificationImageUrl: IMG.icu,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.icu, IMG.surgery],
    brochures: [
      { name: "FluoroFlex-3D-C-Arm-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 2. VitalPulse Critical Care (5 products)
  // =========================================================================
  {
    companyName: "VitalPulse Critical Care",
    name: "VentiGuard Pro ICU Ventilator",
    quickOverview:
      "Turbine-driven critical care ventilator supporting neonatal to adult patients with lung-protective ventilation and automated weaning.",
    description:
      "VentiGuard Pro integrates advanced respiratory mechanics monitoring, transpulmonary pressure measurement, and intelligent closed-loop weaning protocols. Its quiet high-performance internal turbine eliminates dependence on central compressed air lines.",
    features:
      "• Full spectrum: Neonatal (2 mL) through Adult (2500 mL) tidal volumes\n• 18.5-inch capacitive touchscreen with customizable waveforms & loops\n• Automated PV-Tool lung recruitment & esophageal pressure monitoring\n• Integrated High-Flow Oxygen Therapy (HFOT) up to 80 L/min\n• Up to 4 hours hot-swappable internal battery backup",
    equipmentComponents:
      "Main ventilator unit, Heated wire humidifier, Autoclavable expiratory valve, Reusable/disposable patient circuits, Support arm, Wheeled ICU cart, O2 & flow sensors",
    options:
      "Mainstream/sidestream EtCO2 module, Ultrasonic vibrating-mesh nebulizer, Volumetric capnography, HL7 EMR connectivity",
    applications:
      "Adult ICU, Pediatric ICU, Neonatal ICU (NICU), Emergency Resuscitation, Intra-Hospital Transport",
    specificationImageUrl: IMG.device,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.device, IMG.icu, IMG.monitor],
    brochures: [
      { name: "VentiGuard-Pro-ICU-Manual.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "VentiGuard-Pro-Ventilation-Modes.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "VitalPulse Critical Care",
    name: "VitalWatch M15 Multi-Parameter Monitor",
    quickOverview:
      "15-inch modular bedside patient monitor with multi-lead ECG, Masimo SpO2, NIBP, dual IBP, EtCO2, and smart arrhythmia alarms.",
    description:
      "VitalWatch M15 combines rugged bedside reliability with plug-and-play module flexibility for high-acuity ICU and OR beds. Intelligent alarm filtering reduces nuisance alarms while highlighting early clinical deterioration via Early Warning Scores (EWS).",
    features:
      "• 15.6-inch full-HD fanless anti-glare touchscreen display\n• 3/5/12-lead ECG with ST-segment and 28-type arrhythmia analysis\n• Motion-tolerant SpO2, NIBP, dual temperature, respiration\n• Up to 4 invasive blood pressure (IBP) channels & Cardiac Output\n• Dual-band Wi-Fi & wired HL7/Central Station integration",
    equipmentComponents:
      "Main monitor unit, Multi-parameter module rack, ECG trunk cable, SpO2 sensor, NIBP cuffs (adult/pediatric), Thermal recorder, Rolling stand / wall mount",
    options:
      "Microstream EtCO2 module, Depth of Anesthesia (BIS) module, Anesthetic Multi-Gas (AG) analyzer, Transport mini-monitor dock",
    applications:
      "Intensive Care Units (ICU), Cardiac Care Units (CCU), Operating Rooms, Emergency Departments, Recovery PACU",
    specificationImageUrl: IMG.monitor,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.monitor, IMG.icu, IMG.hospital],
    brochures: [
      { name: "VitalWatch-M15-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "VitalPulse Critical Care",
    name: "CardioShock Biphasic Defibrillator/Monitor",
    quickOverview:
      "360J biphasic defibrillator featuring rapid 3-second charge, synchronized cardioversion, external pacing, AED mode, and CPR feedback.",
    description:
      "Built for code-blue teams and EMS ambulances, CardioShock reaches 200J in under 3 seconds and delivers escalating biphasic truncated exponential energy up to 360J. Real-time CPR depth and rate coaching guides rescuers through every compression.",
    features:
      "• Biphasic waveform escalating from 1J to 360J\n• Ultra-fast 3-second charge to 200J with instant power-on\n• 4-in-1: Manual Defib, AED, Synchronized Cardioversion, Non-invasive Pacing\n• Real-time CPR accelerometer feedback (depth, rate, recoil)\n• IP55 dust/water resistance for harsh ambulance environments",
    equipmentComponents:
      "Defibrillator main unit, External adult/pediatric paddles, Multifunction adhesive pads, 5-lead ECG cable, SpO2 probe, High-capacity Li-ion battery, Thermal strip printer",
    options:
      "12-lead resting ECG with Glasgow interpretation, EtCO2 capnography, NIBP module, 4G/Wi-Fi pre-hospital telemetry",
    applications:
      "Emergency Rooms, Crash Carts, Ambulances & EMS, Cardiology Wards, ICU & Operating Suites",
    specificationImageUrl: IMG.clinic,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.clinic, IMG.monitor],
    brochures: [
      { name: "CardioShock-360-User-Guide.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "VitalPulse Critical Care",
    name: "InfuSmart Dual-Channel Infusion & Syringe Station",
    quickOverview:
      "Modular stackable smart infusion pump system with DERS drug safety library, anti-bolus protection, and wireless EMR integration.",
    description:
      "InfuSmart minimizes IV medication errors with a customizable 3,000-drug Dose Error Reduction System (DERS), dynamic pressure monitoring, and automatic relay between channels for uninterrupted vasoactive infusions in critical care.",
    features:
      "• High-accuracy ±2% delivery from 0.1 to 2000 mL/h\n• Integrated DERS drug library with hard/soft dosing limits\n• Stackable workstation docking (up to 8 pumps on one power cord)\n• Automatic anti-bolus pressure release & ultrasonic air-in-line detection\n• Wireless Wi-Fi telemetry to nurse call and central station",
    equipmentComponents:
      "Volumetric infusion pump, Syringe pump module, Docking power station, IV pole clamp, Drop sensor, Internal 8-hour battery",
    options:
      "TCI (Target Controlled Infusion) for Propofol/Remifentanil, PCA (Patient Controlled Analgesia) handset, Barcode medication scanner",
    applications:
      "ICU & NICU, Oncology Chemotherapy, Operating Room TIVA, General Wards, Pediatric Critical Care",
    specificationImageUrl: IMG.hospital,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.hospital, IMG.monitor],
    brochures: [
      { name: "InfuSmart-DERS-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "VitalPulse Critical Care",
    name: "CentralCare 64-Bed Telemetry & Monitoring Hub",
    quickOverview:
      "Enterprise central monitoring station displaying up to 64 live patient beds across dual 4K displays with 240-hour full-disclosure review.",
    description:
      "CentralCare unifies bedside monitors, telemetry packs, and ventilators into a single nursing command center. Clinicians can view real-time waveforms, print 12-lead ECG reports, and receive escalated alarm alerts on mobile tablets.",
    features:
      "• Simultaneous monitoring of up to 64 beds across dual 27-inch displays\n• 240 hours of full-disclosure waveforms, trends, and alarm history\n• Bi-directional control for NIBP start, alarm silence, and patient admit\n• HL7 ADT & ORU bi-directional EMR/HIS synchronization\n• Mobile web viewer for on-call physicians",
    equipmentComponents:
      "Medical-grade server PC, Dual 27-inch monitors, Uninterruptible Power Supply (UPS), Alarm speaker bar, Laser report printer",
    options:
      "Multi-ward redundant failover server, Wearable Wi-Fi telemetry transmitters, Remote mobile notification gateway",
    applications:
      "ICU Nursing Stations, Step-Down Telemetry Units, Cardiac Wards, Emergency Observation Bays",
    specificationImageUrl: IMG.icu,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.icu, IMG.monitor],
    brochures: [
      { name: "CentralCare-IT-Architecture.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 3. AeroMed Surgical & OR (5 products)
  // =========================================================================
  {
    companyName: "AeroMed Surgical & OR",
    name: "AnesFlow X9 Integrated Anesthesia Workstation",
    quickOverview:
      "Electronic gas-mixer anesthesia machine with ICU-grade ventilator, heated breathing circuit, and automated low-flow gas optimizer.",
    description:
      "AnesFlow X9 supports safe low-flow and minimal-flow anesthesia across neonatal to morbidly obese patients. Automated pre-use self-checks complete in under 3 minutes, while integrated multi-gas analysis tracks MAC, O2, N2O, and volatile agents in real time.",
    features:
      "• Precision digital gas mixer with electronic hypoxic guard\n• Heated autoclavable breathing system preventing condensation\n• Full ICU ventilation modes: VCV, PCV, PCV-VG, SIMV, PSVPro\n• Dual-slot Selectatec vaporizer manifold with interlock\n• Built-in EtCO2 and 5-agent anesthetic gas analyzer",
    equipmentComponents:
      "Main anesthesia frame, Electronic ventilator, Dual vaporizers (Sevoflurane/Isoflurane), CO2 absorber canister, ACGO port, Auxiliary O2 flowmeter, Backup battery",
    options:
      "MRI-compatible 3.0T version, Integrated patient monitor mount, Active gas scavenging system (AGSS), Pediatric bellows kit",
    applications:
      "General Surgery, Cardiothoracic Surgery, Neurosurgery, Pediatric Anesthesia, Day-Case Surgical Centers",
    specificationImageUrl: IMG.surgery,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.surgery, IMG.device, IMG.hospital],
    brochures: [
      { name: "AnesFlow-X9-Technical-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "AnesFlow-X9-LowFlow-Guide.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "AeroMed Surgical & OR",
    name: "LumiSurg Dual-Dome LED Operating Light",
    quickOverview:
      "Shadowless 160,000 Lux dual-head surgical LED lighting system with adjustable color temperature, sterile handle focus, and 4K camera.",
    description:
      "LumiSurg delivers deep-cavity illumination with zero infrared heat radiation to prevent tissue desiccation. Automatic shadow compensation sensors detect the surgeon's head and dynamically boost surrounding LED clusters.",
    features:
      "• Peak illuminance 160,000 Lux per dome with CRI Ra ≥ 97 (R9 ≥ 95)\n• Adjustable color temperature (3500K–5000K) for tissue differentiation\n• Active shadow management technology & Endo-light ambient mode\n• 60,000+ hour Osram medical LED lifespan\n• Sterilizable central handle for spot diameter & intensity adjustment",
    equipmentComponents:
      "Primary 700mm LED dome, Secondary 500mm LED dome, Ceiling central axis & 360° spring arms, Wall touch controller, 2 autoclavable handles",
    options:
      "Integrated in-handle 4K surgical video camera, Monitor boom arm, 4-hour automatic UPS battery backup, Mobile floor-stand edition",
    applications:
      "Main Operating Theaters, Cardiac & Neuro Suites, Orthopedic Surgery, Emergency Trauma Rooms, Outpatient Procedure Suites",
    specificationImageUrl: IMG.ultrasound,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.ultrasound, IMG.surgery],
    brochures: [
      { name: "LumiSurg-Dual-LED-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "AeroMed Surgical & OR",
    name: "FlexTable 5000 Electro-Hydraulic OR Table",
    quickOverview:
      "Heavy-duty 450 kg radiolucent surgical table with 350 mm longitudinal shift for full-body C-arm access and zero-position memory.",
    description:
      "FlexTable 5000 provides rock-solid stability and smooth silent electro-hydraulic articulation for every surgical specialty. Carbon-fiber tabletop sections ensure 360° radiolucent imaging without repositioning the patient.",
    features:
      "• 450 kg (990 lbs) static weight capacity for bariatric procedures\n• 350 mm motorized longitudinal slide for unobstructed C-arm fluoroscopy\n• Viscoelastic memory-foam antistatic pressure-relief mattresses\n• Wired handset + column override panel + wireless IR remote\n• Integrated kidney elevator and auto-level zero button",
    equipmentComponents:
      "Electro-hydraulic base column, 5-section radiolucent tabletop, Detachable leg plates, Armboards, Anesthesia screen frame, Body restraint straps",
    options:
      "Orthopedic traction extension frame, Carbon-fiber neuro Mayfield clamp adapter, Lithotomy stirrups, Shoulder beach-chair attachment",
    applications:
      "General Surgery, Orthopedics, Neurosurgery, Gynecology & Urology, Vascular & Hybrid OR Procedures",
    specificationImageUrl: IMG.surgery,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.surgery, IMG.hospital],
    brochures: [
      { name: "FlexTable-5000-Accessories-Catalog.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "AeroMed Surgical & OR",
    name: "ElectroCut 400W Vessel-Sealing ESU",
    quickOverview:
      "Microprocessor-controlled 400W monopolar/bipolar electrosurgical generator with intelligent tissue impedance feedback and vessel sealing.",
    description:
      "ElectroCut 400W continuously samples tissue resistance 4,000 times per second to deliver consistent cut and coagulation performance with minimal thermal spread. Dedicated bipolar vessel sealing permanently fuses vessels up to 7 mm in diameter.",
    features:
      "• 400W peak output with pure/blend cut, spray/fulgurate coag, and bipolar\n• Intelligent vessel-sealing mode for arteries/veins up to 7 mm\n• Real-time Return Electrode Monitoring (REM) for patient burn prevention\n• Dedicated saline TUR / arthroscopy underwater resection mode\n• 100 customizable surgeon memory presets",
    equipmentComponents:
      "ESU main generator, Dual-pedal monopolar & bipolar footswitches, Disposable/reusable handswitching pencils, Bipolar forceps, Patient return plates, Mobile trolley",
    options:
      "Argon plasma coagulation (APC) module, Integrated surgical smoke evacuator, Laparoscopic vessel-sealing instruments",
    applications:
      "General & Laparoscopic Surgery, Gynecology, Urology (TURP), ENT, Thoracic & Vascular Surgery",
    specificationImageUrl: IMG.device,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.device, IMG.surgery],
    brochures: [
      { name: "ElectroCut-400W-Technical-Sheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "AeroMed Surgical & OR",
    name: "MicroVision 4K Ophthalmic & Neuro Microscope",
    quickOverview:
      "Apochromatic motorized surgical microscope featuring coaxial LED illumination, 4K stereoscopic recording, and ICG/5-ALA fluorescence.",
    description:
      "MicroVision 4K brings crystal-clear depth perception and effortless electromagnetic brake balancing to delicate neurosurgical, spinal, and ophthalmic microsurgery. Integrated fluorescence modes illuminate tumor margins and vascular blood flow in real time.",
    features:
      "• Apochromatic motorized 1:6 zoom & continuous focus via wireless footswitch\n• Dual high-CRI coaxial LED illumination with red-reflex enhancer\n• Integrated 4K UHD camera and dual-observer assistant binocular tube\n• Electromagnetic clutches for fingertip zero-gravity positioning\n• Optional ICG vascular and 5-ALA neuro-oncology fluorescence",
    equipmentComponents:
      "Optical microscope head, Electromagnetic floor stand, Assistant stereo tube, 14-function programmable footswitch, 4K recording controller, Sterile handle covers",
    options:
      "Ceiling-mount suspension, Intraoperative OCT module, Laser micromanipulator adapter, Neuronavigation tracker interface",
    applications:
      "Neurosurgery, Spine Microsurgery, Ophthalmology (Cataract/Retina), ENT & Otology, Reconstructive Microsurgery",
    specificationImageUrl: IMG.scope,
    isBestSeller: false,
    productStatus: "OUT_OF_STOCK",
    images: [IMG.scope, IMG.surgery],
    brochures: [
      { name: "MicroVision-4K-Optics-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 4. OptiScope Endoscopy (5 products)
  // =========================================================================
  {
    companyName: "OptiScope Endoscopy",
    name: "EndoPro 4K Video Endoscopy Tower",
    quickOverview:
      "Ultra-HD 4K GI video endoscopy processor with multi-band spectral enhancement, 4-LED light source, and AI polyp detection.",
    description:
      "EndoPro 4K reveals fine mucosal capillary patterns to enhance early detection of gastrointestinal lesions. Its long-life 4-LED light source replaces costly xenon bulbs while maintaining brilliant, uniform illumination.",
    features:
      "• Native 4K UHD (3840x2160) CMOS endoscopic imaging\n• Chromo-spectral vascular enhancement mode for mucosal contrast\n• Built-in AI real-time polyp detection alert overlay\n• 4-LED maintenance-free light source (30,000-hour lifespan)\n• One-touch waterproof connector with RFID scope tracking",
    equipmentComponents:
      "4K Video processor, 4-LED cold light source, 32-inch 4K surgical monitor, CO2 insufflator, Water jet irrigation pump, Medical endoscopy cart",
    options:
      "HD Gastroscope (9.2 mm), HD Colonoscope (12.8 mm), Duodenoscope for ERCP, Ultrasonic endoscopic EUS processor",
    applications:
      "Gastroenterology, Diagnostic & Therapeutic Colonoscopy, ERCP, Early Cancer Screening, Endoscopic Submucosal Dissection (ESD)",
    specificationImageUrl: IMG.scope,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.scope, IMG.clinic, IMG.ultrasound],
    brochures: [
      { name: "EndoPro-4K-GI-Tower-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OptiScope Endoscopy",
    name: "LaparoMax 4K/ICG Laparoscopic Suite",
    quickOverview:
      "Complete minimally invasive surgical tower with 4K fluorescence camera head, 45 L/min heated CO2 insufflator, and 3D option.",
    description:
      "LaparoMax empowers laparoscopic surgeons with razor-sharp 4K color fidelity and near-infrared ICG fluorescence for real-time bile duct mapping, bowel perfusion assessment, and sentinel lymph node identification.",
    features:
      "• 4K UHD autoclavable camera head with NIR/ICG fluorescence overlay\n• 45 L/min high-flow heated CO2 insufflator with active smoke evacuation\n• 32-inch zero-latency 4K medical display with Picture-in-Picture\n• Integrated USB/network 4K video recorder with DICOM export\n• Ergonomic 4-button programmable camera head controls",
    equipmentComponents:
      "4K CCU camera control unit, NIR LED light source, 45L CO2 insufflator, 0° and 30° 10mm laparoscopes, Fiber-optic light cable, Mobile surgical cart",
    options:
      "5mm pediatric laparoscope set, 3D stereoscopic laparoscope module, Suction-irrigation pump, Arthroscopy shaver console",
    applications:
      "General Laparoscopic Surgery, Bariatric Surgery, Gynecologic Laparoscopy, Urologic Laparoscopy, Thoracic VATS",
    specificationImageUrl: IMG.surgery,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.surgery, IMG.scope],
    brochures: [
      { name: "LaparoMax-4K-ICG-Catalog.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OptiScope Endoscopy",
    name: "BronchoFlex HD Video Bronchoscope",
    quickOverview:
      "Ultra-slim flexible HD video bronchoscope with 210° upward angulation and wide 2.8 mm working channel for ICU and pulmonology.",
    description:
      "BronchoFlex HD enables rapid bedside airway inspection, bronchoalveolar lavage (BAL), and transbronchial biopsy with crisp distal-chip HD optics and effortless rotary insertion tube control.",
    features:
      "• 5.2 mm outer insertion diameter with generous 2.8 mm instrument channel\n• 210° up / 130° down distal tip deflection for upper lobe access\n• 120° rotational insertion tube reduces wrist fatigue\n• Waterproof single-step immersion cleaning & ETO/STERRAD compatible\n• Portable 10-inch battery monitor option for ICU bedside use",
    equipmentComponents:
      "HD video bronchoscope, Portable processor/monitor unit, Biopsy valve kit, Leakage tester, Carrying case",
    options:
      "Ultra-slim 3.8 mm pediatric bronchoscope, Single-use sterile ICU scopes, Cryobiopsy probe compatibility",
    applications:
      "Pulmonology, ICU Difficult Intubation, Bronchoalveolar Lavage (BAL), Foreign Body Retrieval, Lung Biopsy",
    specificationImageUrl: IMG.clinic,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.clinic, IMG.scope],
    brochures: [
      { name: "BronchoFlex-HD-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OptiScope Endoscopy",
    name: "UroView Flexible Digital Ureteroscope",
    quickOverview:
      "7.5 Fr ultra-thin digital ureterorenoscope with 275° dual-direction deflection for laser lithotripsy and intrarenal surgery (RIRS).",
    description:
      "UroView navigates complex renal calyces smoothly thanks to its tapered atraumatic tip and dual 275° active deflection, providing brilliant distal LED illumination without fragile fiber-optic bundles.",
    features:
      "• 7.5 Fr distal tip with 3.6 Fr laser/basket working channel\n• 275° bidirectional deflection even with 200 µm laser fiber inserted\n• Built-in dual distal LEDs with automatic anti-glare exposure\n• Lightweight ergonomic handle (190 g) with intuitive thumb lever\n• Integrated digital HD processor with HDMI/SDI outputs",
    equipmentComponents:
      "Digital ureteroscope, Compact HD video processor, Irrigation tubing adapter, Sterilization tray, Leak tester",
    options:
      "Single-use sterile ureteroscope handles, Holmium:YAG laser fiber kit, Ureteral access sheaths",
    applications:
      "Retrograde Intrarenal Surgery (RIRS), Kidney Stone Laser Lithotripsy, Upper Tract Urothelial Diagnostics",
    specificationImageUrl: IMG.scope,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.scope, IMG.device],
    brochures: [
      { name: "UroView-RIRS-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OptiScope Endoscopy",
    name: "EndoWash Dual-Basin Scope Reprocessor",
    quickOverview:
      "Automated flexible endoscope washer-disinfector processing two scopes simultaneously in 22 minutes with full channel flow verification.",
    description:
      "EndoWash guarantees hospital-grade high-level disinfection (HLD) compliance with ISO 15883. Independent peristaltic pumps test every endoscope channel for blockages and leaks before and during each disinfection cycle.",
    features:
      "• Dual independent basins process 2 flexible endoscopes in 22 minutes\n• Continuous automatic leak testing & individual channel blockage sensors\n• Compatible with peracetic acid (PAA) and OPA disinfectants\n• Built-in barcode scanner and thermal traceability printout\n• Automated self-disinfection cycle with 0.2 µm bacteria-retentive filters",
    equipmentComponents:
      "Dual-basin stainless reprocessor, Channel connector sets, Dual-stage water filtration bank, Built-in printer, Foot-pedal lid opener",
    options:
      "LIS/hospital network traceability software, External reverse osmosis pre-treatment module, Air-drying storage cabinet",
    applications:
      "GI Endoscopy Units, Pulmonology Suites, Central Sterile Supply Departments (CSSD), Urology Clinics",
    specificationImageUrl: IMG.lab,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.lab, IMG.hospital],
    brochures: [
      { name: "EndoWash-ISO15883-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 5. BioLab Diagnostics (5 products)
  // =========================================================================
  {
    companyName: "BioLab Diagnostics",
    name: "ChemAuto 800 Clinical Biochemistry Analyzer",
    quickOverview:
      "Floor-standing automated clinical chemistry analyzer delivering up to 800 photometric tests/hour (1,200 with ISE) and continuous loading.",
    description:
      "ChemAuto 800 streamlines core hospital laboratory operations with refrigerated 24-hour onboard reagent storage, permanent quartz cuvettes with 8-step warm-water washing, and intelligent clot/bubble detection.",
    features:
      "• 800 photometric tests/hour; up to 1,200 tests/hour with Na/K/Cl ISE\n• 120 sample positions with continuous STAT priority loading\n• 90 refrigerated reagent slots with onboard barcode inventory tracking\n• Ultra-low reaction volume (90 µL) reducing reagent consumption\n• Bi-directional LIS/HL7 connectivity with auto-rerun & auto-dilution",
    equipmentComponents:
      "Main analyzer floor unit, ISE module, Internal barcode readers, Built-in DI water interface, PC workstation & touchscreen monitor",
    options:
      "HbA1c whole-blood onboard hemolysis, External 50 L/h laboratory water purifier, Sample track automation link",
    applications:
      "Hospital Core Laboratories, Reference Diagnostic Labs, Metabolic & Liver/Renal Panels, Lipid & Cardiac Biomarkers",
    specificationImageUrl: IMG.lab,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.lab, IMG.lab2, IMG.clinic],
    brochures: [
      { name: "ChemAuto-800-Lab-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "ChemAuto-800-Test-Menu.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "BioLab Diagnostics",
    name: "HemaCell 5-Part Differential Hematology Analyzer",
    quickOverview:
      "Laser-scatter 5-part CBC analyzer running 90 samples/hour with 60-tube autoloader, reticulocyte mode, and body-fluid analysis.",
    description:
      "HemaCell utilizes tri-angle laser flow cytometry and chemical dye staining to accurately differentiate WBC subpopulations and flag abnormal blasts, immature granulocytes, and nucleated RBCs on minimal 20 µL whole-blood samples.",
    features:
      "• 90 CBC+5-DIFF samples/hour with 60-position closed-tube autoloader\n• Tri-angle laser flow cytometry + impedance + cyanide-free HGB\n• 34 reportable parameters + 3D scattergrams & histograms\n• Dedicated low-volume capillary mode (20 µL) for pediatrics/NICU\n• Built-in body fluid analysis (CSF, pleural, peritoneal, synovial)",
    equipmentComponents:
      "Main hematology unit, 60-tube autoloader, Closed-tube cap piercer, Integrated touchscreen PC, Barcode scanner, Starter reagent kit",
    options:
      "Automated slide maker & stainer module, ESR integrated measurement, Reticulocyte optical platelet package",
    applications:
      "Hospital Hematology Labs, Oncology Clinics, Pediatric & Neonatal Wards, Blood Banks, Diagnostic Centers",
    specificationImageUrl: IMG.lab2,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.lab2, IMG.lab],
    brochures: [
      { name: "HemaCell-5Part-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "BioLab Diagnostics",
    name: "GasStat Point-of-Care Blood Gas Analyzer",
    quickOverview:
      "Cartridge-based arterial blood gas, electrolyte, metabolite, and CO-oximetry analyzer delivering lab-quality results in 45 seconds.",
    description:
      "Ideal for ICU, ER, and operating rooms, GasStat requires zero maintenance thanks to all-in-one room-temperature sensor cartridges and automatic quality control (AQC), reporting pH, pCO2, pO2, Na+, K+, Ca++, Cl-, Glucose, Lactate, and tHb in 45 seconds.",
    features:
      "• Complete 18-parameter panel in 45 seconds from 65 µL heparinized blood\n• Maintenance-free snap-in multi-use reagent & sensor cassettes\n• Integrated CO-oximetry (tHb, sO2, COHb, MetHb, Bilirubin)\n• Automatic 3-level liquid QC & Westgard rule verification\n• Built-in battery for bedside roll-stand transport",
    equipmentComponents:
      "Benchtop POCT analyzer, Built-in barcode scanner, Thermal printer, Touchscreen interface, Internal Li-ion battery",
    options:
      "Wheeled ICU stand, POCT middleware connectivity to HIS/LIS, Capillary micro-sampler adapters",
    applications:
      "ICU & NICU Point-of-Care, Operating Rooms (Cardiac/Transplant), Emergency Trauma Bays, Respiratory Therapy",
    specificationImageUrl: IMG.clinic,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.clinic, IMG.lab],
    brochures: [
      { name: "GasStat-POCT-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "BioLab Diagnostics",
    name: "GeneAmp 96 Real-Time qPCR System",
    quickOverview:
      "6-channel 96-well real-time quantitative PCR thermal cycler featuring Peltier gradient block and 35-minute fast amplification.",
    description:
      "GeneAmp 96 delivers superior thermal uniformity (±0.1°C) and six simultaneous optical fluorescence channels for multiplex infectious disease panels, oncology mutation testing, and quantitative viral load assays.",
    features:
      "• 96-well x 0.2 mL silver-alloy block with 6.5°C/s ramp rate\n• 6 independent LED/photodiode optical channels (FAM, VIC, ROX, Cy5, etc.)\n• 12-column thermal gradient for effortless assay optimization\n• Standalone 10.4-inch touchscreen or PC network control\n• Supports absolute/relative quantification, HRM, and allelic discrimination",
    equipmentComponents:
      "Real-time PCR thermal cycler, Calibration plate set, Analysis software license (21 CFR Part 11 ready), Power & LAN cables",
    options:
      "384-well high-throughput block, Automated nucleic acid extractor bundle, Barcode plate reader",
    applications:
      "Molecular Diagnostics, Viral Load Quantification, Infectious Disease Multiplexing, Oncology Genetics, Research Labs",
    specificationImageUrl: IMG.lab2,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.lab2, IMG.lab],
    brochures: [
      { name: "GeneAmp-96-qPCR-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "BioLab Diagnostics",
    name: "SpinMax Refrigerated Clinical Centrifuge",
    quickOverview:
      "High-capacity brushless refrigerated benchtop centrifuge reaching 18,000 RPM with automatic rotor recognition and imbalance cutoff.",
    description:
      "SpinMax protects temperature-sensitive blood, plasma, and molecular samples between -20°C and +40°C with rapid pre-cooling, whisper-quiet operation (<52 dB), and aerosol-tight biocontainment buckets.",
    features:
      "• Max speed 18,000 RPM (31,500 x g) with brushless induction motor\n• CFC-free refrigeration (-20°C to +40°C) with 7-minute fast pre-cool\n• Swing-out rotor holds up to 4 x 400 mL or 64 standard blood tubes\n• Automatic RFID rotor identification & electronic lid interlock\n• 99 programmable protocols with 10 acceleration/braking ramps",
    equipmentComponents:
      "Benchtop refrigerated centrifuge, 4-place swing-out rotor, Blood-tube adapters (5/7/10 mL), Biocontainment lids",
    options:
      "24 x 1.5/2.0 mL microtube fixed-angle rotor, Microplate swing rotor, Floor-standing blood-bank edition",
    applications:
      "Clinical Chemistry Sample Prep, Blood Banking, Molecular Biology, Microbiology, Hospital Core Labs",
    specificationImageUrl: IMG.lab,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.lab, IMG.lab2],
    brochures: [
      { name: "SpinMax-Centrifuge-Catalog.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 6. RenalCare Technologies (5 products)
  // =========================================================================
  {
    companyName: "RenalCare Technologies",
    name: "DiaPure HDF-500 Hemodialysis System",
    quickOverview:
      "Advanced hemodialysis and online hemodiafiltration (HDF) machine with automated blood volume control and Kt/V clearance monitoring.",
    description:
      "DiaPure HDF-500 elevates chronic kidney care with real-time online Kt/V adequacy tracking, automated priming/rinseback, and dual-stage endotoxin filtration for ultrapure dialysate production.",
    features:
      "• Supports HD, High-Flux HD, Single-Needle, and Online Pre/Post-HDF\n• Real-time non-invasive Kt/V & ionic dialysance clearance monitoring\n• Integrated automatic blood pressure monitor (BPM) with hypotension guard\n• Sodium & ultrafiltration profiling with automated priming\n• Dual ultrafilter architecture ensuring ultrapure dialysate",
    equipmentComponents:
      "Dialysis console, Peristaltic blood pump, Heparin syringe pump, Ultrasonic air trap, Bicart dry-powder holder, Integrated BPM cuff",
    options:
      "Central acid concentrate manifold interface, Patient smart-card prescription reader, Dialysis clinic management software link",
    applications:
      "Outpatient Dialysis Centers, Hospital Nephrology Units, Acute Inpatient Hemodialysis, Online HDF Therapy",
    specificationImageUrl: IMG.hospital,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.hospital, IMG.device, IMG.monitor],
    brochures: [
      { name: "DiaPure-HDF500-Clinical-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "RenalCare Technologies",
    name: "CRRT-Care ICU Acute Renal System",
    quickOverview:
      "Dedicated continuous renal replacement therapy (CRRT) platform for hemodynamically unstable ICU patients with integrated citrate anticoagulation.",
    description:
      "CRRT-Care delivers smooth 24-hour CVVH, CVVHD, CVVHDF, SCUF, and therapeutic plasma exchange (TPE) with four high-precision gravimetric scales and automated regional citrate anticoagulation (RCA) dosing.",
    features:
      "• All acute modalities: SCUF, CVVH, CVVHD, CVVHDF, TPE, Hemoperfusion\n• Integrated regional citrate anticoagulation (RCA) with calcium pump\n• 4 high-accuracy (±1 g) fluid balance scales\n• Direct blood-line warmer maintaining 37°C return temperature\n• Step-by-step animated touchscreen setup for rapid ICU deployment",
    equipmentComponents:
      "CRRT mobile console, 5 roller pumps, Integrated blood warmer, 4 gravimetric load cells, Air bubble & blood-leak detectors",
    options:
      "Pediatric low-extracorporeal-volume circuit kit, Sepsis cytokine adsorption cartridge support, HL7 ICU charting interface",
    applications:
      "Adult & Pediatric ICU, Acute Kidney Injury (AKI), Septic Shock & Multi-Organ Failure, Therapeutic Plasma Exchange",
    specificationImageUrl: IMG.icu,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.icu, IMG.device],
    brochures: [
      { name: "CRRT-Care-ICU-Therapy-Guide.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "RenalCare Technologies",
    name: "AquaPure Medical RO Water Treatment Plant",
    quickOverview:
      "Double-pass medical reverse osmosis system supplying AAMI/ISO 23500 compliant ultrapure dialysis water for up to 30 stations.",
    description:
      "AquaPure ensures uninterrupted dialysis clinic operations with redundant dual-pass RO membranes, automated hot-water heat disinfection (85°C), and continuous online conductivity/endotoxin monitoring.",
    features:
      "• Output capacity 500 to 2,500 L/hour (10 to 35 dialysis chairs)\n• Double-pass RO rejection >99.5% with emergency bypass mode\n• Fully automated 85°C thermal loop disinfection (chemical-free)\n• PLC touchscreen with remote SMS/email alarm notifications\n• Compliant with ISO 23500 & AAMI RD62 water quality standards",
    equipmentComponents:
      "Multimedia & activated carbon pre-filters, Duplex water softener, Stainless RO membrane skids, Heat disinfection tank, PEX/316L distribution loop",
    options:
      "Portable single-bed RO unit for ICU bedside dialysis, Automated central acid mixing & distribution tank",
    applications:
      "Hospital Dialysis Departments, Standalone Hemodialysis Clinics, Acute Bedside Dialysis",
    specificationImageUrl: IMG.hospital,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.hospital, IMG.lab],
    brochures: [
      { name: "AquaPure-RO-Engineering-Spec.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "RenalCare Technologies",
    name: "DialyChair Pro Motorized Nephrology Chair",
    quickOverview:
      "4-motor ergonomic hemodialysis and infusion treatment chair featuring one-touch Trendelenburg shock position and integrated patient scale.",
    description:
      "Designed for 4-hour dialysis sessions, DialyChair Pro offers independent backrest, legrest, height, and tilt adjustments with antimicrobial seamless upholstery and an emergency CPR flat release.",
    features:
      "• 4 whisper-quiet Linak medical actuators (250 kg safe working load)\n• Instant 12° Trendelenburg shock position via red emergency button\n• Integrated digital weighing scale (±50 g) for dry-weight tracking\n• Articulating padded armrests adjustable in height, swing, and tilt\n• Antimicrobial, blood/disinfectant-resistant seamless PU upholstery",
    equipmentComponents:
      "Motorized treatment chair, Patient handset, Integrated IV pole, Swivel dining/reading tray, Lockable 125 mm central-brake castors",
    options:
      "Seat heater & lumbar massage, Patient entertainment TV arm, Built-in USB charging port, Backup battery pack",
    applications:
      "Hemodialysis Units, Oncology Chemotherapy Infusion Suites, Blood Donation Centers, Outpatient Day Clinics",
    specificationImageUrl: IMG.clinic,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.clinic, IMG.hospital],
    brochures: [
      { name: "DialyChair-Pro-Catalog.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "RenalCare Technologies",
    name: "ApheresisPro Plasma & Platelet Separator",
    quickOverview:
      "Continuous-flow centrifugal blood cell separator for therapeutic apheresis, stem cell collection, and donor plateletpheresis.",
    description:
      "ApheresisPro provides gentle low-extracorporeal-volume separation with optical interface monitoring for high-purity mononuclear cell (MNC) harvests, plasma exchange, and red cell exchange.",
    features:
      "• Continuous-flow centrifuge with optical red-cell/plasma interface detector\n• Low extracorporeal volume (<170 mL) safe for pediatric patients\n• Supports TPE, RBC Exchange, Leukocytapheresis, and PBSC stem cell collection\n• Automated ACD-A anticoagulant infusion with safety sensors\n• Guided touchscreen setup with sterile closed-kit barcode verification",
    equipmentComponents:
      "Apheresis main console, Centrifugal separation chamber, Optical interface sensor, Air/pressure monitors, IV pole assembly",
    options:
      "Blood warmer integration, Donor management software link, Pediatric tubing kits",
    applications:
      "Hematology & Bone Marrow Transplant, Blood Banks, Neurology Autoimmune Plasma Exchange, Sickle Cell Centers",
    specificationImageUrl: IMG.lab2,
    isBestSeller: false,
    productStatus: "DISCONTINUED",
    images: [IMG.lab2, IMG.hospital],
    brochures: [
      { name: "ApheresisPro-Technical-Manual.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 7. SteriMed Hospital Systems (5 products)
  // =========================================================================
  {
    companyName: "SteriMed Hospital Systems",
    name: "SteriClave 600L Pass-Through Steam Autoclave",
    quickOverview:
      "Hospital CSSD double-door vacuum steam sterilizer (600L) with integrated clean-steam generator and EN 285 compliance.",
    description:
      "SteriClave 600L forms the backbone of central sterile supply departments, separating dirty and sterile zones with interlocked horizontal sliding doors, water-saving vacuum pumps, and full electronic batch traceability.",
    features:
      "• 600-liter 316L stainless-steel chamber (holds 8 STU baskets)\n• Double-door pass-through interlock separating soiled & sterile rooms\n• Fractionated pre-vacuum, 121°C/134°C, Prion, Bowie-Dick & Leak cycles\n• Eco-Water closed-loop vacuum cooling saves up to 65% water\n• Dual independent PLC + temperature/pressure batch printer & Ethernet",
    equipmentComponents:
      "Pass-through autoclave unit, Integrated 45 kW electric steam generator, Loading/unloading transfer trolleys, Chamber rack, Thermal batch printer",
    options:
      "Central hospital steam supply kit, 900L high-volume chamber, CSSD barcode instrument tracking integration",
    applications:
      "Hospital CSSD, Surgical Instrument Sterilization, Linen & Textile Packs, Orthopedic Loaner Trays",
    specificationImageUrl: IMG.hospital,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.hospital, IMG.lab],
    brochures: [
      { name: "SteriClave-600L-CSSD-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "SteriMed Hospital Systems",
    name: "PlasmaSteri 120L Low-Temp H2O2 Sterilizer",
    quickOverview:
      "Rapid 28-minute low-temperature hydrogen peroxide gas plasma sterilizer for heat-sensitive endoscopes, cameras, and robotic instruments.",
    description:
      "PlasmaSteri safely sterilizes delicate electronics, fiber-optic cables, rigid/flexible scopes, and robotic surgical arms at ≤50°C with zero toxic residuals—only water vapor and oxygen—requiring no aeration wait time.",
    features:
      "• Low operating temperature (45°C–50°C) safe for delicate optics & polymers\n• Express 28-minute cycle and Flexible Lumen 48-minute cycle\n• 120-liter rectangular chamber with RFID H2O2 cassette loading\n• Zero aeration required—instruments ready for immediate OR use\n• Validated for single/dual-channel flexible endoscopes",
    equipmentComponents:
      "120L plasma sterilizer, RFID cassette reader, 2 perforated stainless trays, Biological indicator incubator, Built-in printer",
    options:
      "Pass-through double-door version, Chemical indicator strips & biological spore vials, Network traceability export",
    applications:
      "OR Satellite Sterilization, CSSD, Endoscopy & Laparoscopy, Ophthalmology, Robotic Surgery Instruments",
    specificationImageUrl: IMG.device,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.device, IMG.scope],
    brochures: [
      { name: "PlasmaSteri-120L-Validation-Guide.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "SteriMed Hospital Systems",
    name: "WashDisinfect 380L CSSD Washer-Disinfector",
    quickOverview:
      "ISO 15883 pass-through thermal washer-disinfector with 5-level rotary spray arms, HEPA hot-air drying, and automated chemical dosing.",
    description:
      "WashDisinfect automates the critical cleaning and 93°C thermal disinfection of surgical trays, MIS cannulated instruments, and anesthesia circuits, eliminating manual scrubbing hazards and ensuring consistent A0≥3000 disinfection.",
    features:
      "• 380-liter chamber washes up to 12 DIN surgical trays per cycle\n• Dedicated MIS injection rack flushes hollow laparoscopic lumens\n• Automated peristaltic enzymatic detergent & neutralizer dosing\n• H14 HEPA-filtered forced hot-air drying system\n• Full-glass tempered pass-through doors with LED chamber lighting",
    equipmentComponents:
      "Pass-through washer-disinfector, 5-level DIN wash rack, MIS cannulated rack, Steam condenser, Chemical level sensors",
    options:
      "Anesthesia breathing-bag & tubing rack, Automated loading/unloading conveyor, Ultrapure final rinse booster",
    applications:
      "Hospital CSSD, Operating Room Instrument Reprocessing, Dental & Outpatient Surgical Centers",
    specificationImageUrl: IMG.lab,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.lab, IMG.hospital],
    brochures: [
      { name: "WashDisinfect-380L-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "SteriMed Hospital Systems",
    name: "NeoNest Hybrid NICU Infant Incubator",
    quickOverview:
      "Dual-mode neonatal incubator and open radiant warmer with servo-controlled humidity, integrated scale, and silent double-wall hood.",
    description:
      "NeoNest transitions from closed double-wall incubator to open radiant warmer in 15 seconds at the touch of a pedal—providing uninterrupted thermoregulation for extremely low birth weight (ELBW) infants during emergency procedures.",
    features:
      "• One-touch motorized canopy converts closed incubator to radiant warmer\n• Servo-controlled air/skin temperature & 30%–95% sterile humidity\n• Built-in in-bed electronic infant scale (±2 g) & X-ray cassette tray\n• Whisper-quiet (<42 dB) airflow curtain prevents heat loss on porthole open\n• Integrated SpO2 pulse oximeter & oxygen servo-control",
    equipmentComponents:
      "Hybrid incubator/warmer unit, Double-wall acrylic hood, Motorized height-adjustable stand, Skin temp probes, Humidifier cartridge, Mattress",
    options:
      "Integrated overhead LED phototherapy unit, T-piece neonatal resuscitator with blender, Transport battery pack",
    applications:
      "Level III & IV Neonatal Intensive Care Units (NICU), Labor & Delivery Suites, Pediatric Surgery",
    specificationImageUrl: IMG.icu,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.icu, IMG.hospital],
    brochures: [
      { name: "NeoNest-Hybrid-NICU-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "SteriMed Hospital Systems",
    name: "BiliGlow Intensive LED Phototherapy System",
    quickOverview:
      "High-irradiance narrow-band blue LED phototherapy unit (450–470 nm) delivering uniform bilirubin breakdown with zero UV/IR emission.",
    description:
      "BiliGlow treats neonatal hyperbilirubinemia rapidly with up to 65 µW/cm²/nm spectral irradiance, programmable treatment timer, and an adjustable rolling stand that slides effortlessly over incubators or bassinets.",
    features:
      "• Peak narrow-band wavelength 455–465 nm targeting bilirubin absorption\n• Selectable standard (35) and intensive (65 µW/cm²/nm) modes\n• 50,000-hour cool blue LED array with zero UV or heat emission\n• Integrated white examination LED spotlight for clinical assessment\n• Height- and tilt-adjustable counterbalanced mobile stand",
    equipmentComponents:
      "LED phototherapy head, Digital timer & irradiance controller, Counterbalanced mobile stand, Protective infant eye shields",
    options:
      "Fiber-optic LED phototherapy blanket (under-body dual therapy), Handheld irradiance radiometer",
    applications:
      "NICU, Newborn Nurseries, Maternity Wards, Pediatric Inpatient Units",
    specificationImageUrl: IMG.clinic,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.clinic, IMG.icu],
    brochures: [
      { name: "BiliGlow-LED-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },

  // =========================================================================
  // 8. OrthoMed & Specialty Care (5 products)
  // =========================================================================
  {
    companyName: "OrthoMed & Specialty Care",
    name: "RoboSurg Multi-Arm Surgical Console",
    quickOverview:
      "4-arm robotic-assisted minimally invasive surgical platform featuring 3D HD stereoscopic optics, 7-DOF wristed instruments, and tremor filtering.",
    description:
      "RoboSurg translates the surgeon's hand movements at an ergonomic console into scaled, tremor-free micro-movements inside the patient's body, reducing blood loss, postoperative pain, and hospital stay across complex pelvic, thoracic, and abdominal operations.",
    features:
      "• 4 articulated patient-side robotic arms with laser-guided docking\n• Immersive 3D HD stereoscopic surgeon viewer with 10x optical magnification\n• 7 degrees-of-freedom EndoWrist instruments with physiological tremor filter\n• Integrated NIR fluorescence imaging & dual-console training mode\n• Automated instrument recognition and haptic safety boundaries",
    equipmentComponents:
      "Surgeon control console, 4-arm patient-side cart, Vision & electrosurgical tower, 3D HD endoscopes, Reusable robotic instrument suite",
    options:
      "Dual-console proctoring/teaching workstation, Virtual reality surgical skills simulator, Single-port access kit",
    applications:
      "Robotic Urology (Prostatectomy), Gynecology, Colorectal & General Surgery, Cardiothoracic Surgery, Orthopedic Joint Replacement",
    specificationImageUrl: IMG.surgery,
    isBestSeller: true,
    productStatus: "AVAILABLE",
    images: [IMG.surgery, IMG.scope, IMG.hospital],
    brochures: [
      { name: "RoboSurg-Clinical-Overview.pdf", fileUrl: SAMPLE_PDF_SPEC },
      { name: "RoboSurg-OR-Room-Requirements.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OrthoMed & Specialty Care",
    name: "OncoBeam TrueIGRT Linear Accelerator",
    quickOverview:
      "Multi-energy radiation oncology linear accelerator delivering VMAT, IMRT, and sub-millimeter stereotactic radiosurgery (SRS/SBRT).",
    description:
      "OncoBeam integrates high-definition 120-leaf multileaf collimation (MLC) with onboard kV cone-beam CT and optical surface tracking to target moving tumors in the lung, brain, and prostate while sparing surrounding critical organs.",
    features:
      "• Dual photon energies (6/10/15 MV) + Flattening-Filter-Free (FFF) high dose rate\n• 120-leaf high-definition MLC (2.5 mm central leaf width)\n• Onboard kV Cone-Beam CT (CBCT) and MV portal imaging (EPID)\n• 6-DOF robotic patient treatment couch with sub-millimeter accuracy\n• Respiratory gating & real-time 4D tumor motion tracking",
    equipmentComponents:
      "Linear accelerator gantry, 6-DOF robotic couch, Onboard kV/MV imaging arms, Treatment control console, QA dosimetry phantom",
    options:
      "Optical surface-guided radiotherapy (SGRT) cameras, Electron beam applicator set, Integrated treatment planning software (TPS)",
    applications:
      "Radiation Oncology, Cranial Stereotactic Radiosurgery (SRS), Body SBRT, VMAT/IMRT, Breast & Prostate Radiotherapy",
    specificationImageUrl: IMG.mri,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.mri, IMG.ct],
    brochures: [
      { name: "OncoBeam-TrueIGRT-Brochure.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OrthoMed & Specialty Care",
    name: "LithoWave Dual-Focus Shock Wave Lithotripter",
    quickOverview:
      "Electromagnetic extracorporeal shock wave lithotripter (ESWL) with inline ultrasound and C-arm X-ray dual stone localization.",
    description:
      "LithoWave fragments renal, ureteral, and biliary calculi non-invasively with a long-life electromagnetic shock wave source (>1.5 million shocks) and real-time stone-tracking localization that minimizes patient discomfort.",
    features:
      "• Electromagnetic cylindrical shock wave source (1.5M+ shock warranty)\n• Dual focal zone selection (precise & wide) for stone size adaptation\n• Inline real-time ultrasound + motorized C-arm fluoroscopy localization\n• Automated motorized patient table with stone-centering touch controls\n• Integrated ECG gating for arrhythmia-safe shock synchronization",
    equipmentComponents:
      "Shock wave therapy head & coupling bellow, Motorized urology patient table, Integrated ultrasound & C-arm mount, Operator touch console",
    options:
      "Endourology drainage tray & cystoscopy accessories, Pediatric coupling cushion, Mobile transportable ESWL edition",
    applications:
      "Kidney Stones, Ureteral Calculi, Bladder Stones, Pancreatic & Salivary Gland Lithotripsy, Endourology",
    specificationImageUrl: IMG.device,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.device, IMG.clinic],
    brochures: [
      { name: "LithoWave-ESWL-Specifications.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OrthoMed & Specialty Care",
    name: "DentaScan 3D Cone-Beam CT (CBCT)",
    quickOverview:
      "3-in-1 dental and ENT imaging system combining ultra-low-dose 3D CBCT (up to 16x14 cm FOV), digital panoramic, and cephalometric imaging.",
    description:
      "DentaScan 3D empowers implantologists, maxillofacial surgeons, and endodontists with 75 µm isotropic voxel resolution, metal artifact reduction, and seamless STL export for guided surgical stent 3D printing.",
    features:
      "• Selectable FOV from 5x5 cm endodontic (75 µm) to 16x14 cm full maxillofacial\n• Dedicated low-dose pediatric & sinus ENT scanning protocols\n• Intelligent Metal Artifact Reduction (MAR) for crowns and implants\n• 9-second high-definition panoramic & one-shot cephalometric arm\n• Open DICOM 3.0 & STL implant planning software included",
    equipmentComponents:
      "3D CBCT gantry & column, CMOS flat-panel sensor, Chin/bite/temple positioning kit, Acquisition PC & 3D planning workstation",
    options:
      "One-shot cephalometric attachment, Intraoral 3D optical scanner bundle, Wall-mount space-saving bracket",
    applications:
      "Dental Implantology, Endodontics, Oral & Maxillofacial Surgery, Orthodontics, ENT Sinus & Airway Evaluation",
    specificationImageUrl: IMG.dental,
    isBestSeller: false,
    productStatus: "AVAILABLE",
    images: [IMG.dental, IMG.xray],
    brochures: [
      { name: "DentaScan-3D-CBCT-Catalog.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
  {
    companyName: "OrthoMed & Specialty Care",
    name: "CardioTrace 12-Channel Resting ECG System",
    quickOverview:
      "Portable 12-channel digital electrocardiograph with 10.1-inch touchscreen, Glasgow algorithm interpretation, and Wi-Fi PDF/DICOM export.",
    description:
      "CardioTrace captures crisp diagnostic 12-lead ECGs with high-frequency pacemaker detection, hook-up quality color map, and instant wireless export to hospital EMR/PACS systems or built-in A4/Z-fold thermal paper.",
    features:
      "• Simultaneous 12-lead acquisition with 32,000 Hz pacemaker sampling\n• Validated Glasgow adult & pediatric ECG interpretation algorithm\n• 10.1-inch color touchscreen with anatomical lead-placement advisor\n• Built-in high-resolution A4/210mm thermal printer + PDF/XML/DICOM export\n• Internal memory for 2,000 ECG records & 6-hour Li-ion battery",
    equipmentComponents:
      "12-channel ECG main unit, 10-wire shielded patient cable, Limb clamp & chest suction electrodes, Thermal paper pack, AC adapter",
    options:
      "Ergonomic rolling ECG trolley with cable arm, Barcode patient ID scanner, Stress-test treadmill interface",
    applications:
      "Cardiology Clinics, Emergency Triage, Pre-Operative Assessment, Internal Medicine Wards, Outpatient Polyclinics",
    specificationImageUrl: IMG.monitor,
    isBestSeller: false,
    productStatus: "OUT_OF_STOCK",
    images: [IMG.monitor, IMG.clinic],
    brochures: [
      { name: "CardioTrace-12Ch-Datasheet.pdf", fileUrl: SAMPLE_PDF_SPEC },
    ],
  },
];
