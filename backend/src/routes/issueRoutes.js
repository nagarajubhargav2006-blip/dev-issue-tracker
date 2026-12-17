const express = require('express');
const {
  addComment,
  createIssue,
  deleteIssue,
  getIssue,
  getStatusSummary,
  listIssues,
  updateIssue,
} = require('../controllers/issueController');

const router = express.Router();

router.get('/summary/status', getStatusSummary);
router.route('/').get(listIssues).post(createIssue);
router
  .route('/:id')
  .get(getIssue)
  .put(updateIssue)
  .patch(updateIssue)
  .delete(deleteIssue);
router.post('/:id/comments', addComment);

module.exports = router;
