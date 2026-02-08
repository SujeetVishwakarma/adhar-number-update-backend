const express = require('express');
const cors = require('cors');
const path = require('path');

const voterRoutes = require('./routes/voters.routes');

const app = express();

app.use(cors({
  origin: '*'
}));
app.use(express.json());

app.use('/api/voters', voterRoutes);

const angularPath = path.join(
  __dirname,
  'public/adhar-number-update/browser'
);

// ✅ Serve Angular static files
app.use(express.static(angularPath));

// 2️⃣ IMPORTANT: fallback for Angular routes
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(angularPath, 'index.html'));
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
