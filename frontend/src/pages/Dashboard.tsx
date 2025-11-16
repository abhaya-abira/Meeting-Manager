import StatsOverview from '../components/dashboard/StatsOverview';
import RecentMeetings from '../components/dashboard/RecentMeetings';
import UpcomingSchedule from '../components/dashboard/UpcomingSchedule';

const Dashboard = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Good morning, Alex</h1>
          <p className="text-gray-500">Here's a summary of your meeting activity.</p>
        </div>
        <div>
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg mr-2 hover:bg-gray-50">
            Schedule Meeting
          </button>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
            Start New Recording
          </button>
        </div>
      </div>
      <StatsOverview />
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentMeetings />
        </div>
        <div>
          <UpcomingSchedule />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
