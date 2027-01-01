// Product data is part of the release. Keep slugs stable for inbound links.
const rows = [
  [
    "cable-wire-harness-solutions",
    "Cable & Wire Harnesses",
    "Cable assemblies",
    "A03-228.jpeg A08-372.jpeg A08-363.jpeg",
    "From single pigtails to multi-branch looms, we build harnesses around the routing, connectors and space available in your system.",
    {
      "Simple assemblies":
        "Pigtails, back-to-back harnesses, lacing and bundling",
      Termination:
        "Crimping, soldering, backshell installation and backpotting",
      Protection: "Metal braiding and EMI/EMC shielding options",
      "Complex routing":
        "Full-scale 1:1 routing drawings for multiple branches and large looms",
      "For a quotation":
        "Specify branch lengths, connector part numbers, wire gauges, shielding and quantities.",
    },
  ],
  [
    "microd-connectors",
    "Micro-D Connectors",
    "Connectors",
    "i01-199.png i01-200.png i02-211.jpeg i02-210.jpeg microd-connectors.jpeg",
    "Rectangular, high-density interconnects for avionics, UAVs, instrumentation and defence electronics. Choose a cable pair or a PCB interface, with custom multi-branch and shielded harness options.",
    {
      Pitch: "1.27 mm (0.050 in)",
      "Contact counts": "9, 15, 21, 25, 31, 37 or 51 pins · two or three rows",
      Interfaces: "Wire-to-wire and board-to-wire",
      Mounting: "Straight or right-angle PCB, panel mount and cable-to-cable",
      "Cable length": "100 mm minimum",
      "Panel thickness": "1.6–2.0 mm recommended",
      Fasteners: "Jack post on female or panel connector, jack screw on male",
      "Contact rating": "Up to 3 A",
      "Contact resistance": "8 mΩ maximum",
      "Insulation resistance": "5,000 MΩ minimum",
      Durability: "At least 500 mating cycles",
      Temperature: "−55 °C to +150 °C",
      "Vibration / shock": "15 g / 100 g, no discontinuity longer than 1 µs",
      Contacts: "Copper and beryllium copper (male), copper alloy (female)",
      "Shell and solder cup": "6061 aluminium alloy shell, brass solder cup",
      "Seal and hardware":
        "Fluorosilicone rubber seal, 300 series stainless steel hardware",
    },
  ],
  [
    "rf-cable-assemblies",
    "RF Cable Assemblies",
    "Cable assemblies",
    "A09-377.jpeg A09-376.jpeg A07-336.jpeg",
    "Coaxial links between radios, antennas and test equipment, including mixed connector types for different interfaces.",
    {
      Impedance: "50 Ω and 75 Ω",
      Interfaces: "SMA, N-type, BNC, MMCX, MCX and TNC",
      "Cable options": "Flexible, semi-rigid and rigid coaxial assemblies",
      "For a quotation":
        "Specify both ends, impedance, frequency range, insertion loss target and length.",
    },
  ],
  [
    "fiber-optic-interconnect-solutions",
    "Fibre Optic Interconnects",
    "Cable assemblies",
    "A10-390.jpeg A10-397.jpeg fiber-optic-breakout.png",
    "Optical cable assemblies with breakout lengths and identification tailored to the equipment layout.",
    {
      Interfaces: "ST bayonet and FC screw-in options",
      "Breakout behind plug": "6 in standard, typical tolerance ±1 in",
      Identification:
        "Heat-shrink labels with specified text size, position and orientation",
      "For a quotation":
        "Provide fibre type, end connectors, overall length and breakout drawing.",
    },
  ],
  [
    "mil-grade-circular-connectors",
    "Connector & Cable Sourcing",
    "Connectors",
    "mil-grade-circular-connectors.png",
    "We source circular connectors and cables against manufacturer part numbers and assembly drawings.",
    {
      Scope: "OEM connector and cable procurement",
      Selection: "Check mating halves, contact layout, keying and backshells",
      "For a quotation":
        "Include approved makes, quantities and any traceability requirements.",
    },
  ],
  [
    "control-panels",
    "Control Panels",
    "Electronics",
    "A03-237.jpeg",
    "Custom control panels bring switches, indicators and wiring together in an enclosure designed for the installation.",
    {
      Design: "Electrical schematics and mechanical layout",
      Packaging: "Steel, aluminium or plastic enclosures",
      Integration:
        "Component selection, assembly, wiring and functional testing",
    },
  ],
  [
    "aircraft-hmi-control-panels",
    "System & Panel Integration",
    "Electronics",
    "A03-238.jpeg",
    "Integration of avionics panels, electronic modules and chassis assemblies for airborne, ground and naval equipment.",
    {
      Modules:
        "Line-replaceable units (LRUs) and power distribution units (PDUs)",
      "Build to print": "Manufacture to released customer drawings",
      "Build to specification":
        "Design and assemble from functional requirements",
    },
  ],
  [
    "multifunctional-displays",
    "Multifunctional Displays",
    "Electronics",
    "A03-229.jpeg",
    "Configurable displays combine navigation, communication and monitoring information in a single operator interface.",
    {
      Sources: "GPS, radar, sonar and system sensors",
      Views: "Moving maps, status pages and monitoring screens",
      Applications: "Cockpit, marine and industrial consoles",
    },
  ],
  [
    "radio-simulators",
    "Radio Simulators & Boards",
    "Electronics",
    "A06-327.jpeg",
    "Route RF signals between radio ports to test communication paths and push-to-talk operations.",
    {
      "Matrix options": "4 × 4 and 6 × 6 channels",
      Connectivity: "Military-grade circular connectors",
      "Station configuration":
        "10 TOS and 10 IOS stations with push-to-talk (PTT) for cross-talk simulation",
    },
  ],
  [
    "assemblies-bom-parts",
    "Other Assemblies & BOM Parts",
    "Sourcing",
    "A07-336.jpeg",
    "We review bills of materials and source components for custom electronic assemblies.",
    {
      Supply: "Electronic components, cables and ready-made assemblies",
      "Project support": "Workstations and software sourcing",
      "For a quotation":
        "List manufacturer, part number, revision, quantity and approved alternatives.",
    },
  ],
];
module.exports = rows.map(
  ([slug, name, category, files, description, specs], i) => {
    const gallery = files.split(" ").map((f) => "/img/" + f);
    return {
      id: i + 1,
      slug,
      name,
      category,
      gallery,
      image: gallery[0],
      description,
      shortDescription: description,
      eyebrow: category,
      featured: i < 3,
      features: Object.values(specs),
      applications: [],
      specifications: Object.entries(specs).map(([label, value]) => ({
        label,
        value,
      })),
    };
  },
);
