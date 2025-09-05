import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";

const PlaceholderPage = ({ title = "Coming Soon" }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="w-16 h-16 bg-legallaunch-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Construction className="h-8 w-8 text-legallaunch-green" />
        </div>
        <h1 className="text-2xl font-bold text-legallaunch-navy mb-4">{title}</h1>
        <p className="text-gray-600 mb-8">
          This page is under development. Continue prompting to have us build out the specific functionality for this section.
        </p>
        <Link to="/">
          <Button className="bg-legallaunch-navy hover:bg-legallaunch-navy-light text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PlaceholderPage;
