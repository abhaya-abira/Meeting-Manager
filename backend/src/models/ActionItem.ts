import mongoose, { Schema, Document } from 'mongoose';

export interface IActionItem extends Document {
  meetingId: mongoose.Types.ObjectId;
  description: string;
  assignee?: string;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

const ActionItemSchema: Schema = new Schema({
  meetingId: { type: Schema.Types.ObjectId, ref: 'Meeting', required: true, index: true },
  description: { type: String, required: true },
  assignee: { type: String },
  dueDate: { type: Date },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model<IActionItem>('ActionItem', ActionItemSchema);
