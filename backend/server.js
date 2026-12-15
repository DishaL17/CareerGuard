import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './db.js'
import Scan from './models/Scan.js'

const app = express()
app.use(cors())
app.use(express.json())

const RULES = [
  [/registration fee/gi, 'Asks for payment'],
  [/no interview( required)?/gi, 'No screening'],
  [/urgent(ly)?|apply today/gi, 'Pressure tactic'],
  [/[\w.+-]+@(gmail|yahoo|outlook)\.com/gi, 'Free email address'],
]

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.post('/api/scan', async (req, res) => {
  const { text } = req.body
  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' })
  }

  const flags = RULES.flatMap(([regex, reason]) =>
    [...text.matchAll(regex)].map((m) => ({
      start: m.index,
      end: m.index + m[0].length,
      reason,
      severity: 'high',
    })),
  ).sort((a, b) => a.start - b.start)

  const score = Math.min(flags.length * 25, 100)
  const scan = await Scan.create({ text, score, flags })

  res.status(201).json({ id: scan._id, score, flags })
})

app.get('/api/scans', async (req, res) => {
  const scans = await Scan.find()
    .sort({ createdAt: -1 })
    .limit(20)
    .select('score createdAt')
  res.json(scans)
})

const PORT = process.env.PORT || 8000

connectDB()
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Database connection failed:', err.message)
    process.exit(1)
  })