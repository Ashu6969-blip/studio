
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
import { useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";

export default function LeaderboardPage() {
  const db = useFirestore();
  const leaderboardQuery = useMemoFirebase(() => {
    return query(collection(db, "users"), orderBy("totalPoints", "desc"), limit(20));
  }, [db]);

  const { data: users, isLoading } = useCollection(leaderboardQuery);

  if (isLoading) return <div className="p-20 text-center">Scanning planetary rankings...</div>;

  const topThree = users?.slice(0, 3) || [];
  const others = users?.slice(3) || [];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold font-headline text-primary mb-2">Impact Leaderboard</h1>
        <p className="text-muted-foreground">Celebrating our top contributors who are leading the way in sustainable farming practices worldwide.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end min-h-[400px]">
        {/* Top 3 Visual Podiums */}
        {topThree[1] && (
          <div className="order-2 md:order-1 flex flex-col items-center">
            <Avatar className="h-20 w-20 ring-4 ring-slate-200 border-4 border-white mb-4">
              <AvatarImage src={`https://picsum.photos/seed/${topThree[1].id}/100/100`} />
              <AvatarFallback>{topThree[1].username?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="bg-card p-6 w-full rounded-t-3xl border-t border-x text-center shadow-lg relative h-40 flex flex-col justify-center">
              <Medal className="w-8 h-8 text-slate-400 absolute -top-4 self-center" />
              <span className="font-bold text-lg">{topThree[1].username || 'Guardian'}</span>
              <span className="text-primary font-bold text-2xl">{topThree[1].totalPoints}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Silver</span>
            </div>
          </div>
        )}

        {topThree[0] && (
          <div className="order-1 md:order-2 flex flex-col items-center transform scale-110 z-10">
            <Crown className="w-10 h-10 text-yellow-500 mb-2 animate-bounce" />
            <Avatar className="h-24 w-24 ring-4 ring-yellow-400 border-4 border-white mb-4 shadow-xl">
              <AvatarImage src={`https://picsum.photos/seed/${topThree[0].id}/100/100`} />
              <AvatarFallback>{topThree[0].username?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="bg-primary text-primary-foreground p-8 w-full rounded-t-3xl shadow-2xl text-center relative h-52 flex flex-col justify-center">
              <span className="font-bold text-xl">{topThree[0].username || 'Guardian'}</span>
              <span className="text-3xl font-black">{topThree[0].totalPoints}</span>
              <span className="text-xs opacity-80 uppercase tracking-widest mt-2">Golden Pioneer</span>
            </div>
          </div>
        )}

        {topThree[2] && (
          <div className="order-3 md:order-3 flex flex-col items-center">
            <Avatar className="h-20 w-20 ring-4 ring-amber-600 border-4 border-white mb-4">
              <AvatarImage src={`https://picsum.photos/seed/${topThree[2].id}/100/100`} />
              <AvatarFallback>{topThree[2].username?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="bg-card p-6 w-full rounded-t-3xl border-t border-x text-center shadow-lg relative h-32 flex flex-col justify-center">
              <Award className="w-8 h-8 text-amber-600 absolute -top-4 self-center" />
              <span className="font-bold text-lg">{topThree[2].username || 'Guardian'}</span>
              <span className="text-primary font-bold text-2xl">{topThree[2].totalPoints}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Bronze</span>
            </div>
          </div>
        )}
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
                <TableHead className="text-right font-bold">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users?.map((user, index) => (
                <TableRow key={user.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="text-center font-bold">
                    {index < 3 ? (
                       <Badge variant="outline" className={
                         index === 0 ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                         index === 1 ? "bg-slate-100 text-slate-700 border-slate-200" :
                         "bg-amber-100 text-amber-700 border-amber-200"
                       }>
                         #{index + 1}
                       </Badge>
                    ) : (
                      <span className="text-muted-foreground">#{index + 1}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://picsum.photos/seed/${user.id}/100/100`} />
                        <AvatarFallback>{user.username?.[0] || 'U'}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{user.username || 'Anonymous Guardian'}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
                      {(user.totalPoints || 0).toLocaleString()}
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
