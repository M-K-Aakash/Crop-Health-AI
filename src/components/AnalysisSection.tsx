import { useState, useCallback } from "react";
import { Upload, ImageIcon, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ResultsPanel from "./ResultsPanel";

export interface AnalysisResult {
  disease: string;
  confidence: number;
  severity: "healthy" | "low" | "moderate" | "high" | "critical";
  severityScore: number;
  affectedArea: number;
  recommendations: string[];
  spectralBands: { name: string; value: number }[];
}

const AnalysisSection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult[] | null>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) processFile(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setImage(base64);
      setResults(null);
      runAnalysis(base64);
    };
    reader.readAsDataURL(file);
  };

  const runAnalysis = async (imageBase64: string) => {
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-crop", {
        body: { imageBase64 },
      });

      if (error) {
        console.error("Analysis error:", error);
        toast.error("Analysis failed. Please try again.");
        setAnalyzing(false);
        return;
      }

      if (data?.error) {
        toast.error(data.error);
        setAnalyzing(false);
        return;
      }

      setResults(data.results);
    } catch (err) {
      console.error("Analysis error:", err);
      toast.error("Failed to analyze image. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResults(null);
    setAnalyzing(false);
  };

  return (
    <section id="analyze" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(120,119,198,0.05),transparent_50%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.05),transparent_50%)] pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-sm font-medium text-accent tracking-widest uppercase mb-3">AI Analysis</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Analyze your crop</h2>
          <p className="text-muted-foreground leading-relaxed">
            Upload a leaf or field image to receive an AI-powered disease assessment with severity grading.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {!image ? (
            <label
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center gap-6 border-2 border-dashed border-primary/20 rounded-3xl p-20 cursor-pointer hover:border-primary/40 hover:bg-primary/[0.03] transition-all duration-300 group relative overflow-hidden backdrop-blur-sm bg-card/30"
            >
              {/* Animated background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Upload className="w-7 h-7 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-medium mb-1">Drop an image here or click to upload</p>
                <p className="text-sm text-muted-foreground">Supports JPG, PNG, TIFF — max 20MB</p>
              </div>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          ) : (
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-2">
                <div className="surface-elevated rounded-2xl overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <img src={image} alt="Uploaded crop" className="w-full h-full object-cover" />
                    {analyzing && (
                      <div className="absolute inset-0 bg-foreground/60 flex flex-col items-center justify-center gap-3">
                        <div className="relative">
                          <Loader2 className="w-10 h-10 text-primary-foreground animate-spin" />
                          <div className="absolute inset-0 rounded-full border-2 border-primary-foreground/30 animate-pulse-ring" />
                        </div>
                        <p className="text-primary-foreground text-sm font-medium">Analyzing with AI…</p>
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ImageIcon className="w-4 h-4" />
                      Uploaded image
                    </div>
                    <button
                      onClick={reset}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Upload new
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                {analyzing ? (
                  <div className="surface-elevated rounded-2xl p-12 flex flex-col items-center justify-center gap-3 h-full">
                    <div className="w-full max-w-xs space-y-3">
                      {["Sending image to AI model", "Analyzing plant health", "Generating diagnosis"].map((step, i) => (
                        <div key={step} className="flex items-center gap-3 text-sm" style={{ animationDelay: `${i * 800}ms` }}>
                          <div className={`w-2 h-2 rounded-full ${i === 0 ? "bg-primary" : i === 1 ? "bg-accent" : "bg-muted-foreground/30"}`} />
                          <span className={i < 2 ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : results ? (
                  <ResultsPanel results={results} />
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AnalysisSection;
