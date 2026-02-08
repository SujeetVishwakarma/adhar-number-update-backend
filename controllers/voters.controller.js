const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/voters.json');

// 📥 GET voters
exports.getVoters = (req, res) => {
  const data = fs.readFileSync(filePath, 'utf-8');
  res.json(JSON.parse(data || '[]'));
};

// ➕ ADD voter
exports.addVoter = (req, res) => {
  const newVoter = req.body;

  const data = fs.readFileSync(filePath, 'utf-8');
  const voters = JSON.parse(data || '[]');

  voters.push({
    ...newVoter,
    id: Date.now()
  });

  fs.writeFileSync(filePath, JSON.stringify(voters, null, 2));
  res.status(201).json({ message: 'Voter added successfully' });
};
