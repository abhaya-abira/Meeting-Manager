const { expect } = require('chai');
const sinon = require('sinon');
const { getMeetings } = require('../controllers/meetingController');
const Meeting = require('../models/Meeting');

describe('Meeting Controller - getMeetings', () => {
  it('should return meetings sorted by startTime in ascending order', async () => {
    const req = { userId: 'testUserId' };
    const res = {
      json: sinon.spy(),
      status: sinon.stub().returnsThis(),
    };

    const meetingsData = [
      {
        _id: '1',
        title: 'Meeting 2',
        startTime: new Date('2024-01-01T10:00:00Z'),
        userId: 'testUserId',
      },
      {
        _id: '2',
        title: 'Meeting 1',
        startTime: new Date('2024-01-01T09:00:00Z'),
        userId: 'testUserId',
      },
    ];

    const findStub = sinon.stub(Meeting, 'find').withArgs({ userId: 'testUserId' });
    findStub.returns({
      sort: sinon.stub().withArgs({ startTime: 1 }).returns(Promise.resolve([meetingsData[1], meetingsData[0]])),
    });

    await getMeetings(req, res);

    expect(res.json.calledOnce).to.be.true;
    const returnedMeetings = res.json.firstCall.args[0];
    expect(returnedMeetings).to.deep.equal([meetingsData[1], meetingsData[0]]);

    findStub.restore();
  });
});
