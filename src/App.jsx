import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import Index from "./pages/Index";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Onboarding Pages
import Welcome from "./pages/onboarding/Welcome";
import StartupProfile from "./pages/onboarding/StartupProfile";

// Protected Pages
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Settings from "./pages/Settings";
import Collaboration from "./pages/Collaboration";

// Placeholder component for unimplemented pages
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Index />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Onboarding Wizard */}
          <Route path="/onboarding/welcome" element={<Welcome />} />
          <Route path="/onboarding/profile" element={<StartupProfile />} />
          <Route path="/onboarding/ownership" element={<PlaceholderPage title="Ownership & Shares" />} />
          <Route path="/onboarding/funding" element={<PlaceholderPage title="Funding Details" />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/compliance" element={<PlaceholderPage title="Compliance Overview" />} />
          <Route path="/fundraising" element={<PlaceholderPage title="Fundraising Overview" />} />

          {/* Documents */}
          <Route path="/documents" element={<Documents />} />
          <Route path="/documents/library" element={<PlaceholderPage title="Document Library" />} />
          <Route path="/documents/packs" element={<PlaceholderPage title="Select Document Pack" />} />

          {/* Collaboration */}
          <Route path="/collaborate" element={<Collaboration />} />
          <Route path="/signing" element={<PlaceholderPage title="Document Signing" />} />

          {/* Account & Settings */}
          <Route path="/settings" element={<Settings />} />
          <Route path="/billing" element={<PlaceholderPage title="Billing & Payments" />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);


export default App;
