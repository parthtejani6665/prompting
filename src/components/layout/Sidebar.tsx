import { LayoutDashboard, ShoppingBag, List, Users, DollarSign, Ticket, Settings } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, active: true },
        { name: 'Product', icon: ShoppingBag, hasDropdown: true },
        { name: 'Category', icon: List },
        { name: 'Customers', icon: Users },
        { name: 'Sells', icon: DollarSign },
        { name: 'Coupons', icon: Ticket },
        { name: 'Settings', icon: Settings },
    ];

    return (
        <div className="w-64 h-full bg-white border-r border-gray-200">
            <nav className="flex-1 px-4 py-4 space-y-2 mt-4">
                {navItems.map((item) => (
                    <div
                        key={item.name}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${item.active
                            ? 'bg-[#00D9C0] text-white shadow-md'
                            : 'text-gray-500 hover:bg-gray-100'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.name}</span>
                        {item.hasDropdown && (
                            <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        )}
                    </div>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
