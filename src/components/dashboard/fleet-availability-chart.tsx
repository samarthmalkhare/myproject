'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent } from '@/components/ui/chart';

const data = [
  { name: 'Service', value: 18, fill: 'hsl(var(--primary))' },
  { name: 'Standby', value: 5, fill: 'hsl(var(--accent))' },
  { name: 'IBL/Maint.', value: 2, fill: 'hsl(var(--secondary))' },
];

export function FleetAvailabilityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fleet Availability</CardTitle>
        <CardDescription>Nightly trainset allocation status</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
            <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
