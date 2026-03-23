import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight text-foreground">
          <Leaf className="w-6 h-6 text-primary" strokeWidth={2.5} />
          CropSight
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link to="/features" className="hover:text-foreground transition-colors">Features</Link>
          <Link to="/analyze" className="hover:text-foreground transition-colors">Analyze</Link>
          <Link to="/how-it-works" className="hover:text-foreground transition-colors">How It Works</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 active:scale-95 transition-transform">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-3 text-sm font-medium text-muted-foreground">
          <Link to="/features" onClick={() => setOpen(false)} className="hover:text-foreground">Features</Link>
          <Link to="/analyze" onClick={() => setOpen(false)} className="hover:text-foreground">Analyze</Link>
          <Link to="/how-it-works" onClick={() => setOpen(false)} className="hover:text-foreground">How It Works</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
