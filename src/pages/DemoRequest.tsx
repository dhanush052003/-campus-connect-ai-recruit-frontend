
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";

const DemoRequest = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email) {
      toast.error("Please fill in required fields");
      return;
    }

    // Here you would typically send the form data to a backend service
    toast.success("Demo request submitted successfully!");
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      company: '',
      message: ''
    });
  };

  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Request a Campus Connect Demo
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block mb-2">Name*</label>
            <Input 
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your full name"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block mb-2">Email*</label>
            <Input 
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              required
            />
          </div>
          
          <div>
            <label htmlFor="company" className="block mb-2">Company/University</label>
            <Input 
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Optional: Your organization name"
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block mb-2">Additional Details</label>
            <Textarea 
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Tell us about your recruitment needs (optional)"
              rows={4}
            />
          </div>
          
          <Button type="submit" size="lg" className="w-full">
            Submit Demo Request
          </Button>
        </form>
      </div>
    </div>
  );
};

export default DemoRequest;
