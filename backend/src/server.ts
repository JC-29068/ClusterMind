import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { readDB, writeDB } from './db';

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'clustermind-local-secret-key-mvp';

// Middleware
const auth = async (req: any, res: any, next: any) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) throw new Error();
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
    req.userId = decoded.id;
    next();
  } catch (e) {
    res.status(401).send({ error: 'Please authenticate.' });
  }
};

// --- AUTH ROUTES ---
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, name } = req.body;
  const users = await readDB<any>('users.json');
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email exists' });
  
  const hashedPassword = await bcrypt.hash(password, 8);
  const newUser = { id: uuidv4(), email, name: name || 'User', password: hashedPassword };
  await writeDB('users.json', [...users, newUser]);
  
  const token = jwt.sign({ id: newUser.id }, JWT_SECRET);
  res.status(201).json({ user: { id: newUser.id, email, name: newUser.name }, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const users = await readDB<any>('users.json');
  const user = users.find(u => u.email === email);
  
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user.id }, JWT_SECRET);
  res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
});

app.get('/api/auth/me', auth, async (req: any, res) => {
  const users = await readDB<any>('users.json');
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: { id: user.id, email: user.email, name: user.name } });
});

// --- EVENTS ROUTES ---
app.get('/api/events', auth, async (req: any, res) => {
  const events = await readDB<any>('events.json');
  res.json(events.filter(e => e.userId === req.userId).sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
});

app.post('/api/events', auth, async (req: any, res) => {
  const events = await readDB<any>('events.json');
  const newEvent = { ...req.body, id: uuidv4(), userId: req.userId, timestamp: new Date().toISOString() };
  await writeDB('events.json', [...events, newEvent]);
  res.status(201).json(newEvent);
});

app.delete('/api/events/:id', auth, async (req: any, res) => {
  const events = await readDB<any>('events.json');
  await writeDB('events.json', events.filter(e => e.id !== req.params.id || e.userId !== req.userId));
  res.json({ success: true });
});

// --- CLUSTERS & INSIGHTS ROUTES ---
app.get('/api/clusters', auth, async (req: any, res) => {
  const clusters = await readDB<any>('clusters.json');
  res.json(clusters.filter(c => c.userId === req.userId));
});

app.get('/api/clusters/:id', auth, async (req: any, res) => {
  const clusters = await readDB<any>('clusters.json');
  const cluster = clusters.find(c => c.id === req.params.id && c.userId === req.userId);
  if (!cluster) return res.status(404).json({ error: 'Not found' });
  res.json(cluster);
});

app.get('/api/insights', auth, async (req: any, res) => {
  const insights = await readDB<any>('insights.json');
  res.json(insights.filter(i => i.userId === req.userId));
});

// --- DATA MANAGEMENT ---
app.post('/api/data/load-demo', auth, async (req: any, res) => {
  const userId = req.userId;
  
  // Demo Clusters
  const demoClusters = [
    { id: uuidv4(), userId, name: 'Deep Focus', frequency: '5 times/week', avgDuration: '90 mins', timeRange: '9 AM - 11 AM', description: 'Low social app usage, consistent physical rest.', color: 'bg-blue-500', traits: ['Productivity', 'Sitting', 'Home/Work'] },
    { id: uuidv4(), userId, name: 'Social Commute', frequency: '10 times/week', avgDuration: '45 mins', timeRange: '8 AM & 5 PM', description: 'High movement, messaging apps active.', color: 'bg-purple-500', traits: ['Messaging', 'Moving', 'Commute'] },
    { id: uuidv4(), userId, name: 'Late Night Scroll', frequency: '4 times/week', avgDuration: '60 mins', timeRange: '11 PM - 12 AM', description: 'Entertainment apps, resting state.', color: 'bg-slate-700', traits: ['Entertainment', 'Resting', 'Home'] }
  ];
  
  // Demo Insights
  const demoInsights = [
    { id: uuidv4(), userId, type: 'daily', title: 'Strongest Mode', description: 'Your "Deep Focus" mode is highly consistent.', details: 'It occurs almost exclusively on weekdays between 9 AM and 11 AM.', color: 'emerald' },
    { id: uuidv4(), userId, type: 'alert', title: 'Pattern Shift Detected', description: 'Late night scrolling is increasing.', details: 'Over the past 4 days, your "Late Night Scroll" cluster duration has increased by 25%.', color: 'rose' }
  ];

  const clusters = await readDB<any>('clusters.json');
  const insights = await readDB<any>('insights.json');
  
  await writeDB('clusters.json', [...clusters.filter(c => c.userId !== userId), ...demoClusters]);
  await writeDB('insights.json', [...insights.filter(i => i.userId !== userId), ...demoInsights]);
  
  res.json({ success: true });
});

app.post('/api/data/reset', auth, async (req: any, res) => {
  const userId = req.userId;
  const events = await readDB<any>('events.json');
  const clusters = await readDB<any>('clusters.json');
  const insights = await readDB<any>('insights.json');
  
  await writeDB('events.json', events.filter(e => e.userId !== userId));
  await writeDB('clusters.json', clusters.filter(c => c.userId !== userId));
  await writeDB('insights.json', insights.filter(i => i.userId !== userId));
  
  res.json({ success: true });
});

// Changed port from 3001 to 3005 to avoid EADDRINUSE conflicts
const PORT = process.env.PORT || 3005;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
