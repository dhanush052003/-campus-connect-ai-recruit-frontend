
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const CallToAction = () => {
  const navigate = useNavigate();

  const handleScheduleDemo = () => {
    navigate('/demo-request');
  };

  return (
    <section className="section-padding bg-gradient-to-b from-muted/50 to-background">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-primary to-accent rounded-xl overflow-hidden shadow-xl">
          <div className="p-8 md:p-12 text-white">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Transform Your Campus Recruitment?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Join hundreds of universities and companies already using Campus Connect to streamline their recruitment process and find the perfect match.
              </p>
              
              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-white/90 text-base px-8 py-6"
                  onClick={handleScheduleDemo}
                >
                  Schedule a Demo
                </Button>
              </div>
              
              <p className="mt-6 text-sm opacity-80">
                No credit card required. 14-day free trial with full access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
