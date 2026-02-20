
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Medal, 
  Crown,
  TrendingUp,
  Award
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const TOP_USERS = [
  { rank: 1, name: "Regina Green", points: 3420, tasks: 45, badges: 12, avatar: "https://picsum.photos/seed/u1/100/100" },
  { rank: 2, name: "Marcus Soilman", points: 3150, tasks: 38, badges: 9, avatar: "https://picsum.photos/seed/u2/100/100" },
  { rank: 3, name: "Lily Sprout", points: 2980, tasks: 42, badges: 11, avatar: "https://picsum.photos/seed/u3/100/100" },
  { rank: 4, name: "Farmer Joe", points: 2750, tasks: 30, badges: 8, avatar: "https://picsum.photos/seed/u4/100/100" },
  { rank: 5, name: "Alice Waters", points: 2610, tasks: 33, badges: 7, avatar: "https://picsum.photos/seed/u5/100/100" },
  { rank: 6, name: "Eco Dave", points: 2450, tasks: 28, badges: 6, avatar: "https://picsum.photos/seed/u6/100/100" },
  { rank: 7, name: "Sun Gardener", points: 2320, tasks: 25, badges: 5, avatar: "https://picsum.photos/seed/u7/100/100" },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold font-headline text-primary mb-2">Impact Leaderboard</h1>
        <p className="text-muted-foreground">Celebrating our top contributors who are leading the way in sustainable farming practices worldwide.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        {/* Top 3 Visual Podiums */}
        <div className="order-2 md:order-1 flex flex-col items-center">
          <Avatar className="h-20 w-20 ring-4 ring-slate-200 border-4 border-white mb-4">
            <AvatarImage src={TOP_USERS[1].avatar} />
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <div className="bg-card p-6 w-full rounded-t-3xl border-t border-x text-center shadow-lg relative h-40 flex flex-col justify-center">
            <Medal className="w-8 h-8 text-slate-400 absolute -top-4 self-center" />
            <span className="font-bold text-lg">{TOP_USERS[1].name}</span>
            <span className="text-primary font-bold text-2xl">{TOP_USERS[1].points}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Silver</span>
          </div>
        </div>

        <div className="order-1 md:order-2 flex flex-col items-center transform scale-110 z-10">
          <Crown className="w-10 h-10 text-yellow-500 mb-2 animate-bounce" />
          <Avatar className="h-24 w-24 ring-4 ring-yellow-400 border-4 border-white mb-4 shadow-xl">
            <AvatarImage src={TOP_USERS[0].avatar} />
            <AvatarFallback>RG</AvatarFallback>
          </Avatar>
          <div className="bg-primary text-primary-foreground p-8 w-full rounded-t-3xl shadow-2xl text-center relative h-52 flex flex-col justify-center">
            <span className="font-bold text-xl">{TOP_USERS[0].name}</span>
            <span className="text-3xl font-black">{TOP_USERS[0].points}</span>
            <span className="text-xs opacity-80 uppercase tracking-widest mt-2">Golden Pioneer</span>
          </div>
        </div>

        <div className="order-3 md:order-3 flex flex-col items-center">
          <Avatar className="h-20 w-20 ring-4 ring-amber-600 border-4 border-white mb-4">
            <AvatarImage src={TOP_USERS[2].avatar} />
            <AvatarFallback>LS</AvatarFallback>
          </Avatar>
          <div className="bg-card p-6 w-full rounded-t-3xl border-t border-x text-center shadow-lg relative h-32 flex flex-col justify-center">
            <Award className="w-8 h-8 text-amber-600 absolute -top-4 self-center" />
            <span className="font-bold text-lg">{TOP_USERS[2].name}</span>
            <span className="text-primary font-bold text-2xl">{TOP_USERS[2].points}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Bronze</span>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <CardHeader className="bg-muted/50 border-b">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Full Rankings
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="w-20 text-center font-bold">Rank</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="text-center">Tasks</TableHead>
                <TableHead className="text-center">Badges</TableHead>
                <TableHead className="text-right font-bold">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TOP_USERS.map((user) => (
                <TableRow key={user.rank} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="text-center font-bold">
                    {user.rank <= 3 ? (
                       <Badge variant="outline" className={
                         user.rank === 1 ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                         user.rank === 2 ? "bg-slate-100 text-slate-700 border-slate-200" :
                         "bg-amber-100 text-amber-700 border-amber-200"
                       }>
                         #{user.rank}
                       </Badge>
                    ) : (
                      <span className="text-muted-foreground">#{user.rank}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-medium text-muted-foreground">{user.tasks}</TableCell>
                  <TableCell className="text-center font-medium text-muted-foreground">{user.badges}</TableCell>
                  <TableCell className="text-right">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
                      {user.points.toLocaleString()}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
