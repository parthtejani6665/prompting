import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    icon: React.ElementType;
    trend: 'up' | 'down';
    trendValue: string;
    iconColor: string;
    iconBg: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, trend, trendValue, iconColor, iconBg }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
                <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
                <p className="text-2xl font-bold text-gray-800 mb-2">{value}</p>
                <div className="flex items-center gap-2">
                    {trend === 'up' ? (
                        <div className="flex items-center text-[var(--color-primary)] bg-teal-50 px-2 py-0.5 rounded-full">
                            <ArrowUp size={12} strokeWidth={3} />
                            <span className="text-xs font-bold ml-1">{trendValue}</span>
                        </div>
                    ) : (
                        <div className="flex items-center text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                            <ArrowDown size={12} strokeWidth={3} />
                            <span className="text-xs font-bold ml-1">{trendValue}</span>
                        </div>
                    )}
                </div>
            </div>
            <div className={`p-4 rounded-full ${iconBg}`}>
                <Icon size={24} className={iconColor} />
            </div>
        </div>
    );
};

export default StatsCard;
