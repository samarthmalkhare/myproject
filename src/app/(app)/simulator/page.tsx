import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Play } from "lucide-react";

export default function SimulatorPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Conflict & What-if Simulator</h1>
        <p className="text-muted-foreground">
          Adjust weights and run a new optimization to compare outcomes.
        </p>
      </div>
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
            <Button>
              <Play className="mr-2 h-4 w-4"/>
              Run New Optimization
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
