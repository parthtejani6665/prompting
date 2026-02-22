import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 200 },
    { name: 'May', value: 800 },
    { name: 'Aug', value: 765 }, // Specific data point mentioned in prompt
    { name: 'Sep', value: 500 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[var(--color-primary)] text-white p-2 rounded shadow-md text-sm">
                <p className="font-bold">{`${label}, Sale: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

const HitRateChart = () => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">User Hit rate</h3>
            <div className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        {/* Gradient definition for area under curve if needed, but prompt says just "Smoothed Line Chart" */}
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00D9C0" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#00D9C0" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#aaa' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#aaa' }} domain={[0, 1000]} ticks={[0, 250, 500, 750, 1000]} />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#00D9C0', strokeWidth: 1, strokeDasharray: '3 3' }} />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#00D9C0"
                            strokeWidth={3}
                            dot={{ stroke: '#00D9C0', strokeWidth: 2, fill: 'white', r: 4 }}
                            activeDot={{ r: 6, fill: '#00D9C0', stroke: 'white', strokeWidth: 2 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default HitRateChart;
