import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Transcript from '../components/meetings/Transcript';
import ActionItems from '../components/meetings/ActionItems';
import { getSummary, getActionItems as fetchActionItems } from '../services/api';

const Summary = ({ summary }: { summary: string }) => {
  return <p>{summary}</p>;
};

const MeetingDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [summary, setSummary] = useState('');
  const [actionItems, setActionItems] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMeetingData = async () => {
      try {
        if (id) {
          const summaryData = await getSummary(id);
          const actionItemsData = await fetchActionItems(id);
          setSummary(summaryData);
          setActionItems(actionItemsData);
        }
      } catch (error) {
        console.error('Error fetching meeting data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeetingData();
  }, [id]);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Q3 Product Strategy Sync</h1>
        <p className="text-gray-500">October 26, 2023</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Transcript</h2>
          <Transcript />
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Summary</h2>
            {isLoading ? <p>Loading summary...</p> : <Summary summary={summary} />}
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Action Items</h2>
            {isLoading ? <p>Loading action items...</p> : <ActionItems items={actionItems} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingDetailPage;
