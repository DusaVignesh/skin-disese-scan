import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PersonalDetails from "./pages/PersonalDetails";
import InstantTreatment from "./pages/InstantTreatment";
import DiagnosisResult from "./pages/DiagnosisResult";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MedicalHistory from "./pages/MedicalHistory";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/personal-details" element={<PersonalDetails />} />
          <Route path="/instant-treatment" element={<InstantTreatment />} />
          <Route path="/diagnosis-result" element={<DiagnosisResult />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/medical-history" element={<MedicalHistory />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
