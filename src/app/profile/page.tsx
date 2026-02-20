
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  MapPin, 
  Calendar,
  TreeDeciduous,
  Droplets,
  Sprout,
  ShieldCheck,
  Zap,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";

const BADGES = [
  { name: "Tree Planter", icon: TreeDeciduous, date: "Joined Jan 2024", color: "bg-green-100 text-green-700" },
  { name: "Water Conservator", icon: Droplets, date: "Mar 2024", color: "bg-blue-100 text-blue-700" },
  { name: "Organic Hero", icon: Sprout, date: "Apr 2024", color: "bg-emerald-100 text-emerald-700" },
  { name: "Verified Farmer", icon: ShieldCheck, date: "May 2024", color: "bg-primary/10 text-primary" },
  { name: "Fast Learner", icon: Zap, date: "June 2024", color: "bg-yellow-100 text-yellow-700" },
];

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <Card className="border-none shadow-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-white/20 shadow-2xl">
                <AvatarImage src="https://picsum.photos/seed/me/200/200" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 bg-accent p-2 rounded-full border-2 border-primary shadow-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="text-center md:text-left space-y-2 flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <h1 className="text-4xl font-black font-headline tracking-tight">John Doe</h1>
                <Badge className="bg-white/20 hover:bg-white/30 text-white border-none w-fit self-center md:self-auto">
                  Level 3 Expert
                </Badge>
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-white/80 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> Oregon, USA
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> Member since Jan 2024
                </div>
              </div>
              <p className="max-w-md text-white/90 font-medium">
                Passionate about urban gardening and regenerating local biodiversity. Currently working on a forest garden project.
              </p>
            </div>

            <div className="flex flex-col gap-2 w-full md:w-auto">
              <Button variant="secondary" className="font-bold gap-2">
                <Settings className="w-4 h-4" />
                Edit Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-headline mb-4">Milestones & Achievements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BADGES.map((badge, i) => (
                <Card key={i} className="hover:scale-105 transition-transform cursor-pointer border-primary/10">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${badge.color}`}>
                      <badge.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{badge.name}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{badge.date}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section>
             <h2 className="text-2xl font-bold font-headline mb-4">Recent Activity</h2>
             <div className="space-y-4">
                {[
                  { action: "Completed 'Plant a Tree' task", time: "2 days ago", points: "+100" },
                  { action: "Watched 'The Basics of Soil Health' video", time: "5 days ago", points: "+10" },
                  { action: "Unlocked 'Water Conservator' badge", time: "1 week ago", points: "Milestone" },
                ].map((act, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-card rounded-lg border border-primary/5 shadow-sm">
                    <div>
                      <p className="font-medium">{act.action}</p>
                      <p className="text-xs text-muted-foreground">{act.time}</p>
                    </div>
                    <span className="font-bold text-accent">{act.points}</span>
                  </div>
                ))}
             </div>
          </section>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Experience Points</CardTitle>
              <CardDescription>Track your progress to the next level.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <span className="text-5xl font-black text-primary">450</span>
                <span className="text-muted-foreground font-bold ml-1">/ 600</span>
              </div>
              <Progress value={75} className="h-3" />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Expert Level 3</span>
                <span className="text-primary font-bold">150 to go!</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/5 border-accent/20">
            <CardHeader>
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <Leaf className="w-5 h-5 text-accent" />
                Sustainability Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex justify-between items-center">
                  <span className="text-sm">CO2 Sequestered</span>
                  <span className="font-bold">12.5 kg</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm">Water Saved</span>
                  <span className="font-bold">2,100 L</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm">Organic Waste Diverted</span>
                  <span className="font-bold">45 kg</span>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
