import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Feedback</h1>
          <p className="text-muted-foreground mb-8">Help us improve your experience</p>

          <Card className="border-0 shadow-xl">
            <CardHeader><CardTitle>Rate Your Experience</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={e => { e.preventDefault(); toast.success("Thank you for your feedback!"); }} className="space-y-6">
                {/* Star Rating */}
                <div>
                  <Label className="mb-3 block">Overall Rating</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= (hover || rating)
                              ? "fill-warning text-warning"
                              : "text-border"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
                    </p>
                  )}
                </div>

                <div>
                  <Label>Diagnosis System Feedback</Label>
                  <Textarea placeholder="How accurate was the diagnosis?" className="mt-1" rows={3} />
                </div>

                <div>
                  <Label>Doctor Consultation Feedback</Label>
                  <Textarea placeholder="How was your consultation experience?" className="mt-1" rows={3} />
                </div>

                <div>
                  <Label>Additional Comments</Label>
                  <Textarea placeholder="Any other suggestions?" className="mt-1" rows={3} />
                </div>

                <Button type="submit" className="w-full medical-gradient border-0 text-primary-foreground gap-2">
                  <Send className="w-4 h-4" /> Submit Feedback
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Feedback;
