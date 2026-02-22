import { ShoppingCart, Bell } from 'lucide-react';

const activities = [
    {
        id: 1,
        title: 'New item sold',
        time: '14 min ago',
        desc: 'Sonar Gabur Purchased Samsung Galaxy s20',
        icon: ShoppingCart,
        iconBg: 'bg-[var(--color-primary)]', // Turquoise
    },
    {
        id: 2,
        title: 'New item sold',
        time: '14 min ago',
        desc: 'Sonar Gabur Purchased Samsung Galaxy s20',
        icon: ShoppingCart,
        iconBg: 'bg-[var(--color-primary)]', // Turquoise
    },
    {
        id: 3,
        title: 'New Notification', // Bell icon usually implies notification
        time: '14 min ago',
        desc: 'Sonar Gabur Purchased Samsung Galaxy s20',
        icon: Bell,
        iconBg: 'bg-[var(--color-secondary-blue)]', // Blue
    },
];

const RecentActivity = () => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activity</h3>

            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 ${activity.iconBg}`}>
                            <activity.icon size={18} />
                        </div>
                        <div>
                            <div className="flex justify-between items-start w-full">
                                <h4 className="text-gray-800 font-semibold text-sm">{activity.title}</h4>
                                <span className="text-gray-400 text-xs ml-4 whitespace-nowrap">{activity.time}</span>
                            </div>
                            <p className="text-gray-500 text-sm mt-1">{activity.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;
