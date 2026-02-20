
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  ArrowRight, 
  Sprout, 
  Droplets, 
  Zap,
  TrendingUp,
  Flame,
  Globe,
  Star,
  Sword
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { doc, Firestore } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(user.auth.app.getFirestore(), "users", user.uid);
  }, [user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const stats = {
    points: userData?.totalPoints || 0,
    level: Math.floor((userData?.totalPoints || 0) / 200) + 1,
    nextLevel: (Math.floor((userData?.totalPoints || 0) / 200) + 1) * 200,
    tasksCompleted: userData?.tasksCompleted || 0,
    streak: userData?.streak || 0,
    globalRank: userData?.rank || "TBD"
  };

  const dailyQuests = [
    {
      id: "task-1",
      title: "Composting Hero",
      desc: "Process 2kg of organic waste today.",
      points: 50,
      xp: 120,
      difficulty: "Easy",
      image: PlaceHolderImages.find(img => img.id === "composting")?.imageUrl
    },
    {
      id: "task-2",
      title: "Water Warden",
      desc: "Optimize your irrigation timer for peak efficiency.",
      points: 75,
      xp: 200,
      difficulty: "Medium",
      image: PlaceHolderImages.find(img => img.id === "water-conservation")?.imageUrl
    }
  ];

  if (isUserLoading || isUserDataLoading) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black font-headline tracking-tight text-primary uppercase">Player Hub</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Globe className="w-4 h-4 text-accent" /> 
            Global Guardian Status: <span className="text-foreground font-bold">{user ? "Active" : "Scanning..."}</span>
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-xl flex items-center gap-3">
             <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-pulse" />
             <div>
               <div className="text-xs font-bold text-orange-600 uppercase">Streak</div>
               <div className="text-xl font-black text-orange-700 leading-none">{stats.streak} Days</div>
             </div>
          </div>
          <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-xl flex items-center gap-3">
             <Trophy className="w-6 h-6 text-primary" />
             <div>
               <div className="text-xs font-bold text-primary uppercase">Rank</div>
               <div className="text-xl font-black text-primary leading-none">#{stats.globalRank}</div>
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-primary-foreground overflow-hidden shadow-xl border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-widest opacity-80 flex items-center gap-2">
              <Star className="w-4 h-4" /> Power Level {stats.level}
            </CardTitle>
            <div className="text-5xl font-black">{stats.points} <span className="text-xl opacity-60">XP</span></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Progress value={((stats.points % 200) / 200) * 100} className="h-3 bg-white/20" />
              <div className="flex justify-between text-xs font-bold">
                <span>PROGRESS TO LEVEL {stats.level + 1}</span>
                <span>{stats.nextLevel - stats.points} XP REMAINING</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/20 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
              <Sword className="w-4 h-4" /> Active Buffs
            </CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2 flex-wrap">
            <Badge variant="secondary" className="px-3 py-1 bg-accent/10 text-accent border-accent/20 animate-pulse">
              Eco-Boost (2x XP)
            </Badge>
            <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border-primary/20">
              Soil Master
            </Badge>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
              <TrendingUp className="w-4 h-4" /> Season Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground font-medium mb-4">
               Season 1 ends in <span className="text-primary font-bold">14 Days</span>
             </p>
             <div className="flex items-end gap-1 h-12">
                {[40, 70, 30, 90, 20, 10, 5].map((val, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 rounded-t-sm transition-all duration-500 ${i < 4 ? 'bg-primary' : 'bg-muted'}`} 
                    style={{ height: `${val}%` }} 
                  />
                ))}
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black font-headline uppercase tracking-tight">Active Quests</h2>
            <Link href="/tasks" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Quest Log <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {dailyQuests.map((quest) => (
              <Card key={quest.id} className="overflow-hidden group cursor-pointer transition-all hover:shadow-2xl hover:scale-[1.02] border-primary/5">
                <div className="relative h-48 w-full bg-muted">
                  {quest.image && (
                    <Image 
                      src={quest.image} 
                      alt={quest.title} 
                      fill 
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  )}
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-black shadow-2xl tracking-tighter uppercase">
                    +{quest.points} Points | +{quest.xp} XP
                  </div>
                  <div className="absolute bottom-4 left-4">
                     <Badge className={`border-none shadow-lg text-[10px] font-black tracking-widest uppercase ${quest.difficulty === 'Easy' ? 'bg-green-500' : 'bg-amber-500'}`}>
                       {quest.difficulty} Difficulty
                     </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors uppercase font-black tracking-tight">{quest.title}</CardTitle>
                  <CardDescription className="text-sm font-medium">{quest.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/tasks">
                    <Button className="w-full font-black uppercase tracking-widest h-12 shadow-lg hover:shadow-primary/40 group">
                      Accept Quest <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-black font-headline uppercase tracking-tight">Skill Library</h2>
          <div className="space-y-3">
            {[
              { title: "Permaculture Path", time: "5 min read", icon: Sprout, xp: "+50 XP" },
              { title: "Hydro-Wisdom", time: "3 min read", icon: Droplets, xp: "+30 XP" },
              { title: "Energy Alchemist", time: "6 min video", icon: Zap, xp: "+60 XP" },
            ].map((tip, i) => (
              <Card key={i} className="hover:bg-primary/5 border-primary/5 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary shadow-inner">
                      <tip.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-sm uppercase tracking-tight">{tip.title}</h3>
                      <p className="text-xs text-muted-foreground font-medium">{tip.time} • <span className="text-primary">{tip.xp}</span></p>
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Link href="/education" className="block text-center text-primary text-sm font-black uppercase tracking-widest hover:underline mt-4">
            Master All Skills
          </Link>
        </section>
      </div>
    </div>
  );
}
