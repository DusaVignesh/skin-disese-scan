import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Brain, Shield, Heart, Smartphone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
};

const About = () => (
  <Layout>
    <section className="medical-gradient-soft py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-foreground mb-4">About SkinCareAI</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We leverage artificial intelligence and deep learning to help patients detect skin diseases early, enabling faster treatment and better outcomes.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Skin diseases affect millions worldwide. Early detection is crucial for effective treatment. SkinCareAI makes dermatological diagnosis accessible to everyone through AI-powered image analysis, connecting patients with expert dermatologists for personalized care.
            </p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
            <h2 className="text-2xl font-bold text-foreground mb-4">Technologies Used</h2>
            <ul className="space-y-2 text-muted-foreground">
              {["Convolutional Neural Networks (CNN) for image analysis", "TensorFlow & PyTorch for deep learning", "React.js for modern web interface", "Cloud-based scalable architecture", "HIPAA-compliant data encryption"].map((t, i) => (
                <li key={i} className="flex items-start gap-2"><span className="text-primary mt-1">•</span>{t}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Brain, title: "AI Powered", desc: "Advanced deep learning models trained on thousands of skin images" },
            { icon: Shield, title: "Secure", desc: "End-to-end encryption for all medical data and images" },
            { icon: Heart, title: "Patient First", desc: "Designed with patient experience and accessibility in mind" },
            { icon: Smartphone, title: "Accessible", desc: "Use from any device, anywhere, anytime" },
          ].map((f, i) => (
            <motion.div key={i} variants={fadeUp} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card className="border-0 shadow-sm text-center h-full">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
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

export default About;
