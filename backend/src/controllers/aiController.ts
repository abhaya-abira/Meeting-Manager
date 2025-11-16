import { Request, Response } from 'express';
import { generateSummary } from '../services/aiSummaryService';
import { extractActionItems } from '../services/actionItemExtractor';
import Transcript from '../models/Transcript';
import Meeting from '../models/Meeting';

interface AuthRequest extends Request {
  userId?: string;
}

export const summarizeMeeting = async (req: AuthRequest, res: Response) => {
  try {
    const transcript = await Transcript.findOne({ meetingId: req.params.meetingId });
    if (!transcript || !transcript.fullText) {
      return res.status(404).json({ message: 'Transcript not found' });
    }
    const summary = await generateSummary(transcript.fullText);
    await Meeting.findByIdAndUpdate(req.params.meetingId, { summary });
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ message: 'Error summarizing meeting', error });
  }
};

export const getActionItems = async (req: AuthRequest, res: Response) => {
  try {
    const transcript = await Transcript.findOne({ meetingId: req.params.meetingId });
    if (!transcript || !transcript.fullText) {
      return res.status(404).json({ message: 'Transcript not found' });
    }
    const actionItems = await extractActionItems(transcript.fullText);
    // Here we would save the action items to the database
    res.json({ actionItems });
  } catch (error) {
    res.status(500).json({ message: 'Error extracting action items', error });
  }
};
