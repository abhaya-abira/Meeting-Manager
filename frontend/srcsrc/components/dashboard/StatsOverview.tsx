interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType }) => {
  const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-gray-500">{title}</p>
      <p className="text-3xl font-bold my-2">{value}</p>
      <p className={changeColor}>{change}</p>
    </div>
  );
};

const StatsOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <StatCard title="Total Meetings" value="128" change="+5% this month" changeType="increase" />
      <StatCard title="Hours Recorded" value="96.5" change="+2% this month" changeType="increase" />
      <StatCard title="Action Items Pending" value="12" change="-10% this month" changeType="decrease" />
      <StatCard title="Meetings This Week" value="4" change="+1 from last week" changeType="increase" />
    </div>
  );
};

export default StatsOverview;
