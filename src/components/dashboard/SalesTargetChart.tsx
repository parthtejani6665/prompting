import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ArrowDown, ArrowUp } from 'lucide-react';

const dataMonthly = [
    { name: 'Achieved', value: 70 },
    { name: 'Remaining', value: 30 },
];

const dataDaily = [
    { name: 'Achieved', value: 55 },
    { name: 'Remaining', value: 45 },
];

// Exact hex codes from your target screenshot
const COLORS_MONTHLY = ['#14D8BC', '#F2F2F2']; 
const COLORS_DAILY = ['#4E5D6C', '#F2F2F2'];   

const SalesTargetChart = () => {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
            {/* Header */}
            <div className="p-6 pb-0">
                <h3 className="text-xl font-bold text-[#1F2937]">Sales Target</h3>
            </div>

            {/* Chart Area */}
            <div className="flex-1 flex flex-col items-center justify-center pt-2">
                <div className="w-full h-[200px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            {/* Monthly (Outer) Ring */}
                            <Pie
                                data={dataMonthly}
                                innerRadius={70}
                                outerRadius={85}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={10}
                            >
                                {dataMonthly.map((_, index) => (
                                    <Cell key={`cell-m-${index}`} fill={COLORS_MONTHLY[index]} />
                                ))}
                            </Pie>
                            {/* Daily (Inner) Ring */}
                            <Pie
                                data={dataDaily}
                                innerRadius={48}
                                outerRadius={63}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={10}
                            >
                                {dataDaily.map((_, index) => (
                                    <Cell key={`cell-d-${index}`} fill={COLORS_DAILY[index]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend - Rounded rectangle style */}
                <div className="flex justify-center gap-6 mt-4 mb-6">
                    <div className="flex items-center gap-2">
                        <span className="w-4 h-2 rounded-full bg-[#4E5D6C]"></span>
                        <span className="text-sm font-semibold text-gray-500">Daily Target</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-4 h-2 rounded-full bg-[#14D8BC]"></span>
                        <span className="text-sm font-semibold text-gray-500">Monthly Target</span>
                    </div>
                </div>
            </div>

            {/* Bottom Stats - Matching the shaded footer look */}
            <div className="grid grid-cols-2 border-t border-gray-100 bg-[#F9FAFB]">
                <div className="flex flex-col items-center py-5 border-r border-gray-100">
                    <div className="flex items-center gap-1">
                        <ArrowDown size={18} className="text-red-500" />
                        <span className="text-xl font-bold text-[#374151]">1,960</span>
                    </div>
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">Daily Target</span>
                </div>
                <div className="flex flex-col items-center py-5">
                    <div className="flex items-center gap-1">
                        <ArrowUp size={18} className="text-[#14D8BC]" />
                        <span className="text-xl font-bold text-[#374151]">1,45,00</span>
                    </div>
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">Monthly Target</span>
                </div>
            </div>
        </div>
    );
};

export default SalesTargetChart;