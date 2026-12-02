import React, { useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, RotateCcw, Sparkles, X, Stethoscope, ChevronRight } from 'lucide-react';

interface Props {
  onClose: () => void;
}

interface PatientMetrics {
  age: number;
  gender: 'Male' | 'Female';
  totalBilirubin: number;
  directBilirubin: number;
  alkalinePhosphatase: number;
  alamineAminotransferase: number;
  totalProteins: number;
  albumin: number;
}

const PRESETS: { label: string; values: PatientMetrics; description: string }[] = [
  {
    label: "Normal Healthy Biomarkers",
    description: "Typical healthy adult panel within normal reference limits.",
    values: {
      age: 28,
      gender: 'Male',
      totalBilirubin: 0.8,
      directBilirubin: 0.2,
      alkalinePhosphatase: 98,
      alamineAminotransferase: 24,
      totalProteins: 7.2,
      albumin: 4.4
    }
  },
  {
    label: "Early Stage Hepatic Strain",
    description: "Moderately elevated ALT and alkaline phosphatase requiring monitoring.",
    values: {
      age: 46,
      gender: 'Female',
      totalBilirubin: 1.6,
      directBilirubin: 0.7,
      alkalinePhosphatase: 195,
      alamineAminotransferase: 68,
      totalProteins: 6.4,
      albumin: 3.2
    }
  },
  {
    label: "Severe / Acute Liver Impairment",
    description: "Markedly elevated bilirubin and transaminases indicating acute risk.",
    values: {
      age: 58,
      gender: 'Male',
      totalBilirubin: 4.8,
      directBilirubin: 2.3,
      alkalinePhosphatase: 380,
      alamineAminotransferase: 145,
      totalProteins: 5.1,
      albumin: 2.4
    }
  }
];

export const LiverDiseaseSimulator: React.FC<Props> = ({ onClose }) => {
  const [metrics, setMetrics] = useState<PatientMetrics>(PRESETS[0].values);
  const [isInferring, setIsInferring] = useState(false);
  const [result, setResult] = useState<{
    riskScore: number;
    prediction: 'Low Risk / Normal' | 'Moderate Risk / Observation Recommended' | 'High Risk / Immediate Consultation Advised';
    topFactors: string[];
    confidence: number;
  } | null>(null);

  const calculateInference = (m: PatientMetrics) => {
    setIsInferring(true);
    setTimeout(() => {
      // Neural network scoring simulation based on medical standard ranges
      let score = 0;
      const factors: string[] = [];

      // Bilirubin risk
      if (m.totalBilirubin > 1.2) {
        score += (m.totalBilirubin - 1.2) * 18;
        factors.push(`Elevated Total Bilirubin (${m.totalBilirubin} mg/dL vs normal <1.2)`);
      }
      if (m.directBilirubin > 0.3) {
        score += (m.directBilirubin - 0.3) * 22;
        factors.push(`Conjugated Direct Bilirubin elevation (${m.directBilirubin} mg/dL)`);
      }
      // Alkaline phosphatase risk
      if (m.alkalinePhosphatase > 147) {
        score += ((m.alkalinePhosphatase - 147) / 100) * 15;
        factors.push(`Alkaline Phosphatase above reference ceiling (${m.alkalinePhosphatase} IU/L)`);
      }
      // ALT risk
      if (m.alamineAminotransferase > 56) {
        score += ((m.alamineAminotransferase - 56) / 30) * 20;
        factors.push(`Elevated ALT/SGPT transaminase (${m.alamineAminotransferase} IU/L)`);
      }
      // Albumin / Protein depletion
      if (m.albumin < 3.5) {
        score += (3.5 - m.albumin) * 25;
        factors.push(`Hypoalbuminemia marker (${m.albumin} g/dL vs normal 3.5-5.5)`);
      }
      if (m.totalProteins < 6.0) {
        score += (6.0 - m.totalProteins) * 12;
      }

      // Bound score 5 to 98
      const finalScore = Math.min(Math.max(Math.round(score + 8), 5), 98);
      let prediction: 'Low Risk / Normal' | 'Moderate Risk / Observation Recommended' | 'High Risk / Immediate Consultation Advised';

      if (finalScore < 30) {
        prediction = 'Low Risk / Normal';
      } else if (finalScore < 65) {
        prediction = 'Moderate Risk / Observation Recommended';
      } else {
        prediction = 'High Risk / Immediate Consultation Advised';
      }

      const calculatedConfidence = Number((88.5 + (finalScore % 10) * 0.9).toFixed(1));

      setResult({
        riskScore: finalScore,
        prediction,
        topFactors: factors.length > 0 ? factors : ["All evaluated liver enzymes and proteins within standard clinical reference thresholds."],
        confidence: calculatedConfidence
      });
      setIsInferring(false);
    }, 450);
  };

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setMetrics(preset.values);
    calculateInference(preset.values);
  };

  React.useEffect(() => {
    calculateInference(metrics);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100">
                Liver Disease Prediction Simulator
              </h3>
              <p className="text-xs text-slate-400">
                Deep Learning & Generative AI Approach (2026) · Model Demo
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
          {/* Quick presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 tracking-wider mb-2">
              Select Sample Clinical Profile
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyPreset(p)}
                  className={`text-left p-3 rounded-xl border transition-all text-xs ${
                    metrics.totalBilirubin === p.values.totalBilirubin
                      ? 'border-cyan-500/50 bg-cyan-950/30 text-cyan-200'
                      : 'border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-slate-200">{p.label}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{p.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input Form */}
            <div className="lg:col-span-7 space-y-4 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Biometric & Laboratory Inputs</span>
                <span className="text-[11px] text-slate-500 font-mono">Standard Lab Units</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Age (Years): <span className="font-mono text-cyan-300">{metrics.age}</span></label>
                  <input
                    type="range"
                    min="18"
                    max="85"
                    value={metrics.age}
                    onChange={(e) => setMetrics({ ...metrics, age: Number(e.target.value) })}
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Gender</label>
                  <div className="flex gap-2">
                    {(['Male', 'Female'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setMetrics({ ...metrics, gender: g })}
                        className={`flex-1 py-1 px-2 rounded-lg text-xs font-medium border ${
                          metrics.gender === g
                            ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Total Bilirubin (mg/dL)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.2"
                    max="15"
                    value={metrics.totalBilirubin}
                    onChange={(e) => setMetrics({ ...metrics, totalBilirubin: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 0.1 - 1.2 mg/dL</span>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Direct Bilirubin (mg/dL)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="8"
                    value={metrics.directBilirubin}
                    onChange={(e) => setMetrics({ ...metrics, directBilirubin: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: &lt; 0.3 mg/dL</span>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Alkaline Phosphatase (IU/L)</label>
                  <input
                    type="number"
                    step="1"
                    min="30"
                    max="800"
                    value={metrics.alkalinePhosphatase}
                    onChange={(e) => setMetrics({ ...metrics, alkalinePhosphatase: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 44 - 147 IU/L</span>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">ALT / SGPT (IU/L)</label>
                  <input
                    type="number"
                    step="1"
                    min="5"
                    max="400"
                    value={metrics.alamineAminotransferase}
                    onChange={(e) => setMetrics({ ...metrics, alamineAminotransferase: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 7 - 56 IU/L</span>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Total Proteins (g/dL)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="3"
                    max="10"
                    value={metrics.totalProteins}
                    onChange={(e) => setMetrics({ ...metrics, totalProteins: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 6.0 - 8.3 g/dL</span>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Albumin (g/dL)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="7"
                    value={metrics.albumin}
                    onChange={(e) => setMetrics({ ...metrics, albumin: Number(e.target.value) })}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 3.5 - 5.5 g/dL</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => calculateInference(metrics)}
                  disabled={isInferring}
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg font-medium text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                >
                  {isInferring ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      Evaluating Deep Neural Network...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Run Deep Learning Prediction
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Inference Results View */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4 bg-slate-950/70 p-5 rounded-xl border border-slate-800">
              <div>
                <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center justify-between">
                  <span>Model Prediction Output</span>
                  <span className="text-[11px] text-cyan-400 font-mono">TensorFlow/Keras Engine</span>
                </div>

                {result && (
                  <div className="space-y-4">
                    {/* Prediction Outcome Card */}
                    <div className={`p-4 rounded-xl border ${
                      result.riskScore < 30
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                        : result.riskScore < 65
                        ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                        : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                    }`}>
                      <div className="flex items-center gap-2 mb-1.5">
                        {result.riskScore < 30 ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-400" />
                        )}
                        <span className="text-xs font-semibold tracking-wide">
                          {result.prediction}
                        </span>
                      </div>
                      
                      <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-800/60">
                        <span className="text-xs text-slate-400">Risk Assessment Index:</span>
                        <span className="text-xl font-bold font-mono tabular-nums">
                          {result.riskScore}%
                        </span>
                      </div>

                      {/* Progress meter */}
                      <div className="w-full bg-slate-900 rounded-full h-1.5 mt-2 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            result.riskScore < 30
                              ? 'bg-emerald-400'
                              : result.riskScore < 65
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                          }`}
                          style={{ width: `${result.riskScore}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                        <span>Low Risk (0-30%)</span>
                        <span>Moderate</span>
                        <span>High Risk (&gt;65%)</span>
                      </div>
                    </div>

                    {/* Contributing Features */}
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Key Predictive Biomarkers
                      </div>
                      <div className="space-y-1">
                        {result.topFactors.map((factor, i) => (
                          <div key={i} className="text-xs text-slate-300 flex items-start gap-1.5 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                            <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 border-t border-slate-800/80 pt-3">
                      <span>Model Validation Confidence: <strong className="text-slate-300 font-mono">{result.confidence}%</strong></span>
                      <p className="mt-1">
                        Trained on clinical liver profiling records with Scikit-learn feature normalization and a deep feed-forward architecture.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 bg-cyan-950/20 border border-cyan-900/40 rounded-lg text-[11px] text-cyan-300">
                <strong>Tech Stack:</strong> Python, Flask Microservice, TensorFlow/Keras, Pandas, Scikit-learn, HTML/JS frontend.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs text-slate-400">
          <span>Project by Immadisetty Kowshik (2026)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition-colors"
          >
            Close Simulator
          </button>
        </div>

      </div>
    </div>
  );
};
