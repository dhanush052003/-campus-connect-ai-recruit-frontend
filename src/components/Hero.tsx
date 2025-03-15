
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleBookDemo = () => {
    navigate("/demo-request");
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-hero-pattern">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-8 lg:pr-16 text-center md:text-left animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span>Smarter Campus Hiring for the</span>
              <span className="block gradient-text mt-2">Next Generation</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto md:mx-0 animate-fade-in-delay-1">
              Connect top talent with leading companies through our AI-driven recruitment platform designed specifically for campus placements.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-delay-2">
              <Button 
                size="lg" 
                className="text-base px-8 py-6"
                onClick={handleBookDemo}
              >
                Book a Demo
              </Button>
            </div>
          </div>

          <div className="hidden md:block md:w-1/2 mt-12 md:mt-0 animate-fade-in-delay-3">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-30"></div>
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Students in interview setting" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-accent rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-float"></div>
              <div className="absolute -left-4 -top-4 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-float"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full flex justify-center">
        <a 
          href="#who-its-for" 
          className="text-foreground/70 hover:text-foreground transition-colors flex items-center justify-center"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-8 w-8 animate-bounce" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
