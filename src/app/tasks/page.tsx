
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
  AlertCircle
} from "lucide-react";
import Image from "next/image";
import { verifyTaskCompletion } from "@/ai/flows/verify-task-completion";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const TASKS = [
  {
    id: "tree-planting",
    title: "Plant a Tree",
    description: "Contribute to reforestation by planting a native sapling.",
    points: 100,
    icon: Leaf,
    image: PlaceHolderImages.find(img => img.id === "tree-planting")?.imageUrl
  },
  {
    id: "water-conservation",
    title: "Water Conservation",
    description: "Install or show a drip irrigation system or rainwater harvester.",
    points: 75,
    icon: Droplets,
    image: PlaceHolderImages.find(img => img.id === "water-conservation")?.imageUrl
  },
  {
    id: "natural-pest",
    title: "Natural Pest Control",
    description: "Use non-chemical methods to protect your crops.",
    points: 50,
    icon: Bug,
    image: PlaceHolderImages.find(img => img.id === "natural-pest-control")?.imageUrl
  },
  {
    id: "composting",
    title: "Active Composting",
    description: "Start or maintain a healthy composting cycle.",
    points: 60,
    icon: CheckCircle2,
    image: PlaceHolderImages.find(img => img.id === "composting")?.imageUrl
  }
];

export default function TasksPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<typeof TASKS[0] | null>(null);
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
          title: "Verification Successful!",
          description: `Awesome! You earned ${selectedTask.points} points. ${result.reason}`,
        });
        setIsDialogOpen(false);
        // In a real app, update user points in state/DB here
      } else {
        toast({
          variant: "destructive",
          title: "Verification Failed",
          description: result.reason,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong during verification.",
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Sustainable Tasks</h1>
          <p className="text-muted-foreground mt-1">Complete tasks, submit proof, and earn badges.</p>
        </div>
        <div className="flex gap-2 bg-card p-1 rounded-lg border shadow-sm">
          <Button variant="ghost" size="sm" className="bg-muted">Active</Button>
          <Button variant="ghost" size="sm">Completed</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TASKS.map((task) => (
          <Card key={task.id} className="group overflow-hidden flex flex-col transition-all hover:shadow-md border-primary/10">
            <div className="relative h-40 bg-muted">
              {task.image && (
                <Image 
                  src={task.image} 
                  alt={task.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform" 
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="bg-primary p-2 rounded-lg text-white">
                  <task.icon className="w-5 h-5" />
                </div>
                <h3 className="text-white font-bold text-lg">{task.title}</h3>
              </div>
              <Badge className="absolute top-4 right-4 bg-accent text-white border-none">
                {task.points} Pts
              </Badge>
            </div>
            <CardContent className="pt-4 flex-1">
              <p className="text-muted-foreground text-sm">{task.description}</p>
            </CardContent>
            <CardFooter className="bg-muted/30 pt-4 flex gap-2">
              <Dialog open={isDialogOpen && selectedTask?.id === task.id} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (open) setSelectedTask(task);
                else {
                  setPhoto(null);
                  setDescription("");
                }
              }}>
                <DialogTrigger asChild>
                  <Button className="w-full font-bold" variant="default" onClick={() => setSelectedTask(task)}>
                    Complete Task
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <task.icon className="w-5 h-5 text-primary" />
                      Verify {task.title}
                    </DialogTitle>
                    <DialogDescription>
                      Submit a photo and a brief description of your work. Our AI expert will verify it.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="photo">Proof Photo</Label>
                      <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 bg-muted/50 transition-colors hover:bg-muted cursor-pointer relative">
                        {photo ? (
                          <div className="relative w-full aspect-video rounded-md overflow-hidden">
                            <Image src={photo} alt="Upload preview" fill className="object-cover" />
                            <Button 
                              variant="destructive" 
                              size="icon" 
                              className="absolute top-2 right-2 h-8 w-8 rounded-full"
                              onClick={() => setPhoto(null)}
                            >
                              ×
                            </Button>
                          </div>
                        ) : (
                          <>
                            <Camera className="w-12 h-12 text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground text-center">Click to upload photo evidence</p>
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

                    <div className="space-y-2">
                      <Label htmlFor="desc">What did you do?</Label>
                      <Textarea 
                        id="desc" 
                        placeholder="E.g. I planted a local oak tree in my backyard and secured it with stakes..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>
                  </div>

                  <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button 
                      className="gap-2 font-bold" 
                      onClick={handleSubmit} 
                      disabled={!photo || !description || !!loading}
                    >
                      {loading === task.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                      Submit for Verification
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="bg-primary/5 rounded-xl p-6 border border-primary/10 flex flex-col md:flex-row items-center gap-6">
        <div className="bg-white p-4 rounded-full shadow-sm">
          <AlertCircle className="w-12 h-12 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold font-headline text-primary">Guidelines for Submission</h3>
          <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
            Ensure your photo is clear and matches the description. Honest submissions help maintain a healthy community and contribute to real-world impact. Tasks verified by AI may be audited by moderators.
          </p>
        </div>
      </div>
    </div>
  );
}
