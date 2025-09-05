import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Scale, ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);

  const faqs = [
    {
      question: "How long does incorporation take?",
      answer: "Most Delaware incorporations are completed within 24-48 hours. We handle all state filings and provide you with your EIN, registered agent service, and corporate documents."
    },
    {
      question: "Do I need a lawyer to use LegalLaunch?",
      answer: "No! LegalLaunch is designed for founders to complete their legal setup independently. However, we do offer lawyer review as an add-on service for extra peace of mind."
    },
    {
      question: "What's included in the incorporation package?",
      answer: "Delaware C-Corp filing, articles of incorporation, corporate bylaws, stock certificates, EIN registration, registered agent service (1 year), and digital copies of all documents."
    },
    {
      question: "Can I add co-founders later?",
      answer: "Yes! You can easily add co-founders, issue shares, and manage your cap table through our platform. We'll generate the necessary documents and board resolutions."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-grade security with AES-256 encryption, TLS 1.3, and are SOC 2 compliant. Your sensitive information is protected at all times."
    },
    {
      question: "What if I need to raise funding later?",
      answer: "Our Lifetime plan includes fundraising document packs with SAFE agreements, convertible notes, and investor-ready materials. You'll be prepared for future rounds."
    },
    {
      question: "Do you provide ongoing compliance support?",
      answer: "Yes! We send automated reminders for annual reports, tax deadlines, and other compliance requirements. Never miss an important filing again."
    },
    {
      question: "Can I cancel or get a refund?",
      answer: "Since we file your incorporation with the state immediately, refunds are not available. However, our support team is here to help with any questions or concerns."
    }
  ];

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index);
  };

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
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers. Find everything you need to know about LegalLaunch.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-legallaunch-navy">
                    {faq.question}
                  </h3>
                  {openItem === index ? (
                    <ChevronUp className="h-5 w-5 text-legallaunch-green" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                {openItem === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Support */}
          <div className="mt-16 text-center bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-legallaunch-navy mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our support team is here to help you every step of the way.
            </p>
            <a 
              href="mailto:support@legallaunch.com"
              className="inline-block"
            >
              <Button className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                Contact Support
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
