
"use client";

import { useState } from "react";
import { useAuth } from "@/firebase";
import { initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Leaf, Ghost, Mail, Lock, UserPlus, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { useEffect } from "react";

export default function LoginPage() {
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      initiateEmailSignUp(auth, email, password);
    } else {
      initiateEmailSignIn(auth, email, password);
    }
  };

  const handleAnonymousAuth = () => {
    initiateAnonymousSignIn(auth);
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] animate-fade-in">
      <Card className="w-full max-w-md border-none shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Leaf className="text-white w-8 h-8" />
          </div>
          <CardTitle className="text-3xl font-black uppercase tracking-tight text-primary">
            {isSignUp ? "Join the Resistance" : "Welcome Back, Hero"}
          </CardTitle>
          <CardDescription>
            {isSignUp ? "Start your journey as a planetary guardian." : "Log in to continue your mission."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Sector Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@sector.com" 
                  className="pl-10" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Security Key</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="password" 
                  type="password" 
                  className="pl-10" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full font-black uppercase tracking-widest h-12 shadow-lg">
              {isSignUp ? <><UserPlus className="w-4 h-4 mr-2" /> Create Identity</> : <><LogIn className="w-4 h-4 mr-2" /> Authenticate</>}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground font-bold">Or use covert access</span>
            </div>
          </div>

          <Button variant="outline" className="w-full font-black uppercase tracking-widest h-12 border-primary/20 hover:bg-primary/5" onClick={handleAnonymousAuth}>
            <Ghost className="w-4 h-4 mr-2" /> Anonymous Guardian
          </Button>
        </CardContent>
        <CardFooter className="justify-center">
          <Button variant="link" className="text-xs font-bold uppercase tracking-widest text-primary" onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Already a member? Authenticate" : "New guardian? Create Identity"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
