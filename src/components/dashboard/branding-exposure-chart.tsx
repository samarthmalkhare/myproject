'use client';

import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent } from '@/components/ui/chart';


const data = [
  { name: 'Exposure Achieved', value: 2750, color: 'hsl(var(--primary))' },
  { name: 'Exposure Remaining', value: 1250, color: 'hsl(var(--accent))' },
];

export function BrandingExposureChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Branding Exposure</CardTitle>
        <CardDescription>Contractual ad exposure hours</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
             <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
