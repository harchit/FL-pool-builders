"use client";

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  ArrowRight, 
  ChevronRight, 
  ArrowLeft,
  Loader2,
  Phone,
  Ruler,
  FileText,
  ClipboardList,
  Calendar,
  MapPin,
  CheckCircle2,
  HardHat
} from "lucide-react";

// Declaring standard window.fbq type helper
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

interface Question {
  id: number;
  title: string | React.ReactNode;
  field: string;
  type: "options" | "text";
  options?: { label: string; value: string }[];
  placeholder?: string;
}

const SESSION_STORAGE_KEY = "pool_builders_program_state";

const initialFormData = {
  buildsGunite: "",
  capacity: "",
  radius: "",
  market: "",
  firstName: "",
  phone: "",
  zipCode: ""
};

const getSavedState = () => {
  try {
    const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed;
    }
  } catch (e) {
    console.error("Error reading saved state:", e);
  }
  return null;
};

const Estimate = () => {
  const { toast } = useToast();
  const location = useLocation();

  const savedState = getSavedState();

  const [step, setStep] = useState<number>(savedState?.step || 1);
  const [formData, setFormData] = useState(savedState?.formData || initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Save partial form progress to sessionStorage
  useEffect(() => {
    try {
      if (!isCompleted) {
        sessionStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ step, formData })
        );
      } else {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (e) {
      console.error("Error saving state:", e);
    }
  }, [step, formData, isCompleted]);

  // Set the page title
  useEffect(() => {
    document.title = "Florida Solo Pool Builders Program";
  }, []);

  // Track PageView
  useEffect(() => {
    if (window.fbq) {
      window.fbq('track', 'PageView');
    }
  }, []);

  const questions: Question[] = [
    {
      id: 1,
      title: "Do you build gunite pools?",
      field: "buildsGunite",
      type: "options",
      options: [
        { label: "Yes, new builds", value: "yes" },
        { label: "I do pool maintenance", value: "maintenance" }
      ]
    },
    {
      id: 2,
      title: "How many gunite new-builds can you handle per month?",
      field: "capacity",
      type: "text",
      placeholder: "max capacity"
    },
    {
      id: 3,
      title: "What market do you serve (city)?",
      field: "market",
      type: "text",
      placeholder: "Enter your primary service city"
    },
    {
      id: 4,
      title: "How large a radius do you serve? (miles)",
      field: "radius",
      type: "text",
      placeholder: "e.g. 50"
    }
  ];

  const handleOptionSelect = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setStep(prev => prev + 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    if (id === "zipCode") {
      const numericValue = value.replace(/[^\d]/g, "").slice(0, 5);
      setFormData(prev => ({ ...prev, [id]: numericValue }));
    } else {
      setFormData(prev => ({ ...prev, [id]: value }));
    }
  };

  const handleNext = () => {
    const currentQuestion = questions[step - 1];
    if (currentQuestion.type === "text" && !formData[currentQuestion.field as keyof typeof formData]) {
      toast({
        title: "Field required",
        description: "Please provide an answer to proceed.",
        variant: "destructive"
      });
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.phone || !formData.zipCode) {
      toast({
        title: "Incomplete details",
        description: "Please fill in all the required contact fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Only trigger FormSubmit if they build gunite pools
      if (formData.buildsGunite === "yes") {
        const response = await fetch("https://formsubmit.co/ajax/harchit23@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            "_subject": "New FL Pool Builder Lead",
            "First Name": formData.firstName,
            "Phone": formData.phone,
            "Zip Code": formData.zipCode,
            "Builds Gunite": formData.buildsGunite,
            "Monthly Capacity": formData.capacity,
            "Service Radius": formData.radius,
            "Service Market": formData.market,
            "_honey": "",
            "_captcha": "false"
          })
        });
        
        if (!response.ok) throw new Error("Failed to send lead details.");
      }

      setIsSubmitting(false);
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsProcessing(false);
      setIsCompleted(true);

      if (window.fbq) {
        window.fbq("track", "Lead", { content_name: "Pool Builder Application" });
      }

      toast({
        title: "Application Submitted!",
        description: "We will be in touch shortly.",
      });

    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
      setIsCompleted(true);
      toast({
        title: "Warning",
        description: "Submission encountered an issue. A representative will contact you.",
        variant: "destructive"
      });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const currentProgress = (step / 5) * 100;

  const howItWorksSteps = [
    {
      icon: ClipboardList,
      title: "Submit Details",
      description: "Provide details about your capacity as a pool builder. Market, qualifications etc"
    },
    {
      icon: Phone,
      title: "Initial Call",
      description: "Our rep Harry will immediately ring you to discuss a partnership."
    },
    {
      icon: Zap,
      title: "Partnership Run",
      description: "If selected, we will provide you with consistent weekly pool estimate appointments in your service area at no cost to you."
    },
    {
      icon: CheckCircle2,
      title: "Deal Closings",
      description: "You provide leads with a full proposal and quote, and we take a percentage of the contract value at close"
    }
  ];

  const currentQuestion = step <= 4 ? questions[step - 1] : null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative pt-8 pb-20 lg:pt-10 lg:pb-24 overflow-hidden flex flex-col items-center text-center justify-center bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/estimate-hero-bg.jpg" 
            alt="Pool Construction Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 w-full flex flex-col items-center gap-3.5">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-3 group">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center p-1 shadow-lg overflow-hidden border border-white/20">
                <img src="/estimate.png" alt="Estimate Hub Logo" className="h-full w-full object-contain scale-[1.65]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-extrabold text-white tracking-tight leading-none mb-0.5">
                  Estimate Hub
                </span>
                <span className="text-[11px] font-serif font-bold italic uppercase tracking-wider text-white leading-none">
                  Pool Partnerships
                </span>
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-4xl drop-shadow-md">
            <span>Florida Solo Pool Builders Program</span> <br/>
            APPLY BELOW
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-3xl w-full">
            <div className="flex min-h-[2.5rem] items-center justify-center gap-1.5 px-2 min-[400px]:px-4 py-1.5 bg-slate-950/60 backdrop-blur-md rounded-full border border-white/15 text-[10px] min-[400px]:text-xs font-semibold w-full text-center leading-tight">
              <ShieldCheck className="h-3.5 w-3.5 text-[#7AD1E4] shrink-0" />
              0 Up-front fees
            </div>
            <div className="flex min-h-[2.5rem] items-center justify-center gap-1.5 px-2 min-[400px]:px-4 py-1.5 bg-slate-950/60 backdrop-blur-md rounded-full border border-white/15 text-[10px] min-[400px]:text-xs font-semibold w-full text-center leading-tight">
              <Zap className="h-3.5 w-3.5 text-[#7AD1E4] shrink-0" />
              Commission on Close
            </div>
            <div className="flex min-h-[2.5rem] items-center justify-center gap-1.5 px-2 min-[400px]:px-4 py-1.5 bg-slate-950/60 backdrop-blur-md rounded-full border border-white/15 text-[10px] min-[400px]:text-xs font-semibold w-full text-center leading-tight">
              <Calendar className="h-3.5 w-3.5 text-[#7AD1E4] shrink-0" />
              Weekly Estimates
            </div>
            <div className="flex min-h-[2.5rem] items-center justify-center gap-1.5 px-2 min-[400px]:px-4 py-1.5 bg-slate-950/60 backdrop-blur-md rounded-full border border-white/15 text-[10px] min-[400px]:text-xs font-semibold w-full text-center leading-tight">
              <HardHat className="h-3.5 w-3.5 text-[#7AD1E4] shrink-0" />
              Pre-Vetted Leads
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="pb-8 px-6 relative -mt-16 z-20">
        <div className={`mx-auto bg-white rounded-3xl shadow-2xl border border-slate-100 p-5 md:p-6 flex flex-col transition-all duration-500 ${isCompleted ? 'max-w-2xl' : 'max-w-xl'}`}>
          
          {isProcessing ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 gap-8 animate-in fade-in duration-500">
              <div className="relative">
                <div className="h-24 w-24 border-4 border-slate-100 rounded-full" />
                <div className="h-24 w-24 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute inset-0" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-blue-500 animate-pulse" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <h3 className="text-2xl font-bold text-slate-900">Reviewing Qualifications...</h3>
                <p className="text-slate-500 font-medium">Matching your profile with our program requirements.</p>
              </div>
            </div>
          ) : !isCompleted ? (
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 tracking-wider uppercase mb-3">
                <button 
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`flex items-center gap-1 text-sm font-semibold transition-colors ${
                    step > 1 ? "text-blue-600 hover:text-blue-800" : "text-slate-200 cursor-not-allowed"
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <span>Step {step} of 5</span>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-blue-600 transition-all duration-500 rounded-full" 
                  style={{ width: `${currentProgress}%` }}
                />
              </div>

              {step <= 4 && currentQuestion ? (
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-5 leading-snug">
                    {currentQuestion.title}
                  </h2>

                  {currentQuestion.type === "options" ? (
                    <div className="flex flex-col gap-2">
                      {currentQuestion.options?.map((opt, index) => {
                        const isSelected = formData[currentQuestion.field as keyof typeof formData] === opt.value;
                        return (
                          <button
                            key={index}
                            onClick={() => handleOptionSelect(currentQuestion.field, opt.value)}
                            className={`w-full flex items-center justify-between text-left p-3.5 md:p-4 rounded-2xl border-2 transition-all group ${
                              isSelected 
                              ? "bg-blue-50/50 border-blue-600 shadow-md shadow-blue-50" 
                              : "bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50/40"
                            }`}
                          >
                            <span className={`font-semibold text-lg md:text-xl ${
                              isSelected ? "text-blue-700" : "text-slate-800"
                            }`}>
                              {opt.label}
                            </span>
                            <ChevronRight className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                              isSelected ? "text-blue-600" : "text-slate-300"
                            }`} />
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Input
                        id={currentQuestion.field}
                        inputMode={["capacity", "radius"].includes(currentQuestion.field) ? "numeric" : "text"}
                        placeholder={currentQuestion.placeholder}
                        value={formData[currentQuestion.field as keyof typeof formData]}
                        onChange={handleInputChange}
                        autoComplete={currentQuestion.field === "market" ? "address-level2" : "off"}
                        className="rounded-xl py-6 h-14 text-lg placeholder:italic placeholder:text-slate-400/20"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleNext();
                        }}
                      />
                      <Button 
                        onClick={handleNext}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-14 text-lg font-bold"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
                    Who's the decision maker?
                  </h2>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName" className="text-slate-700 font-semibold text-base">First Name</Label>
                      <Input 
                        id="firstName" 
                        name="firstName"
                        placeholder="John" 
                        required 
                        autoComplete="given-name"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="rounded-xl py-3 h-14 text-base placeholder:italic placeholder:text-slate-400/20" 
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-slate-700 font-semibold text-base">Phone Number</Label>
                      <Input 
                        id="phone" 
                        name="phone"
                        type="tel" 
                        inputMode="tel"
                        placeholder="(214) 770-5168" 
                        required 
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="rounded-xl py-3 h-14 text-base placeholder:italic placeholder:text-slate-400/20" 
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="zipCode" className="text-slate-700 font-semibold text-base">Zip Code</Label>
                      <Input 
                        id="zipCode" 
                        name="zipCode"
                        type="text" 
                        inputMode="numeric"
                        placeholder="75201" 
                        required 
                        autoComplete="postal-code"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="rounded-xl py-3 h-14 text-base placeholder:italic placeholder:text-slate-400/20" 
                      />
                    </div>
                  </div>

                  <div className="mt-auto pt-4">
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-14 py-3 text-xl font-bold"
                    >
                      {isSubmitting ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : "Apply Now"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-4 animate-in fade-in zoom-in-95 duration-500">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <div className="space-y-1.5">
                <h3 className="text-3xl font-extrabold text-slate-900">Application Received!</h3>
                <p className="text-slate-600 text-lg max-w-md mx-auto">
                  Thank you, {formData.firstName}! Our rep Harry will ring you shortly to discuss a partnership.
                </p>
              </div>
              <Button 
                onClick={() => window.location.href = "/"}
                className="mt-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-8"
              >
                Back to Home
              </Button>
            </div>
          )}

        </div>
      </section>

      {/* How It Works Section */}
      <section className="pt-2 pb-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
          <div className="flex flex-col items-center mb-4 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">How it works</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative w-full">
            {howItWorksSteps.map((item, idx) => (
              <div key={idx} className="flex flex-col items-start text-left p-5 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 border border-blue-100 shadow-sm relative">
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border-2 border-blue-600 text-blue-600 flex items-center justify-center font-bold text-[10px]">
                    {idx + 1}
                  </div>
                  <item.icon className="h-5 w-5 text-blue-600 transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-12 bg-slate-100 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex flex-col gap-4">
            <p className="text-slate-600 text-sm leading-relaxed">
              Estimate Hub is a construction management company. We partner with contractors nationwide to deliver them homeowners looking for estimates on various projects.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              This is a revenue sharing partnership. There is no upfront costs to you. However, we have our own screening process to partner with the right businesses. If you wish to explore a partnership, apply today.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Estimate;