
import { Briefcase, User } from "lucide-react";

const Audience = () => {
  return (
    <section id="who-its-for" className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Who It's For</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Our platform bridges the gap between campus talent and industry recruiters, 
            creating a seamless experience for both sides of the hiring equation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* For Recruiters */}
          <div className="bg-background rounded-xl p-6 md:p-8 shadow-lg border card-hover">
            <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">For HR Professionals & Recruiters</h3>
            <p className="text-foreground/80 mb-6">
              Streamline your campus recruitment process and find the perfect candidates 
              with less time and effort through our AI-powered platform.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Post and manage job openings with targeted campus outreach</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Access comprehensive student profiles with verified skills and achievements</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Leverage AI to evaluate candidates and automate initial screening</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Reduce hiring costs while improving candidate quality and fit</span>
              </li>
            </ul>
          </div>

          {/* For Students */}
          <div className="bg-background rounded-xl p-6 md:p-8 shadow-lg border card-hover">
            <div className="h-14 w-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
              <User className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-4">For College Students</h3>
            <p className="text-foreground/80 mb-6">
              Launch your career by connecting with the right opportunities and employers 
              that align with your skills, interests, and career aspirations.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-primary mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Discover relevant job openings tailored to your profile and skills</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-primary mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Track application status and interview progress in real-time</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-primary mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Receive AI-powered feedback to improve your profile and interview skills</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-primary mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Build a professional network and showcase your talents to top employers</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;
