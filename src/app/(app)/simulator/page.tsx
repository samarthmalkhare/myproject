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
        <CardContent className="space-y-8">
            <div className="space-y-4">
              <Label htmlFor="availability">Availability Weight</Label>
              <Slider id="availability" defaultValue={[80]} max={100} step={1} />
            </div>
            <div className="space-y-4">
              <Label htmlFor="branding">Branding Weight</Label>
              <Slider id="branding" defaultValue={[60]} max={100} step={1} />
            </div>
            <div className="space-y-4">
              <Label htmlFor="cost">Cost (Shunting/Mileage) Weight</Label>
              <Slider id="cost" defaultValue={[40]} max={100} step={1} />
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
