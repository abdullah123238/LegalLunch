import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Scale, ArrowRight, CheckCircle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Scale className="h-8 w-8 text-legallaunch-navy" />
              <span className="ml-2 text-xl font-bold text-legallaunch-navy">LegalLaunch</span>
            </Link>
            <Link to="/">
              <Button variant="outline" className="border-legallaunch-navy text-legallaunch-navy">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-legallaunch-navy mb-6">
            How LegalLaunch Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From idea to incorporation in 3 simple steps. No legal knowledge required.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-legallaunch-green rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-4">Tell Us About Your Startup</h3>
              <p className="text-gray-600">
                Answer a few simple questions about your business name, structure, 
                and founders. Our wizard guides you through everything.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-legallaunch-green rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-4">We Generate Your Documents</h3>
              <p className="text-gray-600">
                Our AI-powered platform creates all required legal documents, 
                from articles of incorporation to operating agreements.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-legallaunch-green rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-4">Sign & File Automatically</h3>
              <p className="text-gray-600">
                Review, sign, and we handle all state filings. Get your EIN, 
                registered agent, and corporate documents in 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-legallaunch-navy text-center mb-12">
            What You Get
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-4">Corporate Documents</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Articles of Incorporation</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Corporate Bylaws</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Stock Certificates</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Board Resolutions</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-4">Government Filings</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Delaware State Filing</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Federal EIN Registration</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Registered Agent Service</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Annual Report Reminders</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-legallaunch-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of successful startups who launched with LegalLaunch
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white px-8 py-3">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
