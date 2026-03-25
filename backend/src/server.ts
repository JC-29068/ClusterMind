app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://clustermind-ix300ua1t-jc-29068s-projects.vercel.app',
    'https://clustermind.vercel.app'
  ]
}));
```

**3 — Add env variable in Vercel**
- Go to your Vercel project → **Settings** → **Environment Variables**
- Add this:
```
Name:  VITE_API_URL
Value: https://backend-production-da49.up.railway.app/api