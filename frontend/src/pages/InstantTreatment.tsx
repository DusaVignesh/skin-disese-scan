import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Layout from "@/components/Layout";
import { Upload, Send, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const bodyParts = ["Face", "Scalp", "Neck", "Chest", "Back", "Arms", "Hands", "Legs", "Feet"];
const symptoms = ["Itching", "Redness", "Swelling", "Rash", "Dryness", "Pain", "Burning", "Blistering"];

const InstantTreatment = () => {
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [doctorPref, setDoctorPref] = useState("any");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const toggleItem = (item: string, list: string[], setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const handleAnalyze = async () => {
    if (!imageFile) {
      setError("Please upload a skin image first.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("body_parts", JSON.stringify(selectedParts));
      formData.append("symptoms", JSON.stringify(selectedSymptoms));
      formData.append("doctor_preference", doctorPref);

      const response = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Prediction failed");
      }

      const data = await response.json();

      if (data.success) {
        navigate("/diagnosis-result", {
          state: {
            result: data.prediction,
            modelLoaded: data.model_loaded,
            bodyParts: selectedParts,
            symptoms: selectedSymptoms,
          },
        });
      } else {
        throw new Error("Prediction was not successful");
      }
    } catch (err: any) {
      setError(err.message || "Failed to analyze image. Please ensure the backend server is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Instant Treatment</h1>
          <p className="text-muted-foreground mb-8">Upload a skin image for AI-powered analysis</p>

          <div className="space-y-6">
            {/* Image Upload */}
            <Card className="border-0 shadow-md">
              <CardHeader><CardTitle className="text-lg">Upload Skin Image</CardTitle></CardHeader>
              <CardContent>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-8 cursor-pointer hover:border-primary transition-colors bg-muted/30">
                  {image ? (
                    <img src={image} alt="Uploaded" className="max-h-48 rounded-lg object-cover" />
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-muted-foreground mb-3" />
                      <span className="text-sm text-muted-foreground">Click to upload or drag & drop</span>
                      <span className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</span>
                    </>
                  )}
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              </CardContent>
            </Card>

            {/* Body Part */}
            <Card className="border-0 shadow-md">
              <CardHeader><CardTitle className="text-lg">Affected Body Part</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {bodyParts.map(part => (
                    <button
                      key={part}
                      onClick={() => toggleItem(part, selectedParts, setSelectedParts)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedParts.includes(part)
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {part}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Symptoms */}
            <Card className="border-0 shadow-md">
              <CardHeader><CardTitle className="text-lg">Symptoms</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {symptoms.map(sym => (
                    <label key={sym} className="flex items-center gap-2 text-sm cursor-pointer">
                      <Checkbox
                        checked={selectedSymptoms.includes(sym)}
                        onCheckedChange={() => toggleItem(sym, selectedSymptoms, setSelectedSymptoms)}
                      />
                      {sym}
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Doctor Preference */}
            <Card className="border-0 shadow-md">
              <CardHeader><CardTitle className="text-lg">Doctor Preference</CardTitle></CardHeader>
              <CardContent>
                <RadioGroup value={doctorPref} onValueChange={setDoctorPref} className="flex gap-6">
                  {[{ v: "any", l: "Any" }, { v: "male", l: "Male Doctor" }, { v: "female", l: "Female Doctor" }].map(o => (
                    <label key={o.v} className="flex items-center gap-2 text-sm cursor-pointer">
                      <RadioGroupItem value={o.v} /> {o.l}
                    </label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {error && (
              <div className="bg-destructive/10 text-destructive rounded-lg p-4 text-sm">
                {error}
              </div>
            )}

            <Button
              size="lg"
              className="w-full medical-gradient border-0 text-primary-foreground gap-2 hover:opacity-90"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" /> Analyze Skin Image
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default InstantTreatment;
