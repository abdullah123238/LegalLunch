import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { 
  Scale, 
  Shield, 
  Users, 
  FileText, 
  CheckCircle, 
  ArrowRight,
  Play,
  Star,
  Building,
  Clock,
  Lock
} from "lucide-react";

export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Scale className="h-8 w-8 text-legallaunch-navy" />
              <span className="ml-2 text-xl font-bold text-legallaunch-navy">LegalLaunch</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/pricing" className="text-gray-600 hover:text-legallaunch-navy transition-colors">
                Pricing
              </Link>
              <Link to="/about" className="text-gray-600 hover:text-legallaunch-navy transition-colors">
                How It Works
              </Link>
              <Link to="/faq" className="text-gray-600 hover:text-legallaunch-navy transition-colors">
                FAQ
              </Link>
              <Link to="/login" className="text-gray-600 hover:text-legallaunch-navy transition-colors">
                Login
              </Link>
              <Link to="/signup">
                <Button className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-legallaunch-navy"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link to="/pricing" className="block px-3 py-2 text-gray-600 hover:text-legallaunch-navy">
                  Pricing
                </Link>
                <Link to="/about" className="block px-3 py-2 text-gray-600 hover:text-legallaunch-navy">
                  How It Works
                </Link>
                <Link to="/faq" className="block px-3 py-2 text-gray-600 hover:text-legallaunch-navy">
                  FAQ
                </Link>
                <Link to="/login" className="block px-3 py-2 text-gray-600 hover:text-legallaunch-navy">
                  Login
                </Link>
                <Link to="/signup" className="block px-3 py-2">
                  <Button className="w-full bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-legallaunch-navy mb-6">
              Launch Your Startup
              <span className="block text-legallaunch-green">Legally & Confidently</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Complete essential legal paperwork for incorporation, fundraising, and hiring 
              without needing a lawyer for each step. Generate investor-ready documents in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/signup">
                <Button size="lg" className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white px-8 py-3">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-legallaunch-navy text-legallaunch-navy hover:bg-legallaunch-navy hover:text-white px-8 py-3">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 text-legallaunch-green mr-1" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 text-legallaunch-navy mr-1" />
                <span>10,000+ Startups</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-legallaunch-navy mb-4">
              Everything You Need to Launch
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From incorporation to fundraising, we've got your legal needs covered
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Instant Incorporation</h3>
              <p className="text-gray-600">
                Delaware C-Corp setup with all required filings, EIN, and corporate documents ready in 24 hours.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Investor-Ready Docs</h3>
              <p className="text-gray-600">
                Auto-generate pitch decks, term sheets, and legal documents that investors expect to see.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Team Collaboration</h3>
              <p className="text-gray-600">
                Invite co-founders, lawyers, and investors to review and sign documents securely.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Secure E-Signing</h3>
              <p className="text-gray-600">
                ESIGN-compliant digital signatures with escrow protection for all parties.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Compliance Tracking</h3>
              <p className="text-gray-600">
                Never miss a deadline with automated reminders for filings and renewals.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-legallaunch-green" />
              </div>
              <h3 className="text-xl font-semibold text-legallaunch-navy mb-2">Bank-Grade Security</h3>
              <p className="text-gray-600">
                AES-256 encryption, TLS 1.3, and SOC 2 compliance protect your sensitive data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-legallaunch-navy mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your startup's needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pay-per-Use Plan */}
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-legallaunch-navy mb-2">Pay-per-Use</h3>
              <div className="text-4xl font-bold text-legallaunch-navy mb-4">
                $35
                <span className="text-lg font-normal text-gray-600"> one-time</span>
              </div>
              <p className="text-gray-600 mb-6">Perfect for single incorporation</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Delaware C-Corp incorporation</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>EIN & registered agent</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span>Basic corporate documents</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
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
              <div className="text-4xl font-bold text-white mb-4">
                $850
                <span className="text-lg font-normal text-gray-300"> unlimited</span>
              </div>
              <p className="text-gray-300 mb-6">Everything you need forever</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span className="text-white">Everything in Pay-per-Use</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span className="text-white">Unlimited document generation</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span className="text-white">Fundraising document packs</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span className="text-white">Team collaboration tools</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-legallaunch-green mr-3" />
                  <span className="text-white">Priority support</span>
                </li>
              </ul>
              <Link to="/signup" className="block">
                <Button className="w-full bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                  Get Lifetime Access
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-legallaunch-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Launch Your Startup?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of founders who've successfully launched with LegalLaunch
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white px-8 py-3">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-legallaunch-navy" />
                <span className="ml-2 text-lg font-bold text-legallaunch-navy">LegalLaunch</span>
              </div>
              <p className="text-gray-600 text-sm">
                Smart legal platform for startup founders to complete essential legal paperwork without lawyers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-legallaunch-navy mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/pricing" className="hover:text-legallaunch-navy">Pricing</Link></li>
                <li><Link to="/about" className="hover:text-legallaunch-navy">How It Works</Link></li>
                <li><Link to="/faq" className="hover:text-legallaunch-navy">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-legallaunch-navy mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-legallaunch-navy">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-legallaunch-navy">Terms of Service</a></li>
                <li><a href="#" className="hover:text-legallaunch-navy">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-legallaunch-navy mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-legallaunch-navy">Help Center</a></li>
                <li><a href="#" className="hover:text-legallaunch-navy">Contact Us</a></li>
                <li><a href="#" className="hover:text-legallaunch-navy">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 LegalLaunch. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
