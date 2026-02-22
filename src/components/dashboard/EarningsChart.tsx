import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { name: 'Mon', value: 300 },
    { name: 'Tue', value: 450 },
    { name: 'Wed', value: 800 },
    { name: 'Thu', value: 600 },
    { name: 'Fri', value: 1000 },
    { name: 'Sat', value: 750 },
    { name: 'Sun', value: 400 },
];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[var(--color-primary)] text-white p-2 rounded shadow-md text-sm font-bold">
                <p>{`Earn $${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

const EarningsChart = () => {
    // Highlight the 6th bar (index 5) as per requirements "hover on sixth bar... change color"
    // Recharts handles hover states, but we can set default colors.
    // Requirement says "when hover change color with turquoise". 
    // Default bars should probably be gray or a secondary color based on the design description implying turquoise is the active/hover state.
    // However, the prompt says "Barchart title is Earning Statistics... Total 7 bars... When I can hover on sixth bar so it can show ... when hover change color with turquoise".
    // I'll make the default color gray and active turquoise.

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Earning Statistics</h3>
            <div className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#aaa' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#aaa' }} domain={[0, 1000]} ticks={[0, 200, 400, 600, 800, 1000]} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40}>
                            {data.map((_, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={index === 5 ? '#00D9C0' : '#E5E7EB'} // Initial highlight for demo or just hover effect?
                                    className="hover:fill-[#00D9C0] transition-colors duration-300"
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default EarningsChart;
