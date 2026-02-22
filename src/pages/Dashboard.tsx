import { Coins, FileText, Users, LayoutGrid } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import EarningsChart from '../components/dashboard/EarningsChart';
import SalesTargetChart from '../components/dashboard/SalesTargetChart';
import CustomerChart from '../components/dashboard/CustomerChart';
import HitRateChart from '../components/dashboard/HitRateChart';
import RecentActivity from '../components/dashboard/RecentActivity';

const Dashboard = () => {
    return (
        <div className="p-8 bg-[var(--color-bg-main)] min-h-screen">
            {/* Top Row: Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Total Sales"
                    value="$76,96,432"
                    icon={Coins}
                    trend="up"
                    trendValue="Last 30 days"
                    iconColor="text-yellow-500"
                    iconBg="bg-yellow-50"
                />
                <StatsCard
                    title="Total Order"
                    value="1645"
                    icon={FileText}
                    trend="up"
                    trendValue="Last 30 days"
                    iconColor="text-purple-500"
                    iconBg="bg-purple-50"
                />
                <StatsCard
                    title="Total Customer"
                    value="14,634"
                    icon={Users}
                    trend="down"
                    trendValue="Last 30 days"
                    iconColor="text-purple-600"
                    iconBg="bg-purple-50"
                />
                <StatsCard
                    title="Total Products"
                    value="254"
                    icon={LayoutGrid}
                    trend="up"
                    trendValue="Last 30 days"
                    iconColor="text-[var(--color-primary)]"
                    iconBg="bg-teal-50"
                />
            </div>

            {/* Middle Row: Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-1 h-80">
                    <EarningsChart />
                </div>
                <div className="lg:col-span-1 h-80">
                    <SalesTargetChart />
                </div>
                <div className="lg:col-span-1 h-80">
                    <CustomerChart />
                </div>
            </div>

            {/* Bottom Row: Charts & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-96">
                    <HitRateChart />
                </div>
                <div className="lg:col-span-1 h-96">
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
