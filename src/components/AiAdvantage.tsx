
import { Check } from "lucide-react";

const AiAdvantage = () => {
  return (
    <section id="ai-advantage" className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">AI-Powered</span> Recruitment
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Our advanced artificial intelligence technology transforms the campus recruitment process, making it smarter, faster, and more effective than traditional methods.
            </p>

            <div className="space-y-5">
              <div className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-1">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Candidate Matching</h3>
                  <p className="text-foreground/70">
                    Our AI analyzes thousands of data points to match candidates with job openings, considering not just skills but cultural fit and career aspirations.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-1">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Interview Analysis</h3>
                  <p className="text-foreground/70">
                    AI evaluates interview responses for content, delivery, and problem-solving approaches, providing objective assessments beyond human perception.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-1">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Skill Verification</h3>
                  <p className="text-foreground/70">
                    Automated assessments verify candidate skills with adaptive testing, ensuring candidates truly possess the abilities listed on their profiles.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-1">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Performance Prediction</h3>
                  <p className="text-foreground/70">
                    Our AI models predict candidate success potential based on historical data and performance patterns from similar roles and environments.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-1">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Bias Reduction</h3>
                  <p className="text-foreground/70">
                    Our AI is designed to reduce unconscious bias in the hiring process, focusing on skills and potential rather than demographic factors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-30"></div>
            <div className="relative bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 p-6">
              <div className="relative h-[400px] bg-gray-50 rounded-lg overflow-hidden mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                    alt="AI technology in recruitment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-muted rounded-md p-4 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">85%</div>
                  <div className="text-sm text-foreground/70">Faster Screening</div>
                </div>
                <div className="bg-muted rounded-md p-4 text-center">
                  <div className="text-3xl font-bold text-accent mb-1">73%</div>
                  <div className="text-sm text-foreground/70">Better Match Quality</div>
                </div>
                <div className="bg-muted rounded-md p-4 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">91%</div>
                  <div className="text-sm text-foreground/70">Candidate Satisfaction</div>
                </div>
                <div className="bg-muted rounded-md p-4 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">62%</div>
                  <div className="text-sm text-foreground/70">Cost Reduction</div>
                </div>
              </div>

              <div className="text-sm text-foreground/60 text-center">
                *Based on average customer results after 6 months of platform usage
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiAdvantage;
