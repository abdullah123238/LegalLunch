import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Scale, ArrowRight, ArrowLeft, HelpCircle } from "lucide-react";

const StartupProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    businessType: "",
    industry: "",
    description: "",
    incorporationState: "Delaware",
    founders: [
      { name: "", email: "", title: "Founder" }
    ]
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleFounderChange = (index, field, value) => {
    const newFounders = [...formData.founders];
    newFounders[index][field] = value;
    setFormData(prev => ({
      ...prev,
      founders: newFounders
    }));
  };

  const addFounder = () => {
    setFormData(prev => ({
      ...prev,
      founders: [...prev.founders, { name: "", email: "", title: "Co-Founder" }]
    }));
  };

  const removeFounder = (index) => {
    if (formData.founders.length > 1) {
      const newFounders = formData.founders.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        founders: newFounders
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }
    
    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }

    formData.founders.forEach((founder, index) => {
      if (!founder.name.trim()) {
        newErrors[`founder_${index}_name`] = "Founder name is required";
      }
      if (!founder.email.trim()) {
        newErrors[`founder_${index}_email`] = "Founder email is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      navigate("/onboarding/ownership");
    }
  };

  const handleBack = () => {
    navigate("/onboarding/welcome");
  };

  const industries = [
    "Technology",
    "Healthcare",
    "Fintech", 
    "E-commerce",
    "SaaS",
    "Mobile Apps",
    "Artificial Intelligence",
    "Biotech",
    "EdTech",
    "Real Estate",
    "Other"
  ];

  const businessTypes = [
    "C-Corporation",
    "Delaware C-Corp (Recommended)",
    "LLC", 
    "Partnership",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Scale className="h-8 w-8 text-legallaunch-navy" />
              <span className="ml-2 text-xl font-bold text-legallaunch-navy">LegalLaunch</span>
            </Link>
            
            {/* Progress Steps */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-legallaunch-green text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </div>
                <span className="text-sm font-medium text-legallaunch-green">Startup Info</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </div>
                <span className="text-sm text-gray-600">Ownership</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </div>
                <span className="text-sm text-gray-600">Funding</span>
              </div>
            </div>

            <Link to="/login" className="text-gray-600 hover:text-legallaunch-navy text-sm">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-legallaunch-navy mb-2">
              Tell Us About Your Startup
            </h1>
            <p className="text-gray-600">
              We'll use this information to customize your legal documents and setup process.
            </p>
          </div>

          <form className="space-y-6">
            {/* Company Name */}
            <div>
              <Label htmlFor="companyName" className="text-sm font-medium text-gray-700">
                Company Name *
              </Label>
              <Input
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="e.g., Acme Startup Inc."
                className={`mt-1 ${errors.companyName ? 'border-red-500' : ''}`}
              />
              {errors.companyName && (
                <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Don't worry if you haven't decided yet - you can change this later
              </p>
            </div>

            {/* Industry */}
            <div>
              <Label htmlFor="industry" className="text-sm font-medium text-gray-700">
                Industry *
              </Label>
              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-legallaunch-green focus:border-transparent ${errors.industry ? 'border-red-500' : ''}`}
              >
                <option value="">Select your industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
              {errors.industry && (
                <p className="text-red-500 text-xs mt-1">{errors.industry}</p>
              )}
            </div>

            {/* Business Type */}
            <div>
              <Label htmlFor="businessType" className="text-sm font-medium text-gray-700 flex items-center">
                Business Structure
                <HelpCircle className="ml-1 h-4 w-4 text-gray-400" />
              </Label>
              <select
                id="businessType"
                name="businessType"
                value={formData.businessType}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-legallaunch-green focus:border-transparent"
              >
                <option value="">Select business structure</option>
                {businessTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                We recommend Delaware C-Corp for startups planning to raise funding
              </p>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-sm font-medium text-gray-700">
                Brief Description (Optional)
              </Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                placeholder="What does your startup do? This helps us provide relevant templates and guidance."
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-legallaunch-green focus:border-transparent"
              />
            </div>

            {/* Founders */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label className="text-sm font-medium text-gray-700">
                  Founders *
                </Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addFounder}
                  className="text-legallaunch-green border-legallaunch-green hover:bg-legallaunch-green hover:text-white"
                >
                  Add Founder
                </Button>
              </div>
              
              {formData.founders.map((founder, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Founder {index + 1}</h4>
                    {formData.founders.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFounder(index)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`founder_${index}_name`} className="text-xs text-gray-600">
                        Full Name *
                      </Label>
                      <Input
                        id={`founder_${index}_name`}
                        value={founder.name}
                        onChange={(e) => handleFounderChange(index, 'name', e.target.value)}
                        placeholder="John Doe"
                        className={`mt-1 ${errors[`founder_${index}_name`] ? 'border-red-500' : ''}`}
                      />
                      {errors[`founder_${index}_name`] && (
                        <p className="text-red-500 text-xs mt-1">{errors[`founder_${index}_name`]}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor={`founder_${index}_email`} className="text-xs text-gray-600">
                        Email *
                      </Label>
                      <Input
                        id={`founder_${index}_email`}
                        type="email"
                        value={founder.email}
                        onChange={(e) => handleFounderChange(index, 'email', e.target.value)}
                        placeholder="john@example.com"
                        className={`mt-1 ${errors[`founder_${index}_email`] ? 'border-red-500' : ''}`}
                      />
                      {errors[`founder_${index}_email`] && (
                        <p className="text-red-500 text-xs mt-1">{errors[`founder_${index}_email`]}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </form>

          {/* Navigation */}
          <div className="flex justify-between pt-8 border-t">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white flex items-center"
            >
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupProfile;
