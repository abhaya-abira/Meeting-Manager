import { Request, Response } from 'express';
import Meeting from '../models/Meeting';

interface AuthRequest extends Request {
  userId?: string;
}

export const getMeetings = async (req: AuthRequest, res: Response) => {
  try {
    const meetings = await Meeting.find({ userId: req.userId }).sort({ startTime: 1 });
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching meetings', error });
  }
};

export const getMeetingById = async (req: AuthRequest, res: Response) => {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, userId: req.userId });
    if (!meeting) {
      return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching meeting', error });
  }
};

export const createMeeting = async (req: AuthRequest, res: Response) => {
  try {
    const { title, startTime } = req.body;
    const meeting = new Meeting({
      title,
      startTime,
      userId: req.userId,
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Error creating meeting', error });
  }
};

export const updateMeeting = async (req: AuthRequest, res: Response) => {
  try {
    const meeting = await Meeting.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!meeting) {
      return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Error updating meeting', error });
  }
};

export const deleteMeeting = async (req: AuthRequest, res: Response) => {
  try {
    const meeting = await Meeting.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!meeting) {
      return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json({ message: 'Meeting deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting meeting', error });
  }
};
