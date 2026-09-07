export const platformFeatures = [
  {
    code: "01",
    title: "Route planning & survey",
    description:
      "Plan optical fibre routes on high-precision GNSS maps, capture field survey data, and lock in the exact path before a single trench is dug.",
    metric: { label: "positioning accuracy", value: "< 30 cm" },
  },
  {
    code: "02",
    title: "Automated BOQ estimation",
    description:
      "Cable length, ducting, manpower and material quantities are calculated straight from the surveyed route — no manual takeoffs, no spreadsheet drift.",
    metric: { label: "estimation basis", value: "surveyed geometry" },
  },
  {
    code: "03",
    title: "Route & surveyor assignment",
    description:
      "Assign field surveyors to routes, track progress against target dates, and see status — pending, in progress, complete — across every segment.",
    metric: { label: "visibility", value: "per-segment status" },
  },
  {
    code: "04",
    title: "Maintenance & SLA monitoring",
    description:
      "Post-installation, track fault tickets, preventive maintenance schedules and SLA compliance so networks stay in the state they were built to.",
    metric: { label: "monitoring", value: "continuous" },
  },
];

export const workflowSteps = [
  { step: "01", title: "Survey", detail: "GNSS field survey of the proposed corridor" },
  { step: "02", title: "Plan", detail: "Route locked in against terrain and existing assets" },
  { step: "03", title: "Estimate", detail: "BOQ generated automatically from the plan" },
  { step: "04", title: "Assign", detail: "Surveyors and crews mapped to route segments" },
  { step: "05", title: "Lay", detail: "Execution tracked against planned vs. actual progress" },
  { step: "06", title: "Maintain", detail: "Faults, SLAs and preventive upkeep monitored" },
];

export const sectors = [
  { title: "Telecom operators", detail: "National and regional fibre network owners" },
  { title: "ISPs / FTTx providers", detail: "Last-mile fibre rollout and maintenance" },
  { title: "Neutral-host fibre providers", detail: "Shared and backhaul fibre builds" },
  { title: "EPC / turnkey contractors", detail: "Planning, survey, trench/duct/OFC laying" },
  { title: "PMC / audit firms", detail: "Multi-role approvals, deviation logs, HOTO reviews" },
  { title: "Government fibre programs", detail: "State/district dashboards, planned vs. executed KPIs" },
  { title: "Defence & paramilitary units", detail: "Rugged, secure voice and positioning systems" },
  { title: "O&M / AMC partners", detail: "Fault tickets, SLA monitoring, preventive maintenance" },
];

export const gnssSpecs = [
  { label: "Constellation support", value: "GPS · GLONASS · NavIC · Galileo" },
  { label: "Positioning mode", value: "RTK / high-precision GNSS" },
  { label: "Primary application", value: "Fibre corridor survey & defence positioning" },
  { label: "Data output", value: "Route geometry, coordinates, elevation" },
];

// SMT manufacturing / EMS capability sheet
export const smtCapacity = [
  { label: "SMT technology", value: "Double-sided, high-mix, medium-volume" },
  { label: "Smallest SMT component", value: "0402" },
  { label: "BGA / QFN / QFP", value: "Yes" },
  { label: "Maximum typical PCB size", value: "~300 × 300 mm" },
  { label: "PCB layers", value: "Up to 12 layers" },
  { label: "Proposed capacity", value: "~10,000 PCBAs / month" },
];

// Product & domain lines manufactured under the electronics/communications division
export const productGroups = [
  {
    group: "Telecom & voice infrastructure",
    items: [
      {
        name: "SIP Media Gateway",
        detail: "Interconnects legacy TDM/analogue voice circuits with SIP-based IP networks.",
      },
      {
        name: "E1/PRI Gateway",
        detail: "Bridges E1/PRI trunks into IP telephony deployments for enterprise and carrier lines.",
      },
      {
        name: "SIP Trunking System",
        detail: "Carrier-grade SIP trunking for scalable, PSTN-free enterprise voice connectivity.",
      },
      {
        name: "Office-in-a-Box / IP-PBX",
        detail: "Self-contained IP-PBX and communication suite for compact enterprise deployments.",
      },
    ],
  },
  {
    group: "Connected & contract manufacturing",
    items: [
      {
        name: "IoT",
        detail: "Connected sensing and control devices built on the same SMT manufacturing line.",
      },
      {
        name: "Third-party EMS",
        detail: "Contract electronics manufacturing — SMT assembly, testing and box-build for external OEMs.",
      },
    ],
  },
  {
    group: "Defence & specialised communication",
    items: [
      {
        name: "MCR-ER Watch Keeper Communication System",
        detail: "Multi-channel, noise-cancelling voice communication for machinery & engine room watch keepers — live speech-to-text display, predefined SOP prompts and audio/visual alarms.",
      },
      {
        name: "Fire Order / Missile Communication",
        detail: "Dedicated communication equipment for fire-control and missile command systems.",
      },
      {
        name: "Marine / Ship Communication",
        detail: "Shipboard voice and data communication systems built for marine operating conditions.",
      },
      {
        name: "Rugged Telephone / IP Telephone",
        detail: "Ruggedised handsets and IP telephones for field, industrial and defence environments.",
      },
    ],
  },
];

export const domainSummary =
  "Manufacturing of VoIP, SIP, IP-PBX, gateway, IoT and specialised military communication products.";

export const companyMeta = {
  legalName: "Codas Innovations Private Limited",
  cin: "U32200DL2012PTC239206",
  founded: "24 Jul 2012",
  address: "Plot No. 162, DSIDC Complex, Okhla Phase-1, New Delhi – 110020",
  email: "corporate@codasin.com",
  phone: "+91 92668 34544",
};
