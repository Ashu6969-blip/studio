
"use client";

import { useEffect } from "react";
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
  Award,
  Sword,
  Shield,
  Star,
  Flame,
  Globe,
  Leaf,
  Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useRouter } from "next/navigation";

const MASTERIES = [
  { name: "Tree Spirit", icon: TreeDeciduous, date: "Mastered Jan 2024", color: "bg-green-500", level: 5 },
  { name: "Water Warden", icon: Droplets, date: "Advanced Mar 2024", color: "bg-blue-500", level: 3 },
  { name: "Soil Alchemist", icon: Sprout, date: "Expert Apr 2024", color: "bg-emerald-500", level: 4 },
  { name: "Eco Guardian", icon: ShieldCheck, date: "Elite May 2024", color: "bg-primary", level: 2 },
  { name: "Storm Soul", icon: Zap, date: "Initiate June 2024", color: "bg-yellow-500", level: 1 },
];

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(user.auth.app.getFirestore(), "users", user.uid);
  }, [user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  if (isUserLoading || isUserDataLoading) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <Card className="border-none shadow-2xl bg-gradient-to-br from-primary via-primary/90 to-emerald-900 text-primary-foreground overflow-hidden">
        <CardContent className="p-10 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-accent to-yellow-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
              <Avatar className="h-40 w-40 border-8 border-white/10 shadow-3xl relative">
                <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/400/400`} />
                <AvatarFallback className="text-4xl">{user?.email?.[0] || 'G'}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 bg-accent p-3 rounded-2xl border-4 border-emerald-900 shadow-2xl rotate-12">
                <Trophy className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="text-center md:text-left space-y-4 flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <h1 className="text-5xl font-black font-headline tracking-tighter uppercase">{userData?.username || 'Guardian'}</h1>
                <Badge className="bg-accent hover:bg-accent/90 text-white border-none px-4 py-1 text-sm font-black uppercase tracking-widest shadow-lg">
                  Lvl {Math.floor((userData?.totalPoints || 0) / 200) + 1} Planetary Hero
                </Badge>
              </div>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-white/80 text-xs font-black uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent" /> {userData?.sector || "Home Sector"}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" /> Cycle 01 Survivor
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-400" /> {userData?.streak || 0} Day Streak
                </div>
              </div>

              <p className="max-w-lg text-white/90 font-medium text-lg leading-relaxed italic">
                "{userData?.bio || "Restoring the biosphere one sapling at a time. Specializing in urban permaculture and soil revitalization."}"
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto">
              <Button variant="secondary" className="font-black uppercase tracking-widest h-12 gap-2 shadow-2xl hover:scale-105 transition-transform">
                <Settings className="w-5 h-5" />
                Customize Avatar
              </Button>
              <Button variant="outline" className="font-black uppercase tracking-widest h-12 border-white/20 text-white hover:bg-white/10">
                <Globe className="w-5 h-5 mr-2" /> Global Stats
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-primary">Skill Masteries</h2>
              <Badge variant="outline" className="border-primary/20 text-primary font-black uppercase text-[10px]">5/50 Unlocked</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MASTERIES.map((badge, i) => (
                <Card key={i} className="hover:scale-105 transition-all cursor-pointer border-2 border-primary/5 shadow-lg group relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-16 h-16 ${badge.color} opacity-5 -translate-y-1/2 translate-x-1/2 rounded-full`} />
                  <CardContent className="p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-4 rounded-2xl ${badge.color} text-white shadow-xl group-hover:rotate-6 transition-transform`}>
                        <badge.icon className="w-7 h-7" />
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Rank</div>
                        <div className="text-xl font-black text-primary">{badge.level}</div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-black text-lg uppercase tracking-tight">{badge.name}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{badge.date}</p>
                    </div>
                    <Progress value={badge.level * 20} className="h-2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section>
             <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-primary mb-6">Mission Logs</h2>
             <div className="space-y-4">
                {[
                  { action: "Completed 'Tree Spirit' Quest", time: "2 days ago", points: "+250 XP", icon: Star, color: "text-yellow-500" },
                  { action: "Studied 'Soil Wisdom' Scrolls", time: "5 days ago", points: "+10 XP", icon: Zap, color: "text-blue-500" },
                  { action: "Earned 'Water Warden' Rank 3", time: "1 week ago", points: "RANK UP", icon: Award, color: "text-accent" },
                ].map((act, i) => (
                  <div key={i} className="group flex items-center justify-between p-6 bg-card rounded-2xl border-2 border-primary/5 shadow-md hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 bg-muted rounded-xl ${act.color}`}>
                        <act.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-black uppercase text-sm tracking-tight">{act.action}</p>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{act.time}</p>
                      </div>
                    </div>
                    <span className={`font-black uppercase tracking-tighter text-lg ${act.points === 'RANK UP' ? 'text-accent animate-pulse' : 'text-primary'}`}>
                      {act.points}
                    </span>
                  </div>
                ))}
             </div>
          </section>
        </div>

        <div className="space-y-8">
          <Card className="border-4 border-primary/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-accent" />
            <CardHeader>
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                <Sword className="w-5 h-5 text-primary" /> Character Level
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="text-center relative">
                <div className="text-7xl font-black text-primary tracking-tighter">{userData?.totalPoints || 0}</div>
                <div className="text-muted-foreground font-black text-xs uppercase tracking-[0.2em] -mt-2">XP POINTS</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  <span>Power Level {Math.floor((userData?.totalPoints || 0) / 200) + 1}</span>
                  <span>{200 - ((userData?.totalPoints || 0) % 200)} XP to Next Rank</span>
                </div>
                <Progress value={((userData?.totalPoints || 0) % 200) / 2} className="h-4 rounded-full" />
              </div>
              <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <p className="text-[10px] font-black uppercase tracking-widest text-center text-primary/60">Season 1 End Countdown</p>
                <p className="text-2xl font-black text-center mt-1">14:02:45:12</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-emerald-950 text-white shadow-2xl relative border-none">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <CardHeader>
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                <Leaf className="w-6 h-6 text-accent" /> Environmental Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/60">
                    <span>CO2 Sequestered</span>
                    <span className="text-accent">{(userData?.totalPoints || 0) / 100} kg</span>
                  </div>
                  <Progress value={((userData?.totalPoints || 0) / 1000) * 100} className="h-1.5 bg-white/10" />
               </div>
               <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/60">
                    <span>Water Saved</span>
                    <span className="text-accent">{(userData?.totalPoints || 0) * 5} L</span>
                  </div>
                  <Progress value={((userData?.totalPoints || 0) / 500) * 100} className="h-1.5 bg-white/10" />
               </div>
               <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/60">
                    <span>Waste Diverted</span>
                    <span className="text-accent">{(userData?.totalPoints || 0) / 50} kg</span>
                  </div>
                  <Progress value={((userData?.totalPoints || 0) / 2000) * 100} className="h-1.5 bg-white/10" />
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
