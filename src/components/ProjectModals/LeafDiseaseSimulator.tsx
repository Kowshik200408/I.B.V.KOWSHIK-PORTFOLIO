import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, X, Upload, Sparkles, Scan, ArrowRight, ShieldCheck } from 'lucide-react';

interface Props {
  onClose: () => void;
}

interface CropSample {
  id: string;
  name: string;
  plant: string;
  diagnosis: string;
  isHealthy: boolean;
  confidence: number;
  symptoms: string[];
  recommendation: string;
  imageBg: string;
  accentColor: string;
}

const CROP_SAMPLES: CropSample[] = [
  {
    id: 'tomato-early-blight',
    name: 'Tomato Leaf Sample #A1',
    plant: 'Tomato (Solanum lycopersicum)',
    diagnosis: 'Early Blight (Alternaria solani)',
    isHealthy: false,
    confidence: 96.8,
    symptoms: [
      'Concentric dark brown circular rings on mature foliage',
      'Yellow chlorotic halos surrounding lesions',
      'Target-like pattern progressing from lower leaves upward'
    ],
    recommendation: 'Apply copper-based or chlorothalonil fungicide. Prune infected lower branches to enhance air circulation and drip irrigate to minimize leaf wetness.',
    imageBg: 'from-amber-900/40 via-emerald-950/40 to-slate-900',
    accentColor: 'text-amber-400'
  },
  {
    id: 'potato-late-blight',
    name: 'Potato Leaf Sample #B4',
    plant: 'Potato (Solanum tuberosum)',
    diagnosis: 'Late Blight (Phytophthora infestans)',
    isHealthy: false,
    confidence: 98.2,
    symptoms: [
      'Water-soaked dark lesions rapidly expanding across leaf margins',
      'White fungal sporulation visible under humid conditions on leaf undersides',
      'Severe tissue necrosis causing rapid foliage collapse'
    ],
    recommendation: 'Immediate preventative fungicide application (Mancozeb/Cymoxanil). Eliminate cull piles and avoid sprinkler irrigation during overcast humidity.',
    imageBg: 'from-rose-950/50 via-slate-900 to-emerald-950/40',
    accentColor: 'text-rose-400'
  },
  {
    id: 'apple-rust',
    name: 'Apple Leaf Sample #C2',
    plant: 'Apple (Malus domestica)',
    diagnosis: 'Cedar Apple Rust (Gymnosporangium)',
    isHealthy: false,
    confidence: 94.5,
    symptoms: [
      'Bright orange-yellow circular spots on the upper leaf surface',
      'Small raised fruiting bodies forming raised centers',
      'Early defoliation causing fruit yield reduction'
    ],
    recommendation: 'Spray protective myclobutanil fungicide from pink-bud stage through petal fall. Remove adjacent wild cedar/juniper hosts within 500 meters.',
    imageBg: 'from-amber-950/50 via-emerald-950/30 to-slate-900',
    accentColor: 'text-amber-300'
  },
  {
    id: 'healthy-corn',
    name: 'Corn Foliage Sample #H1',
    plant: 'Maize / Corn (Zea mays)',
    diagnosis: 'Healthy Foliage (Zero Pathogen Detected)',
    isHealthy: true,
    confidence: 99.1,
    symptoms: [
      'Uniform chlorophyll distribution with vibrant green coloration',
      'Zero chlorosis, rust pustules, or necrotic lesions',
      'Intact vascular bundles and optimal leaf turgor'
    ],
    recommendation: 'Maintain standard balanced N-P-K nutrient feeding and routine bi-weekly agricultural scouting.',
    imageBg: 'from-emerald-900/40 via-slate-900 to-emerald-950/40',
    accentColor: 'text-emerald-400'
  }
];

export const LeafDiseaseSimulator: React.FC<Props> = ({ onClose }) => {
  const [selectedSample, setSelectedSample] = useState<CropSample>(CROP_SAMPLES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [pipelineStep, setPipelineStep] = useState<number>(3); // 1 to 4

  const handleSelectSample = (sample: CropSample) => {
    setSelectedSample(sample);
    setIsScanning(true);
    setPipelineStep(1);

    setTimeout(() => setPipelineStep(2), 250);
    setTimeout(() => setPipelineStep(3), 500);
    setTimeout(() => {
      setPipelineStep(4);
      setIsScanning(false);
    }, 750);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Scan className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100">
                Leaf Disease Detection & Computer Vision Scanner
              </h3>
              <p className="text-xs text-slate-400">
                Deep Learning (CNN) + Data Augmentation (2025) · Model Interactive Demo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Sample Picker */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-400 tracking-wider">
                Select Botanical Leaf Sample for Inspection
              </label>
              <span className="text-[11px] text-slate-500">4 Plant Pathology Models</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {CROP_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`text-left p-3 rounded-xl border transition-all text-xs ${
                    selectedSample.id === sample.id
                      ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200'
                      : 'border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold truncate">{sample.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">{sample.plant.split(' ')[0]}</div>
                  <div className="mt-1 text-[10px] font-mono">
                    {sample.isHealthy ? (
                      <span className="text-emerald-400 font-medium">Healthy</span>
                    ) : (
                      <span className="text-amber-400 font-medium">Infected</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Deep Learning Pipeline Indicator */}
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
            <div className="text-[11px] font-semibold text-slate-400 mb-2">
              CNN Inference Pipeline Stages:
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {[
                { title: '1. Resize & Normalize', desc: '224x224 RGB / NumPy' },
                { title: '2. Augmentation', desc: 'Rotated & Scaled' },
                { title: '3. Feature Convolutions', desc: 'Conv2D + MaxPool' },
                { title: '4. Softmax Classification', desc: 'Multi-Class Label' }
              ].map((step, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg border text-[11px] ${
                    pipelineStep >= idx + 1
                      ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200'
                      : 'border-slate-800 bg-slate-900/40 text-slate-500'
                  }`}
                >
                  <div className="font-medium">{step.title}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Inspection View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Visualizer Simulation Frame */}
            <div className="lg:col-span-6 bg-gradient-to-b from-slate-950 to-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col items-center justify-center relative min-h-[260px] overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${selectedSample.imageBg} opacity-60`} />

              {/* Grid overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

              {/* Scanning visualizer */}
              <div className="relative z-10 w-full max-w-xs p-4 rounded-xl border border-slate-700/60 bg-slate-900/80 backdrop-blur-sm shadow-xl text-center space-y-3">
                <div className="relative mx-auto w-24 h-24 rounded-full border-2 border-dashed border-emerald-500/60 flex items-center justify-center bg-emerald-950/30">
                  <Scan className={`w-10 h-10 ${selectedSample.accentColor} ${isScanning ? 'animate-pulse' : ''}`} />
                  {isScanning && (
                    <div className="absolute inset-0 border-2 border-emerald-400 rounded-full animate-ping opacity-40" />
                  )}
                </div>

                <div>
                  <div className="text-sm font-semibold text-slate-100">{selectedSample.name}</div>
                  <div className="text-xs text-slate-400 italic">{selectedSample.plant}</div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-950/80 border border-slate-800">
                  {selectedSample.isHealthy ? (
                    <span className="text-emerald-400">Diagnosis: Healthy</span>
                  ) : (
                    <span className="text-amber-400">Pathology Detected</span>
                  )}
                </div>
              </div>

              {/* Bottom tag */}
              <div className="relative z-10 mt-3 text-[11px] text-slate-400 font-mono">
                Model: Custom 4-Layer Convolutional Network with ReLU & Dropout
              </div>
            </div>

            {/* Diagnostic Details */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4 bg-slate-950/70 p-5 rounded-xl border border-slate-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400">Inferred Pathological Classification</span>
                    <h4 className={`text-base font-bold mt-0.5 ${selectedSample.accentColor}`}>
                      {selectedSample.diagnosis}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400">Confidence</span>
                    <div className="text-lg font-mono font-bold text-slate-100 tabular-nums">
                      {selectedSample.confidence}%
                    </div>
                  </div>
                </div>

                {/* Symptoms */}
                <div>
                  <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Observed Diagnostic Markers
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {selectedSample.symptoms.map((symptom, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Agronomist Remediation */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Agronomic Recommendation</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {selectedSample.recommendation}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-lg text-[11px] text-emerald-300">
                <strong>Tech Stack:</strong> Python, NumPy for preprocessing, MySQL image record storage, HTML/CSS/JS frontend.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs text-slate-400">
          <span>Leaf Disease Detection System (2025)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition-colors"
          >
            Close Scanner
          </button>
        </div>

      </div>
    </div>
  );
};
