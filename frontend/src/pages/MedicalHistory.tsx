import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Layout from "@/components/Layout";
import { FileText, Calendar, Image } from "lucide-react";

const pastDiagnoses = [
  { date: "2026-02-15", condition: "Eczema", confidence: 87, severity: "Moderate", treatment: "Topical corticosteroid" },
  { date: "2026-01-20", condition: "Contact Dermatitis", confidence: 92, severity: "Mild", treatment: "Antihistamine cream" },
  { date: "2025-11-10", condition: "Psoriasis", confidence: 78, severity: "Moderate", treatment: "Phototherapy recommended" },
];

const pastAppointments = [
  { date: "2026-02-20", doctor: "Dr. Priya Sharma", status: "Completed", notes: "Follow-up in 2 weeks" },
  { date: "2026-01-25", doctor: "Dr. Rajesh Kumar", status: "Completed", notes: "Prescribed medicated shampoo" },
  { date: "2025-12-05", doctor: "Dr. Anjali Reddy", status: "Cancelled", notes: "" },
];

const MedicalHistory = () => (
  <Layout>
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground mb-2">Medical History</h1>
        <p className="text-muted-foreground mb-8">View your past diagnoses and appointments</p>

        <Tabs defaultValue="diagnoses">
          <TabsList className="mb-6">
            <TabsTrigger value="diagnoses" className="gap-2"><FileText className="w-4 h-4" /> Diagnoses</TabsTrigger>
            <TabsTrigger value="appointments" className="gap-2"><Calendar className="w-4 h-4" /> Appointments</TabsTrigger>
          </TabsList>

          <TabsContent value="diagnoses" className="space-y-4">
            {pastDiagnoses.map((d, i) => (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="pt-5">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Image className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{d.condition}</h3>
                        <p className="text-sm text-muted-foreground">{d.date}</p>
                        <p className="text-sm text-muted-foreground mt-1">Treatment: {d.treatment}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={d.severity === "Mild" ? "secondary" : "default"} className={d.severity === "Mild" ? "" : "medical-gradient border-0 text-primary-foreground"}>
                        {d.severity}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">{d.confidence}% confidence</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="appointments" className="space-y-4">
            {pastAppointments.map((a, i) => (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="pt-5">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{a.doctor}</h3>
                        <p className="text-sm text-muted-foreground">{a.date}</p>
                        {a.notes && <p className="text-sm text-muted-foreground mt-1">{a.notes}</p>}
                      </div>
                    </div>
                    <Badge variant={a.status === "Completed" ? "secondary" : "destructive"}>
                      {a.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  </Layout>
);

export default MedicalHistory;
