import { Router } from 'express';
import { summarizeMeeting, getActionItems } from '../controllers/aiController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.post('/summarize/:meetingId', summarizeMeeting);
router.post('/extract-actions/:meetingId', getActionItems);

export default router;
