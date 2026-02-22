import { Search, Bell, ChevronDown, Calendar } from 'lucide-react';

const Header = () => {
    return (
        <header className="h-16 bg-white shadow-sm flex items-center justify-between pl-4 pr-8">
            {/* Left Side: Logo ONLY */}
            <div className="flex items-center">
                <h1 className="text-2xl font-bold">
                    <span className="text-[var(--color-primary)]">Flat</span>
                    <span className="text-[var(--color-text-secondary)]">Admin</span>
                </h1>
            </div>

            {/* Center: Combined Products Dropdown + Search Bar */}
            <div className="flex-1 max-w-xl mx-8 flex items-center bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
                {/* Product Dropdown moved inside the search container */}
                <div className="relative border-r border-gray-200">
                    <button className="flex items-center gap-2 px-4 py-2 text-gray-500 font-medium hover:text-[var(--color-primary)] transition-colors text-sm">
                        Product
                        <ChevronDown size={14} />
                    </button>
                </div>

                {/* Search Input */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-4 pr-10 py-2 bg-transparent focus:outline-none text-sm"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                </div>
            </div>

            {/* Right Side: Date, Notification, Profile */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-gray-500 bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
                    <Calendar size={16} />
                    <span className="text-sm font-medium">5 Aug 2020</span>
                </div>

                <button className="relative p-2 text-gray-400 hover:text-[var(--color-primary)] transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-[var(--color-primary)]">
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;