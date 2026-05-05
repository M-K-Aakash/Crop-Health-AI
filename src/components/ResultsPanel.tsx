import type { AnalysisResult } from "./AnalysisSection";
import { AlertTriangle, CheckCircle2, Shield, TrendingUp } from "lucide-react";

const severityConfig = {
  healthy: { label: "Healthy", color: "bg-severity-low", textColor: "text-severity-low" },
  low: { label: "Low", color: "bg-severity-low", textColor: "text-severity-low" },
  moderate: { label: "Moderate", color: "bg-severity-moderate", textColor: "text-severity-moderate" },
  high: { label: "High", color: "bg-severity-high", textColor: "text-severity-high" },
  critical: { label: "Critical", color: "bg-severity-critical", textColor: "text-severity-critical" },
};

const ResultsPanel = ({ results }: { results: AnalysisResult[] }) => {
  const primary = results[0];
  const sc = severityConfig[primary.severity];

  return (
    <div className="space-y-6 animate-reveal-up">
      {/* Primary result card */}
      <div className="backdrop-blur-md bg-card/40 border border-white/10 rounded-3xl p-8 shadow-xl shadow-primary/5">
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Primary Detection</p>
            <h3 className="text-xl font-bold">{primary.disease}</h3>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${sc.color}/15 ${sc.textColor}`}>
            <AlertTriangle className="w-3.5 h-3.5" />
            {sc.label} Severity
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Confidence", value: `${primary.confidence}%`, icon: Shield },
            { label: "Severity Score", value: `${primary.severityScore}/100`, icon: TrendingUp },
            { label: "Affected Area", value: `${primary.affectedArea}%`, icon: AlertTriangle },
          ].map((m) => (
            <div key={m.label} className="bg-muted/50 rounded-xl p-4">
              <div className="flex items-center gap-1.5 mb-1">
                <m.icon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{m.label}</span>
              </div>
              <p className="text-lg font-bold data-mono">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Severity gauge */}
        <div className="mb-6">
          <p className="text-xs text-muted-foreground mb-2">Severity Distribution</p>
          <div className="h-3 rounded-full bg-muted overflow-hidden flex">
            <div className="bg-severity-low h-full" style={{ width: "20%" }} />
            <div className="bg-severity-moderate h-full" style={{ width: "20%" }} />
            <div className="bg-severity-high h-full" style={{ width: "20%" }} />
            <div className="bg-severity-critical h-full" style={{ width: "20%" }} />
            <div className="bg-muted h-full" style={{ width: "20%" }} />
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1 px-0.5">
            <span>Healthy</span><span>Low</span><span>Moderate</span><span>High</span><span>Critical</span>
          </div>
          {/* Indicator */}
          <div className="relative h-2 mt-1">
            <div
              className={`absolute w-2.5 h-2.5 rounded-full ${sc.color} border-2 border-background -top-0.5`}
              style={{ left: `${primary.severityScore}%`, transform: "translateX(-50%)" }}
            />
          </div>
        </div>

        {/* Spectral bands */}
        <div>
          <p className="text-xs text-muted-foreground mb-3">Spectral Band Reflectance</p>
          <div className="space-y-2">
            {primary.spectralBands.map((band) => (
              <div key={band.name} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-28 shrink-0 data-mono">{band.name}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary/70 rounded-full transition-all" style={{ width: `${band.value * 100}%` }} />
                </div>
                <span className="text-xs data-mono w-10 text-right">{band.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="backdrop-blur-md bg-card/40 border border-white/10 rounded-3xl p-8 shadow-lg shadow-primary/5">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Recommended Actions</p>
        <div className="space-y-2.5">
          {primary.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <p className="text-sm leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Secondary detections */}
      {results.length > 1 && (
        <div className="surface-elevated rounded-2xl p-6">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Other Detections</p>
          {results.slice(1).map((r) => {
            const rsc = severityConfig[r.severity];
            return (
              <div key={r.disease} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-sm">{r.disease}</p>
                  <p className="text-xs text-muted-foreground">{r.affectedArea}% affected area</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm data-mono">{r.confidence}%</span>
                  <span className={`text-xs font-medium ${rsc.textColor}`}>{rsc.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;
