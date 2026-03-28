import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/Layout";
import { User, Lock, Globe, Bell, Save } from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const [notifications, setNotifications] = useState({ email: true, sms: false, push: true });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground mb-8">Settings</h1>

          <div className="space-y-6">
            {/* Profile */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Edit Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>First Name</Label><Input defaultValue="John" className="mt-1" /></div>
                  <div><Label>Last Name</Label><Input defaultValue="Doe" className="mt-1" /></div>
                </div>
                <div><Label>Email</Label><Input type="email" defaultValue="john@example.com" className="mt-1" /></div>
                <div><Label>Phone</Label><Input type="tel" defaultValue="+91 98765 43210" className="mt-1" /></div>
                <Button className="medical-gradient border-0 text-primary-foreground gap-2"><Save className="w-4 h-4" /> Save Changes</Button>
              </CardContent>
            </Card>

            {/* Password */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Lock className="w-5 h-5 text-primary" /> Change Password</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div><Label>Current Password</Label><Input type="password" className="mt-1" /></div>
                <div><Label>New Password</Label><Input type="password" className="mt-1" /></div>
                <div><Label>Confirm New Password</Label><Input type="password" className="mt-1" /></div>
                <Button variant="outline" onClick={() => toast.success("Password updated!")}>Update Password</Button>
              </CardContent>
            </Card>

            {/* Language */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Globe className="w-5 h-5 text-primary" /> Language</CardTitle>
              </CardHeader>
              <CardContent>
                <Select defaultValue="english">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[{ v: "english", l: "English" }, { v: "telugu", l: "తెలుగు (Telugu)" }, { v: "hindi", l: "हिन्दी (Hindi)" }, { v: "tamil", l: "தமிழ் (Tamil)" }].map(lang => (
                      <SelectItem key={lang.v} value={lang.v}>{lang.l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Bell className="w-5 h-5 text-primary" /> Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: "email" as const, label: "Email Notifications" },
                  { key: "sms" as const, label: "SMS Notifications" },
                  { key: "push" as const, label: "Push Notifications" },
                ].map((n, i) => (
                  <div key={n.key}>
                    <div className="flex items-center justify-between">
                      <Label>{n.label}</Label>
                      <Switch checked={notifications[n.key]} onCheckedChange={c => setNotifications(p => ({ ...p, [n.key]: c }))} />
                    </div>
                    {i < 2 && <Separator className="mt-4" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Settings;
