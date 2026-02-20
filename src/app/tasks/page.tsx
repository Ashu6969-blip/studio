
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { 
  CheckCircle2, 
  Leaf, 
  Droplets, 
  Bug, 
  Camera, 
  Loader2,
  AlertCircle,
  Sword,
  Shield,
  Zap,
  Star
} from "lucide-react";
import Image from "next/image";
import { verifyTaskCompletion } from "@/ai/flows/verify-task-completion";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const QUESTS = [
  {
    id: "tree-planting",
    title: "Eco-Warden: Tree Spirit",
    description: "Plant a native sapling to increase biodiversity level.",
    points: 100,
    xp: 250,
    difficulty: "Medium",
    icon: Leaf,
    image: PlaceHolderImages.find(img => img.id === "tree-planting")?.imageUrl
  },
  {
    id: "water-conservation",
    title: "Hydro-Mastery: Drip King",
    description: "Install or show a drip irrigation system or rainwater harvester.",
    points: 75,
    xp: 180,
    difficulty: "Medium",
    icon: Droplets,
    image: PlaceHolderImages.find(img => img.id === "water-conservation")?.imageUrl
  },
  {
    id: "natural-pest",
    title: "Guardian: Bio-Shield",
    description: "Protect your crops using purely natural methods.",
    points: 50,
    xp: 120,
    difficulty: "Easy",
    icon: Bug,
    image: PlaceHolderImages.find(img => img.id === "natural-pest-control")?.imageUrl
  },
  {
    id: "composting",
    title: "Alchemist: Gold Soil",
    description: "Initiate or maintain a primary composting cycle.",
    points: 60,
    xp: 150,
    difficulty: "Easy",
    icon: CheckCircle2,
    image: PlaceHolderImages.find(img => img.id === "composting")?.imageUrl
  }
];

export default function TasksPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<typeof QUESTS[0] | null>(null);
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedTask || !description || !photo) return;
    
    setLoading(selectedTask.id);
    try {
      const result = await verifyTaskCompletion({
        description,
        photoDataUri: photo
      });

      if (result.isVerified) {
        toast({
          title: "Quest Completed!",
          description: `Legendary! You earned ${selectedTask.points} points and ${selectedTask.xp} XP. ${result.reason}`,
        });
        setIsDialogOpen(false);
      } else {
        toast({
          variant: "destructive",
          title: "Verification Denied",
          description: result.reason,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "System Error",
        description: "Communication with the Oracle failed. Try again.",
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black font-headline tracking-tight text-primary uppercase">Quest Log</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sword className="w-4 h-4 text-accent" /> Prove your skills to the world.
          </p>
        </div>
        <div className="flex gap-2 bg-muted/50 p-1 rounded-xl border border-primary/10 shadow-inner">
          <Button variant="ghost" size="sm" className="bg-primary text-white font-black uppercase text-[10px] tracking-widest px-4">Available</Button>
          <Button variant="ghost" size="sm" className="font-black uppercase text-[10px] tracking-widest px-4 opacity-50">Completed</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {QUESTS.map((quest) => (
          <Card key={quest.id} className="group overflow-hidden flex flex-col transition-all hover:shadow-2xl hover:scale-[1.01] border-2 border-primary/10 bg-card relative">
            <div className="relative h-48 bg-muted">
              {quest.image && (
                <Image 
                  src={quest.image} 
                  alt={quest.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform" 
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className={`font-black uppercase text-[10px] tracking-widest border-none shadow-xl ${quest.difficulty === 'Easy' ? 'bg-green-500' : 'bg-amber-500'}`}>
                   {quest.difficulty}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="bg-primary p-3 rounded-xl text-white shadow-2xl ring-2 ring-white/20">
                  <quest.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-black text-xl uppercase tracking-tight">{quest.title}</h3>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Season 1 Quest</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
                <Badge className="bg-accent text-white border-none font-black text-xs shadow-xl ring-2 ring-white/20">
                  +{quest.points} XP
                </Badge>
                <Badge className="bg-primary text-white border-none font-black text-[10px] shadow-xl">
                  {quest.xp} GP
                </Badge>
              </div>
            </div>
            <CardContent className="pt-6 flex-1">
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">{quest.description}</p>
            </CardContent>
            <CardFooter className="bg-primary/5 pt-6 flex gap-2">
              <Dialog open={isDialogOpen && selectedTask?.id === quest.id} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (open) setSelectedTask(quest);
                else {
                  setPhoto(null);
                  setDescription("");
                }
              }}>
                <DialogTrigger asChild>
                  <Button className="w-full font-black uppercase tracking-widest h-12 shadow-lg hover:shadow-primary/30" variant="default" onClick={() => setSelectedTask(quest)}>
                    Initiate Quest
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] border-none shadow-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-2xl font-black uppercase tracking-tight text-primary">
                      <quest.icon className="w-8 h-8 text-primary p-1.5 bg-primary/10 rounded-lg" />
                      {quest.title}
                    </DialogTitle>
                    <DialogDescription className="font-medium text-muted-foreground">
                      Upload your proof to receive your XP and rewards. The Oracle is watching.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-6 py-4">
                    <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-primary/60">Evidence Source</Label>
                      <div className="flex flex-col items-center justify-center border-4 border-dashed rounded-2xl p-8 bg-muted/30 transition-all hover:bg-primary/5 cursor-pointer relative group/upload">
                        {photo ? (
                          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
                            <Image src={photo} alt="Upload preview" fill className="object-cover" />
                            <Button 
                              variant="destructive" 
                              size="icon" 
                              className="absolute top-3 right-3 h-10 w-10 rounded-full shadow-2xl"
                              onClick={() => setPhoto(null)}
                            >
                              ×
                            </Button>
                          </div>
                        ) : (
                          <>
                            <div className="bg-white p-4 rounded-full shadow-lg mb-4 group-hover/upload:scale-110 transition-transform">
                              <Camera className="w-10 h-10 text-primary" />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Capture Photographic Proof</p>
                            <Input 
                              id="photo" 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handlePhotoUpload}
                              accept="image/*"
                            />
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="font-black uppercase text-[10px] tracking-widest text-primary/60" htmlFor="desc">Quest Log Entry</Label>
                      <Textarea 
                        id="desc" 
                        placeholder="Detail your contribution to the planetary defense..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="min-h-[120px] rounded-xl border-2 focus-visible:ring-primary/20 bg-muted/10 font-medium"
                      />
                    </div>
                  </div>

                  <DialogFooter className="flex-col sm:flex-row gap-4 mt-2">
                    <Button variant="ghost" className="font-black uppercase tracking-widest text-xs" onClick={() => setIsDialogOpen(false)}>Abort</Button>
                    <Button 
                      className="gap-2 font-black uppercase tracking-widest h-14 flex-1 shadow-2xl shadow-primary/30" 
                      onClick={handleSubmit} 
                      disabled={!photo || !description || !!loading}
                    >
                      {loading === quest.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Star className="w-5 h-5 fill-white" />}
                      Finalize Quest
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="bg-card rounded-2xl p-8 border-4 border-dashed border-primary/10 flex flex-col md:flex-row items-center gap-8 shadow-inner">
        <div className="bg-white p-6 rounded-2xl shadow-2xl ring-4 ring-primary/5">
          <AlertCircle className="w-14 h-14 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl font-black font-headline text-primary uppercase tracking-tight">Rules of Engagement</h3>
          <p className="text-muted-foreground text-sm mt-2 max-w-2xl font-medium leading-relaxed">
            High-quality evidence leads to <span className="text-primary font-bold">bonus rewards</span>. False reports may lead to 
            <span className="text-red-500 font-bold"> XP decay</span>. Be truthful, guardian.
          </p>
        </div>
      </div>
    </div>
  );
}
