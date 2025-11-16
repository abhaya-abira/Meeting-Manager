import { Socket } from 'socket.io';

export const handleTranscription = (socket: Socket) => {
  socket.on('transcription-chunk', (data) => {
    console.log('Received transcription chunk:', data);
    // Here we would save the chunk to the database
    // and broadcast it to the frontend
  });

  socket.on('start-transcription', (data) => {
    console.log('Transcription started for meeting:', data.meetingId);
    socket.join(data.meetingId);
  });

  socket.on('stop-transcription', (data) => {
    console.log('Transcription stopped for meeting:', data.meetingId);
    socket.leave(data.meetingId);
  });
};
