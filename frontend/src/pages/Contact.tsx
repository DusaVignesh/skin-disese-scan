import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-3">Contact Us</h1>
            <p className="text-muted-foreground max-w-md mx-auto">Have questions? We'd love to hear from you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-xl">
              <CardHeader><CardTitle>Send a Message</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={e => { e.preventDefault(); toast.success("Message sent!"); setSubmitted(true); }} className="space-y-4">
                  <div><Label>Name</Label><Input placeholder="Your name" className="mt-1" /></div>
                  <div><Label>Email</Label><Input type="email" placeholder="you@example.com" className="mt-1" /></div>
                  <div><Label>Message</Label><Textarea placeholder="How can we help?" className="mt-1" rows={5} /></div>
                  <Button type="submit" className="w-full medical-gradient border-0 text-primary-foreground gap-2">
                    <Send className="w-4 h-4" /> Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {[
                { icon: Phone, title: "Phone", content: "+91 98765 43210", sub: "Mon–Sat, 9am–6pm IST" },
                { icon: Mail, title: "Email", content: "support@skincareai.com", sub: "We reply within 24 hours" },
                { icon: MapPin, title: "Location", content: "SkinCareAI Healthcare Pvt. Ltd.", sub: "Hyderabad, Telangana 500081, India" },
              ].map((info, i) => (
                <Card key={i} className="border-0 shadow-sm">
                  <CardContent className="pt-5 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{info.title}</h3>
                      <p className="text-sm text-foreground">{info.content}</p>
                      <p className="text-xs text-muted-foreground">{info.sub}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Contact;
