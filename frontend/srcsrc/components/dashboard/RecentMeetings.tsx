interface Meeting {
  id: string;
  title: string;
  date: string;
  duration: string;
  attendees: number;
  status: 'Completed' | 'Processing';
}

const meetings: Meeting[] = [
  { id: '1', title: 'Q3 Product Strategy Sync', date: 'October 26, 2023', duration: '45:12', attendees: 8, status: 'Completed' },
  { id: '2', title: 'Marketing Campaign Kickoff', date: 'October 25, 2023', duration: '30:45', attendees: 5, status: 'Processing' },
];

const RecentMeetings = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Recent Meetings</h2>
      <div>
        {meetings.map((meeting) => (
          <div key={meeting.id} className="flex items-center justify-between py-4 border-b">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-200 rounded-lg mr-4"></div>
              <div>
                <p className="font-semibold">{meeting.title}</p>
                <p className="text-sm text-gray-500">{meeting.date}</p>
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-4">{meeting.duration}</span>
              <span className="mr-4">{meeting.attendees} attendees</span>
              <span className={`px-2 py-1 rounded-full text-xs ${meeting.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {meeting.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentMeetings;
