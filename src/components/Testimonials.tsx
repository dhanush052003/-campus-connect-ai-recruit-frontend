
import { useState } from "react";

type Testimonial = {
  id: number;
  text: string;
  name: string;
  role: string;
  company: string;
  image: string;
  type: "recruiter" | "student";
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Campus Connect has revolutionized how we approach university recruiting. The AI matching has saved us countless hours in initial screening and helped us find candidates who truly align with our company culture.",
    name: "Sarah Johnson",
    role: "Head of Talent Acquisition",
    company: "TechGlobal Inc.",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    type: "recruiter"
  },
  {
    id: 2,
    text: "As a computer science student, finding the right internship was overwhelming. Campus Connect matched me with opportunities that actually fit my skills and interests, and the AI feedback helped me improve my interview performance.",
    name: "David Chen",
    role: "Computer Science Student",
    company: "Stanford University",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    type: "student"
  },
  {
    id: 3,
    text: "The analytics dashboard gives me insights I never had before about our campus recruiting effectiveness. We've been able to optimize our approach and improve our offer acceptance rate by 40%.",
    name: "Michael Torres",
    role: "Recruitment Manager",
    company: "InnovateCorp",
    image: "https://randomuser.me/api/portraits/men/42.jpg",
    type: "recruiter"
  },
  {
    id: 4,
    text: "The personalized AI feedback on my resume and interview responses was invaluable. I secured a position at my dream company thanks to the specific improvements I was able to make.",
    name: "Priya Sharma",
    role: "Business Administration Student",
    company: "University of Michigan",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    type: "student"
  },
  {
    id: 5,
    text: "We've reduced our time-to-hire for campus positions by over 60% while actually increasing the quality of candidates. The automated scheduling and AI interviews have been game changers for our team.",
    name: "Jennifer Lopez",
    role: "HR Director",
    company: "Finance Partners LLC",
    image: "https://randomuser.me/api/portraits/women/48.jpg",
    type: "recruiter"
  },
  {
    id: 6,
    text: "Being able to track my application status in real-time reduced my anxiety during the job search. The platform's AI suggestions helped me prepare specifically for each company I interviewed with.",
    name: "James Wilson",
    role: "Engineering Student",
    company: "Georgia Tech",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    type: "student"
  }
];

const Testimonials = () => {
  const [filter, setFilter] = useState<"all" | "recruiter" | "student">("all");
  
  const filteredTestimonials = filter === "all" 
    ? testimonials 
    : testimonials.filter(t => t.type === filter);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">What Our Users Say</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Hear from recruiters and students who have transformed their campus recruitment experience with our platform.
          </p>
          
          <div className="flex justify-center mt-8 space-x-2">
            <button 
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-md transition-colors ${
                filter === "all" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted hover:bg-muted/80 text-foreground/70"
              }`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter("recruiter")}
              className={`px-4 py-2 rounded-md transition-colors ${
                filter === "recruiter" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted hover:bg-muted/80 text-foreground/70"
              }`}
            >
              Recruiters
            </button>
            <button 
              onClick={() => setFilter("student")}
              className={`px-4 py-2 rounded-md transition-colors ${
                filter === "student" 
                  ? "bg-accent text-accent-foreground" 
                  : "bg-muted hover:bg-muted/80 text-foreground/70"
              }`}
            >
              Students
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className={`bg-background rounded-xl p-6 shadow-sm border transition-all hover:shadow-md ${
                testimonial.type === "recruiter" ? "hover:border-primary/50" : "hover:border-accent/50"
              }`}
            >
              <div className="flex items-start mb-4">
                <div className="mr-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/70">{testimonial.role}</p>
                  <p className="text-sm text-foreground/70">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-foreground/80 italic">{testimonial.text}</p>
              
              <div className="mt-4 flex">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  testimonial.type === "recruiter" 
                    ? "bg-primary/10 text-primary" 
                    : "bg-accent/10 text-accent"
                }`}>
                  {testimonial.type === "recruiter" ? "Recruiter" : "Student"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
