
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-50 border-b">
      <div className="container-custom flex items-center justify-between py-4">
        <div className="flex items-center">
          <a href="/" className="font-bold text-2xl">
            <span className="gradient-text">Campus</span>
            <span className="text-primary">Connect</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors">Features</a>
          <a href="#who-its-for" className="text-foreground/80 hover:text-foreground transition-colors">Who It's For</a>
          <a href="#how-it-works" className="text-foreground/80 hover:text-foreground transition-colors">How It Works</a>
          <a href="#ai-advantage" className="text-foreground/80 hover:text-foreground transition-colors">AI Advantage</a>
          <Button variant="outline" className="mr-2" onClick={() => navigate('/auth')}>Log In</Button>
          <Button onClick={() => navigate('/demo-request')}>Get Started</Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-foreground p-2" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t">
          <div className="container-custom py-4 flex flex-col space-y-4">
            <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors px-4 py-2" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#who-its-for" className="text-foreground/80 hover:text-foreground transition-colors px-4 py-2" onClick={() => setIsMenuOpen(false)}>Who It's For</a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-foreground transition-colors px-4 py-2" onClick={() => setIsMenuOpen(false)}>How It Works</a>
            <a href="#ai-advantage" className="text-foreground/80 hover:text-foreground transition-colors px-4 py-2" onClick={() => setIsMenuOpen(false)}>AI Advantage</a>
            <div className="flex flex-col space-y-2 px-4">
              <Button variant="outline" className="w-full" onClick={() => navigate('/auth')}>Log In</Button>
              <Button className="w-full" onClick={() => navigate('/demo-request')}>Get Started</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
