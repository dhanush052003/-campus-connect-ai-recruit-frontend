
const Process = () => {
  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">How It Works</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Our streamlined process makes campus recruitment efficient and effective for both sides.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* For Recruiters */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <div className="h-10 w-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              For Recruiters
            </h3>

            <ol className="relative border-l border-primary/30">
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full -left-4">
                  1
                </span>
                <h4 className="font-semibold text-xl mb-2">Create Your Company Profile</h4>
                <p className="text-foreground/70">
                  Set up your company profile, upload your logo, and share your company culture and values to attract the right talent.
                </p>
              </li>
              
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full -left-4">
                  2
                </span>
                <h4 className="font-semibold text-xl mb-2">Post Job Opportunities</h4>
                <p className="text-foreground/70">
                  Create detailed job descriptions with required skills, responsibilities, and qualifications. Set criteria for automated matching.
                </p>
              </li>
              
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full -left-4">
                  3
                </span>
                <h4 className="font-semibold text-xl mb-2">Review AI-Matched Candidates</h4>
                <p className="text-foreground/70">
                  Our AI algorithm will present you with ranked candidates that best match your requirements, saving you time on initial screening.
                </p>
              </li>
              
              <li className="ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full -left-4">
                  4
                </span>
                <h4 className="font-semibold text-xl mb-2">Conduct AI-Assisted Interviews</h4>
                <p className="text-foreground/70">
                  Use our platform to schedule and conduct interviews with built-in AI assessment tools that help evaluate candidate responses.
                </p>
              </li>
            </ol>
          </div>

          {/* For Students */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <div className="h-10 w-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              For Students
            </h3>

            <ol className="relative border-l border-accent/30">
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full -left-4">
                  1
                </span>
                <h4 className="font-semibold text-xl mb-2">Create Your Student Profile</h4>
                <p className="text-foreground/70">
                  Build your comprehensive profile with academic achievements, skills, projects, and career interests to get matched with the right opportunities.
                </p>
              </li>
              
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full -left-4">
                  2
                </span>
                <h4 className="font-semibold text-xl mb-2">Discover Matching Jobs</h4>
                <p className="text-foreground/70">
                  Browse AI-recommended job openings that match your skills, interests, and academic background for better fit and success.
                </p>
              </li>
              
              <li className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full -left-4">
                  3
                </span>
                <h4 className="font-semibold text-xl mb-2">Apply With One Click</h4>
                <p className="text-foreground/70">
                  Apply to positions with a single click, as your complete profile automatically provides employers with the information they need.
                </p>
              </li>
              
              <li className="ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full -left-4">
                  4
                </span>
                <h4 className="font-semibold text-xl mb-2">Receive AI Feedback & Prep</h4>
                <p className="text-foreground/70">
                  Get AI-generated feedback on your application and interview responses, along with personalized preparation tips for upcoming interviews.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
