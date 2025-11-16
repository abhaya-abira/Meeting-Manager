import { useEffect, useState } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';

interface TranscriptChunk {
  text: string;
}

const Transcript = () => {
  const { on } = useWebSocket();
  const [transcript, setTranscript] = useState<TranscriptChunk[]>([]);

  useEffect(() => {
    on('transcription-chunk', (chunk: TranscriptChunk) => {
      setTranscript((prevTranscript) => [...prevTranscript, chunk]);
    });
  }, [on]);

  return (
    <div>
      {transcript.map((chunk, index) => (
        <p key={index}>{chunk.text}</p>
      ))}
    </div>
  );
};

export default Transcript;
