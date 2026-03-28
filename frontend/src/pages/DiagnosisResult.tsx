import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { Link, useLocation, Navigate } from "react-router-dom";
import { CheckCircle, Calendar, Stethoscope, Upload, AlertTriangle, Info } from "lucide-react";

interface PredictionResult {
  class: string;
  condition: string;
  confidence: number;
  severity: string;
  description: string;
  treatments: string[];
  all_predictions?: Record<string, number>;
}

const severityColor = (severity: string) => {
  const s = severity.toLowerCase();
  if (s.includes("very high") || s.includes("high")) return "bg-red-500/20 text-red-600";
  if (s.includes("moderate")) return "bg-yellow-500/20 text-yellow-600";
  return "bg-green-500/20 text-green-600";
};

const DiagnosisResult = () => {
  const location = useLocation();
  const state = location.state as {
    result?: PredictionResult;
    modelLoaded?: boolean;
    bodyParts?: string[];
    symptoms?: string[];
  } | null;

  // Redirect if no result data (user navigated directly)
  if (!state?.result) {
    return <Navigate to="/instant-treatment" replace />;
  }

  const { result, modelLoaded, bodyParts, symptoms } = state;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-8">Diagnosis Result</h1>

          <div className="space-y-6">
            {!modelLoaded && (
              <div className="bg-blue-500/10 text-blue-700 rounded-lg p-4 text-sm flex items-start gap-3">
                <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Using preliminary analysis</p>
                  <p className="mt-1 text-blue-600">
                    The ML model is not yet trained. Results are based on image analysis heuristics.
                    Run <code className="bg-blue-500/10 px-1 rounded">python train_model.py</code> in the backend
                    to train the CNN model for accurate predictions.
                  </p>
                </div>
              </div>
            )}

            {/* Main Result */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="medical-gradient p-6 text-primary-foreground">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-primary-foreground/70 text-sm font-medium mb-1">Detected Condition</p>
                    <h2 className="text-2xl font-bold">{result.condition}</h2>
                  </div>
                  <div className={`flex items-center gap-2 rounded-full px-3 py-1 ${severityColor(result.severity)}`}>
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">{result.severity}</span>
                  </div>
                </div>
              </div>
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Confidence Level</span>
                    <span className="font-semibold text-foreground">{result.confidence}%</span>
                  </div>
                  <Progress value={result.confidence} className="h-3" />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{result.description}</p>
              </CardContent>
            </Card>

            {/* User-provided context */}
            {((bodyParts && bodyParts.length > 0) || (symptoms && symptoms.length > 0)) && (
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" /> Your Input
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {bodyParts && bodyParts.length > 0 && (
                    <div>
                      <span className="text-sm font-medium text-foreground">Affected areas: </span>
                      <span className="text-sm text-muted-foreground">{bodyParts.join(", ")}</span>
                    </div>
                  )}
                  {symptoms && symptoms.length > 0 && (
                    <div>
                      <span className="text-sm font-medium text-foreground">Symptoms: </span>
                      <span className="text-sm text-muted-foreground">{symptoms.join(", ")}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Treatment */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" /> Suggested Treatment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {result.treatments.map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="text-muted-foreground">{t}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Prediction breakdown */}
            {result.all_predictions && Object.keys(result.all_predictions).length > 0 && (
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Prediction Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(result.all_predictions)
                    .sort(([, a], [, b]) => b - a)
                    .map(([cls, prob]) => (
                      <div key={cls}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground capitalize">{cls}</span>
                          <span className="font-medium text-foreground">{prob}%</span>
                        </div>
                        <Progress value={prob} className="h-2" />
                      </div>
                    ))}
                </CardContent>
              </Card>
            )}

            {/* Disclaimer */}
            <div className="bg-muted/50 rounded-lg p-4 text-xs text-muted-foreground">
              <strong>Disclaimer:</strong> This AI-powered analysis is for informational purposes only and should not
              replace professional medical advice. Please consult a qualified dermatologist for proper diagnosis and treatment.
            </div>

            {/* Actions */}
            <div className="grid sm:grid-cols-3 gap-4">
              <Link to="/book-appointment">
                <Button variant="outline" className="w-full gap-2">
                  <Calendar className="w-4 h-4" /> Book Appointment
                </Button>
              </Link>
              <Link to="/doctors">
                <Button variant="outline" className="w-full gap-2">
                  <Stethoscope className="w-4 h-4" /> View Doctors
                </Button>
              </Link>
              <Link to="/instant-treatment">
                <Button variant="outline" className="w-full gap-2">
                  <Upload className="w-4 h-4" /> Upload Another
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default DiagnosisResult;
