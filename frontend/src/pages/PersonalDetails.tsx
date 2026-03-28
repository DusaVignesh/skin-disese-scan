import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const PersonalDetails = () => {
  const [form, setForm] = useState({
    age: "", gender: "", height: "", weight: "", allergies: "", skinType: "", previousConditions: "",
  });
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Personal Details</CardTitle>
              <p className="text-muted-foreground text-sm">Please fill in your medical information</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Age</Label>
                  <Input type="number" placeholder="25" className="mt-1" value={form.age} onChange={e => update("age", e.target.value)} />
                </div>
                <div>
                  <Label>Gender</Label>
                  <Select onValueChange={v => update("gender", v)}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Height (cm)</Label>
                  <Input type="number" placeholder="170" className="mt-1" value={form.height} onChange={e => update("height", e.target.value)} />
                </div>
                <div>
                  <Label>Weight (kg)</Label>
                  <Input type="number" placeholder="65" className="mt-1" value={form.weight} onChange={e => update("weight", e.target.value)} />
                </div>
              </div>
              <div>
                <Label>Allergies</Label>
                <Input placeholder="e.g., Penicillin, Dust" className="mt-1" value={form.allergies} onChange={e => update("allergies", e.target.value)} />
              </div>
              <div>
                <Label>Skin Type</Label>
                <Select onValueChange={v => update("skinType", v)}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select skin type" /></SelectTrigger>
                  <SelectContent>
                    {["Normal", "Dry", "Oily", "Combination", "Sensitive"].map(t => (
                      <SelectItem key={t} value={t.toLowerCase()}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Previous Skin Conditions</Label>
                <Input placeholder="e.g., Eczema, Psoriasis" className="mt-1" value={form.previousConditions} onChange={e => update("previousConditions", e.target.value)} />
              </div>
              <div className="flex justify-between pt-4">
                <Link to="/">
                  <Button variant="outline" className="gap-2"><ChevronLeft className="w-4 h-4" /> Previous</Button>
                </Link>
                <Link to="/instant-treatment">
                  <Button className="medical-gradient border-0 text-primary-foreground gap-2">Next <ChevronRight className="w-4 h-4" /></Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default PersonalDetails;
