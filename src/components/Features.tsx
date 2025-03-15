
import { FileSearch, MessageSquare, TrendingUp, Calendar } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Powerful Features</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Our platform offers comprehensive tools designed specifically for campus recruitment, 
            saving time and improving outcomes for both recruiters and students.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
              <FileSearch className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Smart Job Matching</h3>
            <p className="text-foreground/80">
              Our AI algorithm matches students with job openings based on skills, 
              interests, and academic performance, increasing placement success rates.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mb-5">
              <MessageSquare className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Interview Assessments</h3>
            <p className="text-foreground/80">
              Evaluate candidate responses and behaviors using advanced AI, providing 
              objective feedback and standardized scoring for better hiring decisions.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-5">
              <Calendar className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Automated Scheduling</h3>
            <p className="text-foreground/80">
              Simplify the interview process with automated scheduling that works with 
              both recruiter and student availability, reducing administrative overhead.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Analytics Dashboard</h3>
            <p className="text-foreground/80">
              Access comprehensive recruitment analytics and insights to optimize your 
              hiring strategy and track performance metrics in real-time.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Skill Verification</h3>
            <p className="text-foreground/80">
              Verify student skills through assessment tests and academic records, 
              ensuring candidates truly possess the qualifications they claim.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-background rounded-xl p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Feedback System</h3>
            <p className="text-foreground/80">
              Provide constructive feedback to candidates automatically, helping them 
              improve while maintaining a positive employer brand image.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
