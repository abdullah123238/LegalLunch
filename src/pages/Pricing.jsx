import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { CheckCircle, Scale } from "lucide-react";

const Pricing = () => {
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

      {/* Pricing Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-legallaunch-navy mb-6">
              Choose Your Plan
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparent pricing with no hidden fees. Get started with the plan that fits your startup's needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Pay-per-Use Plan */}
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-legallaunch-navy mb-2">Pay-per-Use</h3>
              <div className="text-5xl font-bold text-legallaunch-navy mb-4">
                $35
                <span className="text-lg font-normal text-gray-600"> one-time</span>
              </div>
              <p className="text-gray-600 mb-6">Perfect for single Delaware incorporation</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span>Delaware C-Corp incorporation filing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span>EIN registration & registered agent (1 year)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span>Corporate bylaws & articles of incorporation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span>Initial stock certificates & cap table setup</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span>Email support</span>
                </li>
              </ul>
              <Link to="/signup" className="block">
                <Button className="w-full bg-legallaunch-navy hover:bg-legallaunch-navy-light text-white">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Lifetime Plan */}
            <div className="bg-legallaunch-navy rounded-lg shadow-lg p-8 border-2 border-legallaunch-green relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-legallaunch-green text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Lifetime Access</h3>
              <div className="text-5xl font-bold text-white mb-4">
                $850
                <span className="text-lg font-normal text-gray-300"> unlimited</span>
              </div>
              <p className="text-gray-300 mb-6">Everything you need for your startup journey</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Everything in Pay-per-Use</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Unlimited document generation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Fundraising document packs (SAFE, convertible notes)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Employment agreements & offer letters</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Team collaboration & e-signing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Compliance reminders & deadlines</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3 mt-0.5" />
                  <span className="text-white">Priority support & lawyer review</span>
                </li>
              </ul>
              <Link to="/signup" className="block">
                <Button className="w-full bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                  Get Lifetime Access
                </Button>
              </Link>
            </div>
          </div>

          {/* Add-ons */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-legallaunch-navy text-center mb-8">Add-On Services</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-legallaunch-navy mb-2">Foreign Qualification</h4>
                <div className="text-2xl font-bold text-legallaunch-navy mb-2">$45</div>
                <p className="text-gray-600 text-sm">Qualify your Delaware corp in another state</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-legallaunch-navy mb-2">Custom Equity Plans</h4>
                <div className="text-2xl font-bold text-legallaunch-navy mb-2">$55</div>
                <p className="text-gray-600 text-sm">Employee stock option plans & vesting schedules</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-legallaunch-navy mb-2">Concierge Review</h4>
                <div className="text-2xl font-bold text-legallaunch-navy mb-2">$70</div>
                <p className="text-gray-600 text-sm">Have a lawyer review your documents</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
