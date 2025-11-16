import mongoose, { Schema, Document } from 'mongoose';

interface ITranscriptChunk {
  timestamp: number;
  speaker?: string;
  text: string;
  confidence?: number;
}

export interface ITranscript extends Document {
  meetingId: mongoose.Types.ObjectId;
  chunks: ITranscriptChunk[];
  fullText?: string;
  language?: string;
  audioFileUrl?: string;
}

const TranscriptChunkSchema: Schema = new Schema({
  timestamp: { type: Number, required: true }, // seconds from start
  speaker: { type: String },
  text: { type: String, required: true },
  confidence: { type: Number },
});

const TranscriptSchema: Schema = new Schema({
  meetingId: { type: Schema.Types.ObjectId, ref: 'Meeting', required: true, index: true },
  chunks: [TranscriptChunkSchema],
  fullText: { type: String },
  language: { type: String },
  audioFileUrl: { type: String }, // optional, if stored
}, { timestamps: true });

export default mongoose.model<ITranscript>('Transcript', TranscriptSchema);
