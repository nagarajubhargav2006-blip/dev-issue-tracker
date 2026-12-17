const Issue = require('../models/Issue');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const listIssues = async (req, res) => {
  const filters = {};
  const { status, priority, search } = req.query;

  if (typeof status === 'string') {
    filters.status = status;
  }
  if (typeof priority === 'string') {
    filters.priority = priority;
  }
  if (typeof search === 'string' && search.trim()) {
    const expression = new RegExp(escapeRegex(search.trim()), 'i');
    filters.$or = [{ title: expression }, { description: expression }];
  }

  const issues = await Issue.find(filters).sort({ createdAt: -1 });
  res.json(issues);
};

const getStatusSummary = async (req, res) => {
  const counts = await Issue.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const summary = { Open: 0, 'In Progress': 0, Resolved: 0 };

  for (const { _id, count } of counts) {
    summary[_id] = count;
  }

  res.json(summary);
};

const getIssue = async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    return res.status(404).json({ message: 'Issue not found' });
  }
  res.json(issue);
};

const createIssue = async (req, res) => {
  const issue = await Issue.create(req.body);
  res.status(201).json(issue);
};

const updateIssue = async (req, res) => {
  const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!issue) {
    return res.status(404).json({ message: 'Issue not found' });
  }
  res.json(issue);
};

const deleteIssue = async (req, res) => {
  const issue = await Issue.findByIdAndDelete(req.params.id);
  if (!issue) {
    return res.status(404).json({ message: 'Issue not found' });
  }
  res.json({ message: 'Issue deleted' });
};

const addComment = async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    return res.status(404).json({ message: 'Issue not found' });
  }

  issue.comments.push({
    author: req.body.author,
    text: req.body.text,
  });
  await issue.save();
  res.status(201).json(issue);
};

module.exports = {
  addComment,
  createIssue,
  deleteIssue,
  getIssue,
  getStatusSummary,
  listIssues,
  updateIssue,
};
