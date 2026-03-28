import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Camera, Calendar, Shield, Stethoscope, Upload, Search, FileText } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 medical-gradient-soft" />
        <div className="container mx-auto px-4 py-20 lg:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                🩺 AI-Powered Dermatology
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Detect Skin Diseases <br />
                <span className="text-gradient">Early & Accurately</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Upload a photo of your skin concern and get an instant AI-powered diagnosis with treatment recommendations from expert dermatologists.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/instant-treatment">
                  <Button size="lg" className="medical-gradient border-0 text-primary-foreground hover:opacity-90 px-8 gap-2">
                    <Camera className="w-5 h-5" /> Instant Treatment
                  </Button>
                </Link>
                <Link to="/book-appointment">
                  <Button size="lg" variant="outline" className="px-8 gap-2">
                    <Calendar className="w-5 h-5" /> Book Appointment
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl font-bold text-foreground mb-3">
              How It Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-md mx-auto">
              Get your skin condition diagnosed in three simple steps
            </motion.p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Upload, title: "Upload Image", desc: "Take a clear photo of the affected skin area and upload it to our system." },
              { icon: Search, title: "AI Analysis", desc: "Our advanced AI model analyzes the image to detect possible skin conditions." },
              { icon: FileText, title: "Get Results", desc: "Receive a detailed diagnosis with confidence score and treatment suggestions." },
            ].map((step, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 rounded-2xl medical-gradient flex items-center justify-center mx-auto mb-5">
                      <step.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="text-xs font-bold text-primary mb-2">STEP {i + 1}</div>
                    <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl font-bold text-foreground mb-3">
              Why Choose SkinCareAI?
            </motion.h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Camera, title: "Instant Detection", desc: "Get results in seconds with our AI model" },
              { icon: Stethoscope, title: "Expert Doctors", desc: "Connect with certified dermatologists" },
              { icon: Shield, title: "Secure & Private", desc: "Your medical data is fully encrypted" },
              { icon: Calendar, title: "Easy Booking", desc: "Book appointments with just a few taps" },
            ].map((f, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
