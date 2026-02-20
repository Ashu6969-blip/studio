
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  Leaf, 
  Trophy, 
  BookOpen, 
  BarChart2, 
  User,
  LogOut
} from "lucide-react";
import { useUser, useAuth } from "@/firebase";
import { Button } from "@/components/ui/button";
import { signOut } from "firebase/auth";

const navItems = [
  { name: "Dashboard", href: "/", icon: Leaf },
  { name: "Tasks", href: "/tasks", icon: Trophy },
  { name: "Education", href: "/education", icon: BookOpen },
  { name: "Leaderboard", href: "/leaderboard", icon: BarChart2 },
  { name: "Profile", href: "/profile", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const auth = useAuth();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg transition-transform group-hover:scale-110">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight font-headline text-primary">
            PlanetCare
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-muted",
                pathname === item.href 
                  ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                  : "text-muted-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
          {user && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleSignOut}
              className="ml-2 text-muted-foreground hover:text-destructive flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          )}
        </div>

        {/* Mobile menu simple view */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="/profile" className="p-2 bg-muted rounded-full">
            <User className="w-5 h-5 text-primary" />
          </Link>
          {user && (
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="w-5 h-5 text-muted-foreground" />
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
