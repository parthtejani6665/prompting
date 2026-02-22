import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { name: 'Dhaka (24,435)', value: 24435, color: '#0088FE' }, // Blue
    { name: 'Chittagong (28,9850)', value: 289850, color: '#06b6d4' }, // Cyan (using Tailwind cyan-500 approx)
    { name: 'Sylhet (26,865)', value: 26865, color: '#8884d8' }, // Purple
    { name: 'Laxmipur (30,749)', value: 30749, color: '#00D9C0' }, // Turquoise
];

const CustomerChart = () => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-800">All Customers</h3>
            </div>
            <span className="text-gray-800 font-bold">21,95,230</span>
            <div className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 0, bottom: 10 }} barSize={15}>
                        <XAxis type="number" hide />
                        <YAxis
                            dataKey="name"
                            type="category"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#666', fontWeight: 500 }}
                            width={100}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CustomerChart;
