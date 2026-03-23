import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 bg-muted/30">
    <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Leaf className="w-4 h-4 text-primary" />
        CropSight
      </div>
      <p className="text-xs text-muted-foreground">
        AI-powered crop disease detection. For research and educational purposes.
      </p>
    </div>
  </footer>
);

export default Footer;
