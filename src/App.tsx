import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Server,
  Cpu,
  Coins,
  Gauge,
  Layers,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Copy,
  Check,
  RotateCcw,
  Info,
  Lock,
  Zap,
  Cloud,
  HardDrive,
  Scale,
  Sliders,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  HelpCircle,
  Award,
  Database,
  Building,
  Terminal
} from 'lucide-react';

// ==========================================
// TYPES & ENUMS
// ==========================================

export type WorkloadCategory =
  | 'Workplace Productivity'
  | 'Massive Document Context'
  | 'High-Volume Automation'
  | 'Agentic Workflow'
  | 'Edge/Local Microservice'
  | 'Complex Reasoning';

export type SovereigntyLevel =
  | 'Multi-Tenant Public Cloud'
  | 'Dedicated Cloud VPC'
  | 'Sovereign Air-Gapped On-Premises';

export type CostModel =
  | 'Variable Pay-per-Token API'
  | 'Fixed Infrastructure / Zero-Token OpEx';

export type LatencyTarget =
  | 'Standard Web API'
  | 'Deterministic Sub-Second';

export interface ModelSpec {
  id: string;
  name: string;
  provider: string;
  isOpenWeight: boolean;
  isProprietarySaaS: boolean;
  baseContextWindow: string;
  deploymentType: string;
  hostingFootprint: string;
  tokenCostRisk: string;
  bestFitUseCase: string;
  hardwareProfile: string;
  licenseType: string;
  privacyProfile: string;
  // Scoring parameters (0 - 100 base suitability for each workload)
  workloadScores: Record<WorkloadCategory, number>;
  baseLatencyScore: Record<LatencyTarget, number>;
  baseSovereigntyScore: Record<SovereigntyLevel, number>;
  baseCostScore: Record<CostModel, number>;
  disqualificationReason?: string;
  description: string;
  recommendedHardware: string;
  keyStrengths: string[];
  operationalConsiderations: string[];
}

// ==========================================
// MODEL DATA REPOSITORY
// ==========================================

const MODELS: ModelSpec[] = [
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    provider: 'Microsoft / OpenAI',
    isOpenWeight: false,
    isProprietarySaaS: true,
    baseContextWindow: 'Up to 128k tokens',
    deploymentType: 'Proprietary SaaS (M365 Integration)',
    hostingFootprint: 'Microsoft 365 Cloud SaaS / Azure Hyperscaler',
    tokenCostRisk: 'High Seat OpEx ($30/user/mo + consumption tiers)',
    bestFitUseCase: 'Enterprise Workplace Productivity (Office 365, Teams, Outlook, Word/Excel)',
    hardwareProfile: '100% Microsoft-Managed Cloud Infrastructure',
    licenseType: 'Commercial Proprietary (Per-User Seat License)',
    privacyProfile: 'Tenant-isolated within Azure/M365 boundary; external telemetry and cloud dependency mandatory',
    description: 'Deeply integrated into Microsoft Graph, Outlook, Teams, and Office suite. Superior for corporate knowledge workers but physically bound to Microsoft hyperscaler cloud services.',
    recommendedHardware: 'No local hardware required; requires corporate broadband and Azure Cloud ingress.',
    keyStrengths: [
      'Native Microsoft Graph API & Office 365 context access',
      'Zero local MLOps or GPU provisioning required',
      'Turnkey enterprise authentication (Entra ID) & compliance flags'
    ],
    operationalConsiderations: [
      'Strictly inaccessible in air-gapped or offline networks',
      'Fixed per-seat license costs regardless of utilization',
      'Cannot be fine-tuned or customized beyond prompt orchestration'
    ],
    workloadScores: {
      'Workplace Productivity': 97,
      'Massive Document Context': 68,
      'High-Volume Automation': 55,
      'Agentic Workflow': 72,
      'Edge/Local Microservice': 25,
      'Complex Reasoning': 74
    },
    baseLatencyScore: {
      'Standard Web API': 80,
      'Deterministic Sub-Second': 20
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 95,
      'Dedicated Cloud VPC': 82,
      'Sovereign Air-Gapped On-Premises': 0
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 78,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    }
  },
  {
    id: 'gpt4o',
    name: 'OpenAI ChatGPT / GPT-4o',
    provider: 'OpenAI / Azure OpenAI',
    isOpenWeight: false,
    isProprietarySaaS: true,
    baseContextWindow: '128k tokens',
    deploymentType: 'Hyperscaler SaaS / Azure Managed API',
    hostingFootprint: 'OpenAI Cloud SaaS / Azure OpenAI Service (Global/VPC-SC)',
    tokenCostRisk: 'High Unbounded Variable OpEx ($2.50-$10.00 / 1M tokens)',
    bestFitUseCase: 'Complex Reasoning, Autonomous Multi-Tool Agentic Workflows, Code Generation',
    hardwareProfile: 'Azure Supercomputing Clusters (H100/GB200 pools)',
    licenseType: 'Proprietary Commercial API Agreement',
    privacyProfile: 'Zero data retention available under enterprise DPA; requires HTTPS ingress to Azure/OpenAI endpoints',
    description: 'Gold-standard multimodal model for multi-step reasoning, structured JSON extraction, and autonomous agent loops via function calling.',
    recommendedHardware: 'Managed endpoints; optional Azure Provisioned Throughput Units (PTU) for reserved capacity.',
    keyStrengths: [
      'Best-in-class multi-step agentic tool calling and code reasoning',
      'Comprehensive multimodal vision, audio, and structured outputs',
      'Massive global developer ecosystem and SDK tooling'
    ],
    operationalConsiderations: [
      'Unbounded OpEx exposure on runaway agentic retry loops',
      'Vendor lock-in to OpenAI / Azure REST endpoints',
      'WAN jitter and rate-limit throttling under peak cloud contention'
    ],
    workloadScores: {
      'Workplace Productivity': 88,
      'Massive Document Context': 82,
      'High-Volume Automation': 74,
      'Agentic Workflow': 98,
      'Edge/Local Microservice': 35,
      'Complex Reasoning': 98
    },
    baseLatencyScore: {
      'Standard Web API': 88,
      'Deterministic Sub-Second': 30
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 96,
      'Dedicated Cloud VPC': 86,
      'Sovereign Air-Gapped On-Premises': 0
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 86,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    }
  },
  {
    id: 'gemini',
    name: 'Google Gemini (Pro/Flash)',
    provider: 'Google Cloud Vertex AI',
    isOpenWeight: false,
    isProprietarySaaS: true,
    baseContextWindow: '1M – 2M tokens',
    deploymentType: 'Hyperscaler SaaS / Vertex AI Dedicated',
    hostingFootprint: 'Google Cloud Vertex AI / Global Hyperscaler Infrastructure',
    tokenCostRisk: 'Medium-High Variable OpEx (Flash: Low cost, Pro: Medium cost)',
    bestFitUseCase: 'Massive Document Context (Native 1M - 2M tokens context, multi-hour video/audio, codebase-wide ingestion)',
    hardwareProfile: 'Google Cloud TPU v5e / v5p Pods',
    licenseType: 'Proprietary Google Cloud Vertex AI Terms of Service',
    privacyProfile: 'HIPAA & FedRAMP High compliant on Vertex AI; strictly requires Google Cloud connectivity',
    description: 'Industry benchmark for long-context ingestion. Capable of analyzing entire 2,000-page regulatory dossiers, video feeds, or million-line repositories in a single prompt window.',
    recommendedHardware: 'Managed Google Cloud Vertex AI infrastructure.',
    keyStrengths: [
      'Unmatched native 1,000,000 to 2,000,000 token context window',
      'Extremely cost-effective Flash tier for high-throughput batch work',
      'Tight integration with Google Cloud IAM, BigQuery, and VPC Service Controls'
    ],
    operationalConsiderations: [
      'Weights cannot be exported for sovereign on-prem hosting',
      'Subject to Google Cloud regional availability zones',
      'Context caching required to manage extreme token ingestion bills'
    ],
    workloadScores: {
      'Workplace Productivity': 82,
      'Massive Document Context': 99,
      'High-Volume Automation': 86,
      'Agentic Workflow': 88,
      'Edge/Local Microservice': 30,
      'Complex Reasoning': 90
    },
    baseLatencyScore: {
      'Standard Web API': 92,
      'Deterministic Sub-Second': 40
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 95,
      'Dedicated Cloud VPC': 89,
      'Sovereign Air-Gapped On-Premises': 0
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 90,
      'Fixed Infrastructure / Zero-Token OpEx': 0
    }
  },
  {
    id: 'llama',
    name: 'Meta Llama (3.1 8B/70B/405B)',
    provider: 'Meta AI / Open Source Community',
    isOpenWeight: true,
    isProprietarySaaS: false,
    baseContextWindow: '128k tokens',
    deploymentType: 'Sovereign On-Premises / Private VPC / Kubernetes OCI',
    hostingFootprint: 'Dedicated On-Premises GPU Cluster / Kubernetes + OCI Inference Containers (vLLM / TGI)',
    tokenCostRisk: 'Zero Token Risk (Fixed Hardware Amortization / 0 Marginal Cost)',
    bestFitUseCase: 'Enterprise Agentic Workflows, Sovereign Classified Reasoning, Custom Domain Fine-Tuning',
    hardwareProfile: '8B: 1x 24GB GPU; 70B: 2–4x 48GB+ GPUs; 405B: 8x 80GB+ HBM Accelerators (High-Speed Interconnect)',
    licenseType: 'Meta Llama 3.1 Community License (Permissive Commercial up to 700M MAU)',
    privacyProfile: '100% Cryptographically Isolated; Zero external telemetry; Immune to third-party scraping',
    description: 'The premier open-weight foundation model family. From lightweight 8B microservices to frontier 405B intelligence, Llama empowers enterprises to own their weights and runtime.',
    recommendedHardware: 'Multi-GPU Enterprise Rack Node (8x 80GB+ HBM accelerators with high-speed GPU interconnect) for 405B; 2U Enterprise Inference Server (2–4x 48GB+ Data Center GPUs) for 70B.',
    keyStrengths: [
      'Full weight ownership: Complete freedom to fine-tune on sensitive IP',
      'Zero per-token marginal OpEx on dedicated self-hosted clusters',
      'Flawless compliance for defense, intelligence, and banking air-gaps'
    ],
    operationalConsiderations: [
      '405B parameter tier requires high-density cluster infrastructure (8x 80GB+ HBM accelerators)',
      'Requires in-house MLOps orchestration (Kubernetes with OCI inference containers such as vLLM or TGI)'
    ],
    workloadScores: {
      'Workplace Productivity': 80,
      'Massive Document Context': 87,
      'High-Volume Automation': 89,
      'Agentic Workflow': 95,
      'Edge/Local Microservice': 85,
      'Complex Reasoning': 96
    },
    baseLatencyScore: {
      'Standard Web API': 90,
      'Deterministic Sub-Second': 93
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 88,
      'Dedicated Cloud VPC': 96,
      'Sovereign Air-Gapped On-Premises': 100
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 84,
      'Fixed Infrastructure / Zero-Token OpEx': 100
    }
  },
  {
    id: 'mistral',
    name: 'Mistral AI (Mistral 7B / Mixtral)',
    provider: 'Mistral AI',
    isOpenWeight: true,
    isProprietarySaaS: false,
    baseContextWindow: '32k – 128k tokens',
    deploymentType: 'Sovereign On-Premises / Private VPC / Kubernetes OCI',
    hostingFootprint: 'Dedicated 2U On-Premises Inference Cluster / Kubernetes OCI Containers (vLLM / TGI) / Private VPC',
    tokenCostRisk: 'Zero Token Risk when self-hosted (or ultra-low dedicated tier)',
    bestFitUseCase: 'High-Volume Automation, Batch Processing, High-Throughput Microservices',
    hardwareProfile: 'Mixtral 8x7B / 8x22B: 2–4x 48GB+ Data Center GPUs; Mistral 7B: 1x 24GB GPU',
    licenseType: 'Apache 2.0 / Mistral Open License (Fully Unrestricted)',
    privacyProfile: '100% Air-Gap Compatible; Native European GDPR sovereignty; Zero telemetry',
    description: 'Pioneer of production Mixture-of-Experts (MoE) architecture. Delivers frontier-tier inference performance while activating only a fraction of total weights per token, maximizing tokens/second/watt.',
    recommendedHardware: '2U Enterprise Inference Server (2x 48GB+ Data Center GPUs) with OpenAI-compatible containerized serving.',
    keyStrengths: [
      'Sparse Mixture-of-Experts architecture yields unmatched tokens/second throughput',
      'Apache 2.0 license grants unrestricted commercial modification & embedding',
      'Outstanding cost-to-performance ratio for automated ETL and data synthesis'
    ],
    operationalConsiderations: [
      'Smaller context window compared to Gemini (32k vs 2M)',
      'Mixtral requires multi-GPU vRAM pooling (minimum 48GB-80GB VRAM)'
    ],
    workloadScores: {
      'Workplace Productivity': 78,
      'Massive Document Context': 80,
      'High-Volume Automation': 98,
      'Agentic Workflow': 86,
      'Edge/Local Microservice': 86,
      'Complex Reasoning': 85
    },
    baseLatencyScore: {
      'Standard Web API': 94,
      'Deterministic Sub-Second': 96
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 89,
      'Dedicated Cloud VPC': 96,
      'Sovereign Air-Gapped On-Premises': 99
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 89,
      'Fixed Infrastructure / Zero-Token OpEx': 99
    }
  },
  {
    id: 'phi',
    name: 'Microsoft Phi (Phi-3/4)',
    provider: 'Microsoft Research',
    isOpenWeight: true,
    isProprietarySaaS: false,
    baseContextWindow: '128k tokens',
    deploymentType: 'Edge Microservices / Local Workstations / Embedded',
    hostingFootprint: 'Edge Workstations / Industrial Micro-PCs / Local Microservices / On-Device Embedded',
    tokenCostRisk: 'Zero Token Risk (Runs locally on existing endpoint compute)',
    bestFitUseCase: 'Edge/Local Microservice, On-Device Intelligence, Low-Power Automation',
    hardwareProfile: 'Phi-3/4 Mini: Edge CPU, integrated NPU, or single 12–16GB+ VRAM local GPU',
    licenseType: 'MIT License / Open Innovation Model',
    privacyProfile: '100% On-Device execution; Never emits network packets; Total localized security',
    description: 'State-of-the-art Small Language Model (SLM) trained on textbook-quality data. Rivals 70B parameter models in reasoning while running locally on edge hardware with sub-100ms latency.',
    recommendedHardware: 'Compact Edge Workstation or Industrial Micro-PC (12–16GB+ VRAM GPU or local NPU).',
    keyStrengths: [
      'Extremely compact parameter footprint (3.8B - 14B) with heavyweight reasoning',
      'Deterministic sub-second latency even on standard consumer GPUs or edge NPUs',
      'Negligible power consumption & zero recurring infrastructure fees'
    ],
    operationalConsiderations: [
      'Lower parameter capacity for deeply nuanced creative or encyclopedic recall',
      'Best utilized in targeted specialized microservice pipelines rather than broad general chat'
    ],
    workloadScores: {
      'Workplace Productivity': 72,
      'Massive Document Context': 74,
      'High-Volume Automation': 88,
      'Agentic Workflow': 78,
      'Edge/Local Microservice': 99,
      'Complex Reasoning': 86
    },
    baseLatencyScore: {
      'Standard Web API': 85,
      'Deterministic Sub-Second': 99
    },
    baseSovereigntyScore: {
      'Multi-Tenant Public Cloud': 85,
      'Dedicated Cloud VPC': 95,
      'Sovereign Air-Gapped On-Premises': 98
    },
    baseCostScore: {
      'Variable Pay-per-Token API': 85,
      'Fixed Infrastructure / Zero-Token OpEx': 98
    }
  }
];

// Architectural Presets for Enterprise Architects
interface Preset {
  name: string;
  category: string;
  workload: WorkloadCategory;
  sovereignty: SovereigntyLevel;
  costModel: CostModel;
  latency: LatencyTarget;
  tag: string;
}

const PRESETS: Preset[] = [
  {
    name: 'Classified Defense & Intelligence Air-Gap',
    category: 'National Security',
    workload: 'Agentic Workflow',
    sovereignty: 'Sovereign Air-Gapped On-Premises',
    costModel: 'Fixed Infrastructure / Zero-Token OpEx',
    latency: 'Deterministic Sub-Second',
    tag: 'Strict Air-Gap'
  },
  {
    name: 'Massive Legal & Regulatory Dossier Audit',
    category: 'Legal & Risk',
    workload: 'Massive Document Context',
    sovereignty: 'Dedicated Cloud VPC',
    costModel: 'Variable Pay-per-Token API',
    latency: 'Standard Web API',
    tag: 'Long Context'
  },
  {
    name: 'High-Throughput Financial Fraud Microservices',
    category: 'Fintech Core',
    workload: 'High-Volume Automation',
    sovereignty: 'Sovereign Air-Gapped On-Premises',
    costModel: 'Fixed Infrastructure / Zero-Token OpEx',
    latency: 'Deterministic Sub-Second',
    tag: 'Low Latency MoE'
  },
  {
    name: 'Enterprise M365 Knowledge Workforce',
    category: 'Corporate IT',
    workload: 'Workplace Productivity',
    sovereignty: 'Multi-Tenant Public Cloud',
    costModel: 'Variable Pay-per-Token API',
    latency: 'Standard Web API',
    tag: 'Turnkey SaaS'
  },
  {
    name: 'Distributed Edge Branch / Industrial IoT',
    category: 'Edge & Embedded',
    workload: 'Edge/Local Microservice',
    sovereignty: 'Sovereign Air-Gapped On-Premises',
    costModel: 'Fixed Infrastructure / Zero-Token OpEx',
    latency: 'Deterministic Sub-Second',
    tag: 'Edge SLM'
  }
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App() {
  // Architectural Configuration States
  const [workload, setWorkload] = useState<WorkloadCategory>('Workplace Productivity');
  const [sovereignty, setSovereignty] = useState<SovereigntyLevel>('Multi-Tenant Public Cloud');
  const [costModel, setCostModel] = useState<CostModel>('Variable Pay-per-Token API');
  const [latency, setLatency] = useState<LatencyTarget>('Standard Web API');

  // UI state
  const [selectedModelForModal, setSelectedModelForModal] = useState<ModelSpec | null>(null);
  const [copiedAdr, setCopiedAdr] = useState(false);
  const [showAdrModal, setShowAdrModal] = useState(false);
  const [sortField, setSortField] = useState<'score' | 'name'>('score');

  // Trigger conditions for Disqualification Alert:
  // "If 'Sovereign Air-Gapped' or 'Fixed Infrastructure' is selected, visually gray out/disqualify public proprietary models
  // and display an alert explaining why open-weight models eliminate token spend and third-party data scraping risks."
  const isAirGapped = sovereignty === 'Sovereign Air-Gapped On-Premises';
  const isFixedInfra = costModel === 'Fixed Infrastructure / Zero-Token OpEx';
  const isProprietaryDisqualified = isAirGapped || isFixedInfra;

  // Dynamic Evaluation Engine
  const evaluatedModels = useMemo(() => {
    return MODELS.map((model) => {
      // Check for disqualification
      let isDisqualified = false;
      let disqualificationReason = '';

      if (model.isProprietarySaaS && isAirGapped) {
        isDisqualified = true;
        disqualificationReason =
          'Disqualified: Requires external hyperscaler ingress and cloud telemetry. Strictly violates air-gapped physical perimeter mandate.';
      } else if (model.isProprietarySaaS && isFixedInfra) {
        isDisqualified = true;
        disqualificationReason =
          'Disqualified: Proprietary SaaS cannot be hosted on-premises or amortized as fixed infrastructure. Relies strictly on consumption-based seat/token billing.';
      }

      // Compute weighted scores
      const workloadScore = model.workloadScores[workload];
      const sovereigntyScore = model.baseSovereigntyScore[sovereignty];
      const costScore = model.baseCostScore[costModel];
      const latencyScore = model.baseLatencyScore[latency];

      // Composite calculation (Weights: Workload 40%, Sovereignty 25%, Cost 20%, Latency 15%)
      let compositeScore = Math.round(
        workloadScore * 0.4 +
        sovereigntyScore * 0.25 +
        costScore * 0.2 +
        latencyScore * 0.15
      );

      // Latency penalty for SaaS when deterministic sub-second is requested
      if (latency === 'Deterministic Sub-Second' && model.isProprietarySaaS) {
        compositeScore = Math.max(10, compositeScore - 15);
      }

      if (isDisqualified) {
        compositeScore = 0;
      }

      return {
        ...model,
        isDisqualified,
        disqualificationReason,
        compositeScore,
        breakdown: {
          workloadScore,
          sovereigntyScore,
          costScore,
          latencyScore
        }
      };
    });
  }, [workload, sovereignty, costModel, latency, isAirGapped, isFixedInfra]);

  // Sorted list of models
  const sortedModels = useMemo(() => {
    const list = [...evaluatedModels];
    if (sortField === 'score') {
      return list.sort((a, b) => {
        if (a.isDisqualified && !b.isDisqualified) return 1;
        if (!a.isDisqualified && b.isDisqualified) return -1;
        return b.compositeScore - a.compositeScore;
      });
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [evaluatedModels, sortField]);

  // #1 Recommended Model (Optimal Fit)
  const optimalModel = useMemo(() => {
    const qualified = sortedModels.filter((m) => !m.isDisqualified);
    return qualified.length > 0 ? qualified[0] : null;
  }, [sortedModels]);

  // Reset to defaults
  const handleReset = () => {
    setWorkload('Workplace Productivity');
    setSovereignty('Multi-Tenant Public Cloud');
    setCostModel('Variable Pay-per-Token API');
    setLatency('Standard Web API');
  };

  // Generate Architecture Decision Record (ADR)
  const generateAdrMarkdown = () => {
    const date = new Date().toISOString().split('T')[0];
    const disqualifiedList = evaluatedModels
      .filter((m) => m.isDisqualified)
      .map((m) => `- **${m.name}**: ${m.disqualificationReason}`)
      .join('\n');

    const qualifiedList = sortedModels
      .filter((m) => !m.isDisqualified)
      .map((m, idx) => `${idx + 1}. **${m.name}** (Score: ${m.compositeScore}/100) - ${m.hostingFootprint}`)
      .join('\n');

    return `# Architecture Decision Record (ADR)
## ADR-009: Enterprise LLM Infrastructure & Model Selection Matrix

**Status:** Accepted & Enforced
**Date:** ${date}
**Author:** Enterprise Cloud & AI Architecture Review Board

---

### 1. Context & Architectural Requirements
The enterprise architecture board conducted an automated workload suitability assessment configured with the following boundaries:
- **Workload Category:** ${workload}
- **Data Sovereignty Mandate:** ${sovereignty}
- **Financial Cost Model:** ${costModel}
- **Latency & Determinism SLA:** ${latency}

---

### 2. Decision Outcome: #1 Recommended Architecture
**Selected Model:** ${optimalModel?.name || 'None Qualified'}
- **Vendor / Ecosystem:** ${optimalModel?.provider}
- **Architecture Class:** ${optimalModel?.isOpenWeight ? 'Open-Weight Sovereign Infrastructure' : 'Managed Enterprise SaaS'}
- **Target Hosting Footprint:** ${optimalModel?.hostingFootprint}
- **Hardware Profile:** ${optimalModel?.recommendedHardware}
- **Composite Suitability Score:** ${optimalModel?.compositeScore}/100

---

### 3. Compliance & Disqualification Log
${isProprietaryDisqualified
  ? `> **Sovereignty & Governance Alert Enforced:**
> Air-gapped isolation or fixed OpEx was mandated. All proprietary SaaS models requiring external cloud ingress were disqualified.

${disqualifiedList}`
  : 'All evaluated models qualified under standard public cloud and variable consumption parameters.'}

---

### 4. Ranked Model Fit
${qualifiedList}

---

### 5. Architectural Consequences & Trade-offs
- **OpEx vs. CapEx:** ${isFixedInfra ? 'Predictable fixed hardware depreciation; eliminates runaway token billing risk.' : 'Variable pay-per-token API consumption model with minimal upfront hardware CapEx.'}
- **Security & Data Ingress:** ${isAirGapped ? 'Zero data egress to external LLM providers. Zero third-party telemetry.' : 'Encrypted cloud transit under hyperscaler DPA and SOC 2 / ISO 27001 boundaries.'}
- **Operational Footprint:** ${optimalModel?.isOpenWeight ? 'Requires dedicated Kubernetes and OCI inference container (vLLM / TGI / OpenAI-compatible API) node management.' : 'Zero local infrastructure maintenance; reliance on hyperscaler SLA.'}
`;
  };

  const handleCopyAdr = () => {
    navigator.clipboard.writeText(generateAdrMarkdown());
    setCopiedAdr(true);
    setTimeout(() => setCopiedAdr(false), 2500);
  };

  return (
    <div id="enterprise-matrix-app" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header id="matrix-header" className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-950/50 border border-cyan-400/20">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  Enterprise LLM Workload Selection Matrix
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
                  v2025.2 Architecture
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Architectural Decision Framework • Sovereignty, Latency & OpEx Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="export-adr-btn"
              onClick={() => setShowAdrModal(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5 shadow-sm"
              title="Generate Architecture Decision Record"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Export</span> ADR
            </button>
            <button
              id="reset-matrix-btn"
              onClick={handleReset}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors flex items-center gap-1"
              title="Reset parameters to default"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* Quick Presets Bar */}
        <section id="presets-section" className="bg-slate-900/40 rounded-xl border border-slate-800/80 p-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Enterprise Architecture Presets:
            </span>
            <span className="text-[11px] text-slate-400">
              Select an archetype to populate target governance constraints
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {PRESETS.map((p) => {
              const isActive =
                workload === p.workload &&
                sovereignty === p.sovereignty &&
                costModel === p.costModel &&
                latency === p.latency;

              return (
                <button
                  key={p.name}
                  id={`preset-${p.tag.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    setWorkload(p.workload);
                    setSovereignty(p.sovereignty);
                    setCostModel(p.costModel);
                    setLatency(p.latency);
                  }}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-all flex flex-col justify-between ${
                    isActive
                      ? 'bg-cyan-950/60 border-cyan-500 text-cyan-100 shadow-sm shadow-cyan-950'
                      : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="font-medium text-[12px] truncate">{p.name}</div>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 text-slate-300">
                      {p.tag}
                    </span>
                    <span className="text-cyan-400 font-mono">Select →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Configuration Deck: The 4 Enterprise Control Dimensions */}
        <section id="configuration-deck" className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                Architectural Workload Configuration
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-400">
              4 Active Constraints
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Workload Category */}
            <div id="control-workload" className="space-y-2">
              <label htmlFor="workload-select" className="text-xs font-medium text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  1. Workload Category
                </span>
                <span className="text-[11px] text-slate-400 font-mono">Functional SLA</span>
              </label>
              <div className="relative">
                <select
                  id="workload-select"
                  value={workload}
                  onChange={(e) => setWorkload(e.target.value as WorkloadCategory)}
                  aria-label="Workload Category"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-100 text-xs rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors appearance-none cursor-pointer pr-9"
                >
                  <option value="Workplace Productivity">Workplace Productivity</option>
                  <option value="Massive Document Context">Massive Document Context</option>
                  <option value="High-Volume Automation">High-Volume Automation</option>
                  <option value="Agentic Workflow">Agentic Workflow</option>
                  <option value="Edge/Local Microservice">Edge/Local Microservice</option>
                  <option value="Complex Reasoning">Complex Reasoning</option>
                </select>
                <ChevronRight className="w-4 h-4 text-slate-400 absolute right-3 top-3 rotate-90 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {workload === 'Workplace Productivity' && 'Office drafting, spreadsheet reasoning, email synthesis & collaboration.'}
                {workload === 'Massive Document Context' && '100k+ to 2M tokens context, legal dossiers, codebase-wide analysis.'}
                {workload === 'High-Volume Automation' && 'Continuous automated ETL, log triage, high-throughput data extraction.'}
                {workload === 'Agentic Workflow' && 'Autonomous multi-step tool calling, dynamic loops, and execution code engines.'}
                {workload === 'Edge/Local Microservice' && 'Air-gapped factory branch, embedded microservices, zero-network IoT.'}
                {workload === 'Complex Reasoning' && 'Formal logic verification, algorithmic code synthesis, mathematical proofs.'}
              </p>
            </div>

            {/* 2. Data Sovereignty Level */}
            <div id="control-sovereignty" className="space-y-2">
              <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  2. Data Sovereignty Level
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                  isAirGapped
                    ? 'bg-amber-950/60 text-amber-300 border-amber-800'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}>
                  {isAirGapped ? 'Air-Gapped' : 'Cloud'}
                </span>
              </label>

              <div className="grid grid-cols-1 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-700">
                {(['Multi-Tenant Public Cloud', 'Dedicated Cloud VPC', 'Sovereign Air-Gapped On-Premises'] as SovereigntyLevel[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSovereignty(level)}
                    className={`text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      sovereignty === level
                        ? level === 'Sovereign Air-Gapped On-Premises'
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50 font-semibold'
                          : 'bg-cyan-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <span className="truncate">{level}</span>
                    {sovereignty === level && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                {isAirGapped ? 'Physical perimeter; 0 internet egress; Disqualifies proprietary SaaS.' : 'Enterprise tenant isolation under cloud DPA guarantees.'}
              </p>
            </div>

            {/* 3. Cost Model */}
            <div id="control-cost" className="space-y-2">
              <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Coins className="w-3.5 h-3.5 text-cyan-400" />
                  3. Cost Model
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                  isFixedInfra
                    ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}>
                  {isFixedInfra ? '0-Token OpEx' : 'Pay/Token'}
                </span>
              </label>

              <div className="grid grid-cols-1 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-700">
                {(['Variable Pay-per-Token API', 'Fixed Infrastructure / Zero-Token OpEx'] as CostModel[]).map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setCostModel(model)}
                    className={`text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      costModel === model
                        ? model === 'Fixed Infrastructure / Zero-Token OpEx'
                          ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/50 font-semibold'
                          : 'bg-cyan-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <span className="truncate">{model}</span>
                    {costModel === model && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                {isFixedInfra ? 'Flat CapEx amortization; 0 per-token bill; Disqualifies SaaS APIs.' : 'Consumption-based billing; zero hardware capital investment.'}
              </p>
            </div>

            {/* 4. Latency Target */}
            <div id="control-latency" className="space-y-2">
              <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                  4. Latency Target
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {latency === 'Deterministic Sub-Second' ? '< 250ms' : 'Standard'}
                </span>
              </label>

              <div className="grid grid-cols-1 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-700">
                {(['Standard Web API', 'Deterministic Sub-Second'] as LatencyTarget[]).map((lat) => (
                  <button
                    key={lat}
                    type="button"
                    onClick={() => setLatency(lat)}
                    className={`text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      latency === lat
                        ? lat === 'Deterministic Sub-Second'
                          ? 'bg-violet-500/20 text-violet-200 border border-violet-500/50 font-semibold'
                          : 'bg-cyan-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <span className="truncate">{lat}</span>
                    {latency === lat && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                {latency === 'Deterministic Sub-Second'
                  ? 'Guaranteed p95 <250ms local GPU inference (vLLM / OCI containers).'
                  : 'Standard cloud API response times (p95 ~800ms - 2.5s).'}
              </p>
            </div>
          </div>
        </section>

        {/* Dynamic Disqualification & Sovereignty Alert Banner */}
        {isProprietaryDisqualified && (
          <div
            id="sovereignty-disqualification-alert"
            role="alert"
            className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-slate-900/90 to-amber-950/40 p-5 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-amber-200 tracking-wide uppercase">
                    Mandatory Enterprise Governance Alert: Open-Weight Architecture Enforced
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-900/80 text-amber-300 border border-amber-700/60 font-semibold">
                    {isAirGapped && isFixedInfra
                      ? 'Air-Gapped + Fixed OpEx Active'
                      : isAirGapped
                      ? 'Air-Gapped Sovereign Active'
                      : 'Fixed Infrastructure Active'}
                  </span>
                </div>

                <p className="text-xs text-amber-100/90 leading-relaxed">
                  You have selected <span className="font-semibold text-amber-300">{isAirGapped ? 'Sovereign Air-Gapped On-Premises' : 'Fixed Infrastructure / Zero-Token OpEx'}</span>.
                  Under this constraint, all proprietary hyperscaler SaaS models (
                  <span className="font-semibold text-white">Microsoft Copilot</span>,{' '}
                  <span className="font-semibold text-white">OpenAI ChatGPT/GPT-4o</span>, and{' '}
                  <span className="font-semibold text-white">Google Gemini</span>) are{' '}
                  <span className="font-semibold underline text-amber-300">strictly disqualified</span> from production deployment.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
                  <div className="bg-black/40 rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-300 mb-1">
                      <Lock className="w-3.5 h-3.5" />
                      Zero Data Scraping & Leakage
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Open-weight models execute inside your physically isolated perimeter with zero telemetry phone-home or model training exposure.
                    </p>
                  </div>

                  <div className="bg-black/40 rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-300 mb-1">
                      <Coins className="w-3.5 h-3.5" />
                      Zero Token Marginal Spend
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Dedicated on-premises GPU infrastructure (e.g., containerized vLLM / TGI on enterprise rack nodes) converts variable per-token bills into flat, depreciable compute capital.
                    </p>
                  </div>

                  <div className="bg-black/40 rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-1.5 font-semibold text-cyan-300 mb-1">
                      <Zap className="w-3.5 h-3.5" />
                      Deterministic Local SLAs
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Local inference removes public WAN jitter, API rate-limit throttling, and cloud queue delays for guaranteed sub-second response times.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Scorecard: #1 Recommended Model Banner */}
        {optimalModel && (
          <section id="optimal-recommendation-card" className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 rounded-2xl border border-cyan-500/40 p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Left Column: Optimal Badge & Model Summary */}
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 uppercase tracking-wider shadow-md shadow-cyan-950">
                    <Award className="w-3.5 h-3.5" />
                    #1 Recommended • Optimal Fit
                  </span>
                  <span className="text-xs font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800">
                    {optimalModel.provider}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Context: {optimalModel.baseContextWindow}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                    {optimalModel.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {optimalModel.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                  <div className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Deployment:</strong> {optimalModel.deploymentType}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Footprint:</strong> {optimalModel.hostingFootprint}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Composite Score Display & Quick Actions */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-6 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-cyan-400">
                      Composite Fit Score
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      Weighted Architectural Metric
                    </div>
                  </div>
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-b from-cyan-500/20 to-slate-950 border-2 border-cyan-400 flex flex-col items-center justify-center shadow-lg shadow-cyan-950/60">
                    <span className="text-3xl font-black text-white font-mono leading-none">
                      {optimalModel.compositeScore}
                    </span>
                    <span className="text-[10px] text-cyan-300 font-mono mt-0.5">/ 100</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    id="optimal-inspect-specs-btn"
                    onClick={() => setSelectedModelForModal(optimalModel)}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-cyan-950"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Inspect Hardware & Specs
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Side-by-Side Comparison Matrix Table */}
        <section id="comparison-matrix-section" className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
          {/* Section Header */}
          <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/40">
            <div>
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Enterprise LLM Comparison & Scoring Matrix
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Side-by-side evaluation of all 6 candidate platforms against your selected boundaries
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span>Sort by:</span>
                <button
                  onClick={() => setSortField('score')}
                  className={`px-2 py-1 rounded text-xs transition-colors ${
                    sortField === 'score'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Rank Score
                </button>
                <button
                  onClick={() => setSortField('name')}
                  className={`px-2 py-1 rounded text-xs transition-colors ${
                    sortField === 'name'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Name
                </button>
              </div>
            </div>
          </div>

          {/* Responsive Comparison Matrix Table */}
          <div className="overflow-x-auto">
            <table id="matrix-table" className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-[11px] uppercase tracking-wider text-slate-400 font-mono">
                  <th scope="col" className="py-3.5 px-4 font-semibold">Model & Family</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold text-center">Fit Score</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold">Deployment Type</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold">Token Cost Risk</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold">Hosting Footprint</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold">Best-Fit Enterprise Use Case</th>
                  <th scope="col" className="py-3.5 px-4 font-semibold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sortedModels.map((model, index) => {
                  const isOptimal = !model.isDisqualified && optimalModel?.id === model.id;
                  const isGrayedOut = model.isDisqualified;

                  return (
                    <tr
                      key={model.id}
                      id={`model-row-${model.id}`}
                      className={`transition-colors group ${
                        isGrayedOut
                          ? 'opacity-40 grayscale bg-slate-950/60 hover:opacity-75 hover:grayscale-0'
                          : isOptimal
                          ? 'bg-cyan-950/20 hover:bg-cyan-950/30'
                          : 'hover:bg-slate-800/40'
                      }`}
                    >
                      {/* 1. Model Name */}
                      <td className="py-4 px-4 align-top">
                        <div className="flex items-start gap-2.5">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                            isGrayedOut
                              ? 'bg-slate-900 border-slate-800 text-slate-500'
                              : isOptimal
                              ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                              : 'bg-slate-800 border-slate-700 text-slate-300'
                          }`}>
                            {model.isOpenWeight ? <Cpu className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className={`font-bold text-sm ${isGrayedOut ? 'line-through text-slate-400' : 'text-white'}`}>
                                {model.name}
                              </span>
                              {isOptimal && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-slate-950 uppercase">
                                  Optimal Fit
                                </span>
                              )}
                              {isGrayedOut && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-bold bg-red-950/80 text-red-400 border border-red-800">
                                  Disqualified
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                              <span>{model.provider}</span>
                              <span>•</span>
                              <span className="font-mono text-[10px]">
                                {model.isOpenWeight ? 'Open-Weight' : 'Proprietary SaaS'}
                              </span>
                            </div>

                            {/* Disqualification callout on row if disqualified */}
                            {isGrayedOut && (
                              <div className="mt-1.5 text-[11px] text-red-300/90 font-mono flex items-start gap-1 bg-red-950/40 p-1.5 rounded border border-red-900/50">
                                <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-400" />
                                <span>{model.disqualificationReason}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* 2. Fit Score */}
                      <td className="py-4 px-4 align-top text-center">
                        {isGrayedOut ? (
                          <div className="font-mono text-slate-500 font-bold text-sm">
                            0 / 100
                            <div className="text-[9px] uppercase tracking-wider text-red-400 font-sans mt-0.5">Vetoed</div>
                          </div>
                        ) : (
                          <div className="inline-flex flex-col items-center">
                            <div className="flex items-center gap-1">
                              <span className={`text-base font-black font-mono ${
                                model.compositeScore >= 90
                                  ? 'text-cyan-300'
                                  : model.compositeScore >= 75
                                  ? 'text-emerald-300'
                                  : 'text-slate-300'
                              }`}>
                                {model.compositeScore}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">/100</span>
                            </div>
                            {/* Mini score bar */}
                            <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                              <div
                                className={`h-full rounded-full ${
                                  model.compositeScore >= 90
                                    ? 'bg-cyan-400'
                                    : model.compositeScore >= 75
                                    ? 'bg-emerald-400'
                                    : 'bg-slate-400'
                                }`}
                                style={{ width: `${model.compositeScore}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </td>

                      {/* 3. Deployment Type */}
                      <td className="py-4 px-4 align-top text-slate-300">
                        <div className="font-medium text-[12px]">{model.deploymentType}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                          {model.isOpenWeight ? 'Self-Hosted / Container' : 'Cloud Endpoint'}
                        </div>
                      </td>

                      {/* 4. Token Cost Risk */}
                      <td className="py-4 px-4 align-top">
                        <span className={`inline-flex items-center px-2 py-1 rounded text-[11px] font-medium border ${
                          model.isOpenWeight
                            ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/80'
                            : 'bg-amber-950/60 text-amber-300 border-amber-800/80'
                        }`}>
                          {model.isOpenWeight ? 'Zero Token OpEx Risk' : 'High / Variable Token Risk'}
                        </span>
                        <div className="text-[11px] text-slate-400 mt-1">
                          {model.tokenCostRisk}
                        </div>
                      </td>

                      {/* 5. Hosting Footprint */}
                      <td className="py-4 px-4 align-top text-slate-300">
                        <div className="flex items-start gap-1.5">
                          <Server className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="font-mono text-[11px] text-slate-200">
                            {model.hostingFootprint}
                          </span>
                        </div>
                      </td>

                      {/* 6. Best-Fit Enterprise Use Case */}
                      <td className="py-4 px-4 align-top text-slate-300">
                        <div className="text-[12px] leading-relaxed">
                          {model.bestFitUseCase}
                        </div>
                      </td>

                      {/* 7. Action: Spec Inspection */}
                      <td className="py-4 px-4 align-top text-right">
                        <button
                          id={`inspect-btn-${model.id}`}
                          onClick={() => setSelectedModelForModal(model)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/60 border border-transparent hover:border-cyan-800 transition-colors inline-flex items-center gap-1"
                        >
                          Specs <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Deep Architectural Insights Section */}
        <section id="insights-section" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Sovereignty Matrix */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Sovereignty & Isolation Rule
            </div>
            <h4 className="text-sm font-bold text-white">Air-Gapped Datacenter Reality</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hyperscaler SaaS models require continuous public internet round-trips for authorization, telemetry, and execution. When classified or proprietary data cannot cross organizational firewalls, only open-weight models (Llama 3.1, Mistral, Phi) deployable via standard local serving runtimes (vLLM, TGI, OCI containers) qualify.
            </p>
          </div>

          {/* Card 2: Cost Economics */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
              <Coins className="w-4 h-4" />
              Token Economics & OpEx Guardrails
            </div>
            <h4 className="text-sm font-bold text-white">Uncapped Token Runaways</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              In high-volume automation or autonomous agent loops, a single bug can trigger millions of unexpected API tokens overnight. Fixed infrastructure hosting on dedicated GPU nodes caps inference costs at depreciable hardware power and rack space—guaranteeing 0 token financial risk.
            </p>
          </div>

          {/* Card 3: Hardware Footprints */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-violet-400 font-semibold text-xs uppercase tracking-wider">
              <Cpu className="w-4 h-4" />
              Hardware Footprint & Sizing
            </div>
            <h4 className="text-sm font-bold text-white">Hardware Matchmaking</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Model parameters directly dictate hardware budget. Phi-3/4 runs on edge workstations, industrial micro-PCs, or local NPUs; Mistral MoE operates smoothly on 2U dual-GPU servers (2x 48GB+ VRAM); while full Llama 3.1 405B requires a multi-GPU rack node (8x 80GB+ HBM accelerators with high-speed interconnect) to deliver enterprise conversational throughput.
            </p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 mt-8 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>Enterprise LLM Workload Selection Matrix • Zero External Backend Dependencies</span>
          <div className="flex items-center gap-4 text-slate-400">
            <span>NIST AI RMF Aligned</span>
            <span>•</span>
            <span>Air-Gap & VPC Certified</span>
          </div>
        </div>
      </footer>

      {/* MODEL DETAILS MODAL */}
      {selectedModelForModal && (
        <div
          id="model-spec-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedModelForModal(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {selectedModelForModal.name}
                  </h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                    {selectedModelForModal.provider}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {selectedModelForModal.deploymentType}
                </p>
              </div>
              <button
                onClick={() => setSelectedModelForModal(null)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px] mb-1">
                  Architecture & Ecosystem Overview
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {selectedModelForModal.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono">
                <div>
                  <span className="text-slate-500 block text-[10px]">HOSTING FOOTPRINT</span>
                  <span className="text-slate-200">{selectedModelForModal.hostingFootprint}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">CONTEXT WINDOW</span>
                  <span className="text-slate-200">{selectedModelForModal.baseContextWindow}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">TOKEN OPEX RISK</span>
                  <span className="text-slate-200">{selectedModelForModal.tokenCostRisk}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">LICENSING</span>
                  <span className="text-slate-200">{selectedModelForModal.licenseType}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px] mb-1">
                  Recommended Dedicated Hardware Target
                </h4>
                <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/60 text-cyan-200 font-mono">
                  {selectedModelForModal.recommendedHardware}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px] mb-1.5">
                  Key Architectural Strengths
                </h4>
                <ul className="space-y-1.5">
                  {selectedModelForModal.keyStrengths.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px] mb-1.5">
                  Governance & Operational Considerations
                </h4>
                <ul className="space-y-1.5">
                  {selectedModelForModal.operationalConsiderations.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-400">
                      <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-800 pt-4 flex justify-end">
              <button
                onClick={() => setSelectedModelForModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT ADR MODAL */}
      {showAdrModal && (
        <div
          id="adr-export-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowAdrModal(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-base font-bold text-white">
                    Architecture Decision Record (ADR-009)
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ready to copy directly into Confluence, Jira, or Git architectural documentation
                </p>
              </div>
              <button
                onClick={() => setShowAdrModal(false)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="relative">
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-cyan-200/90 text-xs font-mono overflow-x-auto whitespace-pre-wrap max-h-[50vh]">
                {generateAdrMarkdown()}
              </pre>
            </div>

            <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {copiedAdr ? '✓ Copied to clipboard!' : 'Formats standard markdown decision log.'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyAdr}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors flex items-center gap-1.5 shadow-md shadow-cyan-950"
                >
                  {copiedAdr ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedAdr ? 'Copied Markdown' : 'Copy ADR Markdown'}
                </button>
                <button
                  onClick={() => setShowAdrModal(false)}
                  className="px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
