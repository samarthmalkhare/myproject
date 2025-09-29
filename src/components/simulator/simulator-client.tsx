"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Play } from "lucide-react";
import { trainsets } from "@/lib/data";
import type { Trainset } from "@/types";
import { InductionListClient } from "../induction-list/induction-list-client";

export function SimulatorClient() {
    const [optimizationResult, setOptimizationResult] = useState<Trainset[] | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleRunOptimization = () => {
        // Simulate a new optimization run by shuffling the data for demonstration
        const shuffledData = [...trainsets].sort(() => Math.random() - 0.5);
        const rankedData = shuffledData.map((item, index) => ({
            ...item,
            rank: index + 1,
        }));
        setOptimizationResult(rankedData);
        setIsDialogOpen(true); // Open the dialog
    };

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                <CardTitle>Objective Weights</CardTitle>
                <CardDescription>Change the importance of different factors in the optimization.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 pt-6">
                    <div className="space-y-4">
                        <Label htmlFor="fitness-certificates">Fitness Certificates Weight</Label>
                        <Slider id="fitness-certificates" defaultValue={[85]} max={100} step={1} />
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="job-card-status">Job-Card Status Weight</Label>
                        <Slider id="job-card-status" defaultValue={[75]} max={100} step={1} />
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="branding-priorities">Branding Priorities Weight</Label>
                        <Slider id="branding-priorities" defaultValue={[65]} max={100} step={1} />
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="mileage-balancing">Mileage Balancing Weight</Label>
                        <Slider id="mileage-balancing" defaultValue={[55]} max={100} step={1} />
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="cleaning-slots">Cleaning & Detailing Slots Weight</Label>
                        <Slider id="cleaning-slots" defaultValue={[45]} max={100} step={1} />
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="stabling-geometry">Stabling Geometry Weight</Label>
                        <Slider id="stabling-geometry" defaultValue={[35]} max={100} step={1} />
                    </div>
                    <Button onClick={handleRunOptimization}>
                        <Play className="mr-2 h-4 w-4"/>
                        Run New Optimization
                    </Button>
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>New Optimization Result</DialogTitle>
                  <CardDescription>This is the result of the new optimization based on the weights you set.</CardDescription>
                </DialogHeader>
                {optimizationResult && (
                  <div className="mt-4">
                    <InductionListClient initialData={optimizationResult} />
                  </div>
                )}
              </DialogContent>
            </Dialog>
        </div>
    );
}
