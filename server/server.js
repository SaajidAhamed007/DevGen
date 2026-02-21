import express from 'express';
import cors from 'cors';
import uploadRoute from './routes/upload.route.js';
import scannerRoute from './routes/scanner.route.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/upload', uploadRoute);
app.use('/api/scan', scannerRoute);

app.get('/', (req, res) => {
  res.send('Welcome to the DevGen API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});