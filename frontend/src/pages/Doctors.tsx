import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Star, Calendar } from "lucide-react";

const doctors = [
  { name: "Dr. Priya Sharma", specialization: "Dermatologist", gender: "female", experience: 12, fee: 500, rating: 4.8 },
  { name: "Dr. Rajesh Kumar", specialization: "Skin Specialist", gender: "male", experience: 15, fee: 600, rating: 4.9 },
  { name: "Dr. Anjali Reddy", specialization: "Cosmetologist", gender: "female", experience: 8, fee: 450, rating: 4.7 },
  { name: "Dr. Vikram Singh", specialization: "Dermatologist", gender: "male", experience: 20, fee: 800, rating: 4.9 },
  { name: "Dr. Sneha Patel", specialization: "Dermatosurgeon", gender: "female", experience: 10, fee: 700, rating: 4.6 },
  { name: "Dr. Arjun Mehta", specialization: "Skin Specialist", gender: "male", experience: 7, fee: 400, rating: 4.5 },
];

const Doctors = () => {
  const [filter, setFilter] = useState<"all" | "male" | "female">("all");
  const filtered = filter === "all" ? doctors : doctors.filter(d => d.gender === filter);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Our Doctors</h1>
          <p className="text-muted-foreground mb-8">Expert dermatologists ready to help you</p>

          <div className="flex gap-2 mb-8">
            {(["all", "male", "female"] as const).map(f => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f)}
                className={filter === f ? "medical-gradient border-0 text-primary-foreground" : ""}
              >
                {f === "all" ? "All Doctors" : f === "male" ? "Male Doctors" : "Female Doctors"}
              </Button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doc, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl medical-gradient flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                        {doc.name.split(" ").slice(1).map(n => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate">{doc.name}</h3>
                        <p className="text-sm text-primary">{doc.specialization}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                          <span className="text-sm font-medium text-foreground">{doc.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
                      <div>
                        <p className="text-xs text-muted-foreground">Experience</p>
                        <p className="text-sm font-medium text-foreground">{doc.experience} years</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Consultation Fee</p>
                        <p className="text-sm font-medium text-foreground">₹{doc.fee}</p>
                      </div>
                    </div>
                    <Link to="/book-appointment">
                      <Button size="sm" className="w-full mt-4 gap-2" variant="outline">
                        <Calendar className="w-4 h-4" /> Book Appointment
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Doctors;
