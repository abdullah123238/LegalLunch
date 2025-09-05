import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Scale, ArrowRight, CheckCircle, Building, Users, FileText, Shield } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/onboarding/profile");
  };

  const features = [
    {
      icon: Building,
      title: "Delaware C-Corp Setup",
      description: "Complete incorporation with all required filings"
    },
    {
      icon: FileText,
      title: "Legal Documents",
      description: "Generate articles, bylaws, and corporate documents"
    },
    {
      icon: Users,
      title: "Founder Equity",
      description: "Set up cap table and issue founder shares"
    },
    {
      icon: Shield,
      title: "Compliance Ready",
      description: "Stay compliant with automated reminders"
    }
  ];

  const steps = [
    "Tell us about your startup",
    "Set up ownership structure", 
    "Configure funding details",
    "Review and complete setup"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Scale className="h-8 w-8 text-legallaunch-navy" />
              <span className="ml-2 text-xl font-bold text-legallaunch-navy">LegalLaunch</span>
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-legallaunch-navy">
              Already have an account?
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Welcome Content */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-legallaunch-navy mb-6">
            Welcome to LegalLaunch! 🚀
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's get your startup legally set up in just a few simple steps. 
            We'll guide you through everything from incorporation to equity distribution.
          </p>
          <div className="bg-legallaunch-green/10 border border-legallaunch-green/20 rounded-lg p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="h-5 w-5 text-legallaunch-green mr-2" />
              <span className="text-sm font-medium text-legallaunch-green">Free 7-day trial</span>
            </div>
            <p className="text-sm text-gray-600">No credit card required to get started</p>
          </div>
        </div>

        {/* What You'll Get */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-legallaunch-navy text-center mb-8">
            What You'll Get
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-legallaunch-green/10 rounded-lg flex items-center justify-center">
                      <Icon className="h-5 w-5 text-legallaunch-green" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-legallaunch-navy">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Steps Preview */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-legallaunch-navy text-center mb-8">
            Simple 4-Step Process
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-10 h-10 bg-legallaunch-navy text-white rounded-full flex items-center justify-center mx-auto mb-3 font-semibold">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-600">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Time Estimate */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-center">
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Takes 10-15 minutes</span>
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Documents ready in 24 hours</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={handleGetStarted}
            size="lg" 
            className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white px-12 py-4 text-lg"
          >
            Let's Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-xs text-gray-500 mt-4">
            By continuing, you agree to our{" "}
            <a href="#" className="text-legallaunch-green hover:underline">Terms of Service</a>
            {" "}and{" "}
            <a href="#" className="text-legallaunch-green hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
