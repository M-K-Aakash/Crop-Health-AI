import { Camera, Cpu, FileText } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

const steps = [
  { icon: Camera, num: "01", title: "Capture", desc: "Photograph a leaf, canopy section, or upload a drone multi-spectral image in any common format." },
  { icon: Cpu, num: "02", title: "Analyze", desc: "Our CNN model decomposes spectral signatures and cross-references a database of 120+ known pathogens." },
  { icon: FileText, num: "03", title: "Act", desc: "Receive a severity-graded report with treatment protocols, product recommendations, and monitoring schedules." },
];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="how-it-works" className="py-24 lg:py-32" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-xl mx-auto mb-16 ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          <p className="text-sm font-medium text-accent tracking-widest uppercase mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Three steps to diagnosis</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`text-center ${isVisible ? "animate-reveal-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 100 + 200}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs font-bold text-accent data-mono tracking-widest">{s.num}</span>
              <h3 className="text-lg font-bold mt-1 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
