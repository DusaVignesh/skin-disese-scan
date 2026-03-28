import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Calendar, Clock, CheckCircle } from "lucide-react";

const BookAppointment = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center max-w-md">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Appointment Booked!</h2>
            <p className="text-muted-foreground mb-6">You will receive a confirmation email shortly.</p>
            <Button onClick={() => setSubmitted(false)} variant="outline">Book Another</Button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Book Appointment</h1>
          <p className="text-muted-foreground mb-8">Schedule a consultation with our dermatologists</p>

          <Card className="border-0 shadow-xl">
            <CardHeader><CardTitle>Appointment Details</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div>
                  <Label>Patient Name</Label>
                  <Input placeholder="Your full name" className="mt-1" />
                </div>
                <div>
                  <Label>Select Doctor</Label>
                  <Select>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Choose a doctor" /></SelectTrigger>
                    <SelectContent>
                      {["Dr. Priya Sharma", "Dr. Rajesh Kumar", "Dr. Anjali Reddy", "Dr. Vikram Singh"].map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Date</Label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="date" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <Label>Time</Label>
                    <div className="relative mt-1">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="time" className="pl-10" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Problem Description</Label>
                  <Textarea placeholder="Describe your skin concern..." className="mt-1" rows={4} />
                </div>
                <Button type="submit" size="lg" className="w-full medical-gradient border-0 text-primary-foreground hover:opacity-90">
                  Confirm Appointment
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default BookAppointment;
