import mongoose, { Schema, Document } from 'mongoose';

export interface IMeeting extends Document {
  title: string;
  meetUrl?: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  userId: mongoose.Types.ObjectId;
  status: 'in_progress' | 'completed' | 'processing';
  attendees?: string[];
  summary?: string;
  keyPoints?: string[];
}

const MeetingSchema: Schema = new Schema({
  title: { type: String, required: true },
  meetUrl: { type: String },
  startTime: { type: Date, required: true, index: true },
  endTime: { type: Date },
  duration: { type: Number }, // in minutes
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['in_progress', 'completed', 'processing'], default: 'in_progress' },
  attendees: { type: [String] },
  summary: { type: String },
  keyPoints: { type: [String] },
}, { timestamps: true });

export default mongoose.model<IMeeting>('Meeting', MeetingSchema);
