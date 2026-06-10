# 🎬 NETFLIX CLONE WITH AI RECOMMENDATIONS
### Powered by Neural Collaborative Filtering

---

## 📦 APA YANG ANDA DAPAT

Project ini adalah **Netflix Clone LENGKAP** dengan fitur:

### ✨ Features:
1. **🎨 Netflix-Style UI** - Tampilan persis seperti Netflix asli
2. **🤖 AI Recommendations** - Menggunakan model TensorFlow Anda (NCF)
3. **👆 Click Tracking Algorithm** - Rekomendasi berdasarkan klik user
4. **🔐 Authentication** - Login & Register system
5. **🎯 Personalized Homepage** - Homepage berbeda per user
6. **🔍 Search** - Cari film dengan mudah
7. **📊 Multiple Categories** - Trending, Top Rated, Action, dll
8. **📱 Responsive Design** - Works on mobile, tablet, desktop
9. **⚡ Real-time Analytics** - Track user behavior

---

## 📁 STRUKTUR PROJECT

```
netflix-clone/
│
├── backend/                    # Node.js + Express API
│   ├── config/                 # Database config
│   ├── controllers/            # Business logic
│   ├── models/                 # Sequelize models
│   ├── routes/                 # API routes
│   ├── middleware/             # Auth middleware
│   ├── ml_models/              # ⚠️ TARUH MODEL ANDA DI SINI
│   ├── python_scripts/         # ML prediction script
│   └── server.js               # Main server file
│
├── frontend/                   # React Application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── context/            # React context
│   │   ├── hooks/              # Custom hooks
│   │   └── styles/             # CSS files
│   └── package.json
│
├── database/                   # SQL files
│   ├── schema.sql              # Database structure
│   └── seed.sql                # Sample data
│
├── COMPLETE_GUIDE.md           # Panduan lengkap
├── FRONTEND_CODE_PART1.md      # Frontend code (services, context, hooks)
├── FRONTEND_CODE_PART2.md      # Frontend code (pages & components)
└── FRONTEND_CODE_PART3.md      # Frontend code (styles & setup)
```

---

## 🚀 QUICK START (5 LANGKAH)

### Langkah 1: Save Model dari Jupyter Notebook Anda

Buka notebook Anda dan **tambahkan di akhir**:

```python
# === SAVE MODEL & ENCODERS ===
import pickle

# Save Keras model
model.save('movie_recommendation_model.h5')

# Save encoders
with open('user_encoder.pkl', 'wb') as f:
    pickle.dump(user_enc, f)
    
with open('movie_encoder.pkl', 'wb') as f:
    pickle.dump(movie_enc, f)

# Save movie data
movies.to_csv('movies_data.csv', index=False)

print("✅ Model saved successfully!")
```

**Download 4 file ini** dan taruh di `backend/ml_models/`:
- movie_recommendation_model.h5
- user_encoder.pkl
- movie_encoder.pkl
- movies_data.csv

---

### Langkah 2: Setup Database

```bash
# Install MySQL (jika belum)
# Windows: Download dari mysql.com
# Mac: brew install mysql
# Linux: sudo apt install mysql-server

# Login ke MySQL
mysql -u root -p

# Jalankan schema dan seed
source database/schema.sql
source database/seed.sql
```

---

### Langkah 3: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Edit .env file (sesuaikan dengan MySQL Anda)
nano .env

# Isi:
# DB_USER=root
# DB_PASSWORD=your_mysql_password
# DB_NAME=netflix_clone

# Run server
npm run dev
```

Backend akan jalan di: **http://localhost:5000**

---

### Langkah 4: Setup Frontend

**Buat semua file frontend:**

Lihat file:
- `FRONTEND_CODE_PART1.md` - Copy file 1-8 (services, context, hooks)
- `FRONTEND_CODE_PART2.md` - Copy file 9-20 (components & pages)
- `FRONTEND_CODE_PART3.md` - Copy file 21-30 (styles)

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend akan jalan di: **http://localhost:3000**

---

### Langkah 5: Test Application

1. Buka **http://localhost:3000**
2. Register akun baru
3. Login
4. Lihat homepage dengan recommendations
5. Click beberapa movie
6. Lihat "My List" - akan ada rekomendasi based on clicks!

---

## 📖 DOKUMENTASI LENGKAP

### File yang Harus Anda Baca:

1. **COMPLETE_GUIDE.md** - Panduan instalasi lengkap
2. **FRONTEND_CODE_PART1.md** - Kode frontend (core files)
3. **FRONTEND_CODE_PART2.md** - Kode frontend (pages & components)
4. **FRONTEND_CODE_PART3.md** - Kode frontend (styles & final setup)

---

## 🔧 TECHNOLOGY STACK

### Backend:
- **Node.js** + **Express.js** - RESTful API
- **MySQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **Python** - ML model inference
- **TensorFlow/Keras** - Load trained model

### Frontend:
- **React 18** - UI Framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP Client
- **React Icons** - Icons

### Machine Learning:
- **Neural Collaborative Filtering** - Dari model Anda
- **Click-based Algorithm** - User behavior tracking
- **Hybrid Recommendation** - Kombinasi AI + Clicks

---

## 🎯 API ENDPOINTS

### Auth:
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get user profile

### Movies:
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get detail
- `GET /api/movies/category/:category` - By category
- `GET /api/movies/search/:query` - Search

### Click Tracking:
- `POST /api/clicks` - Track click
- `GET /api/clicks/history` - Click history
- `GET /api/clicks/top` - Most clicked
- `GET /api/clicks/recommendations` - Click-based recs
- `GET /api/clicks/analytics` - Analytics

### AI Recommendations:
- `GET /api/recommendations/ai` - AI recommendations
- `GET /api/recommendations/hybrid` - Hybrid recs
- `GET /api/recommendations/homepage` - Personalized home

---

## 🎨 CUSTOMIZATION

### Ganti Warna:
Edit `frontend/src/styles/global.css`:
```css
:root {
  --netflix-red: #E50914;  /* Your color */
}
```

### Tambah Category:
1. Tambah di `database/seed.sql`
2. Otomatis muncul di Browse page

### Ubah Jumlah Recommendations:
Edit di pages:
```jsx
const recs = await clickService.getAIRecommendations(20); // default: 10
```

---

## 🐛 TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Cannot connect to database | Check `.env` MySQL credentials |
| Model file not found | Ensure files are in `backend/ml_models/` |
| Token expired | Login again (token expires after 7 days) |
| CORS error | Check `CLIENT_URL` in `backend/.env` |
| Python not found | Install Python 3.x and set `PYTHON_PATH` in `.env` |

---

## 📊 DATABASE SCHEMA

Sudah tersedia di `database/schema.sql`:

- **users** - User accounts
- **movies** - Movie catalog
- **clicks** - Click tracking
- **ratings** - User ratings
- **my_list** - Favorite list
- **watch_history** - View tracking
- **recommendation_cache** - Cache recommendations

---

## 🚀 DEPLOYMENT

### Frontend (Vercel/Netlify):
```bash
cd frontend
npm run build
# Upload 'dist' folder
```

### Backend (Railway/Heroku):
```bash
# Tambah Procfile
echo "web: node server.js" > Procfile
git push heroku main
```

### Database:
- **Production:** AWS RDS, DigitalOcean Managed MySQL
- **Development:** Local MySQL

---

## 📝 WHAT'S INCLUDED

### Backend Files (21 files):
✅ Database schema & seed data
✅ User, Movie, Click, Rating models
✅ Auth, Movie, Click, Recommendation controllers
✅ Complete API routes
✅ JWT authentication middleware
✅ Python ML integration script
✅ Server configuration

### Frontend Files (30 files - documented):
📄 All service files (API, auth, movies, clicks)
📄 AuthContext with hooks
📄 All pages (Home, Login, Register, Browse, Search, MyList)
📄 All components (Navbar, Hero, MovieRow, MovieCard, etc.)
📄 Complete Netflix-style CSS

### Documentation:
📖 Complete guide
📖 Frontend code documentation (3 parts)
📖 Setup instructions
📖 API documentation

---

## 🎯 NEXT STEPS

1. ✅ Save model dari notebook → Copy ke `backend/ml_models/`
2. ✅ Setup MySQL database
3. ✅ Install & run backend
4. ✅ Create frontend files dari dokumentasi
5. ✅ Install & run frontend
6. 🎉 ENJOY YOUR NETFLIX CLONE!

---

## 📞 SUPPORT

Jika ada masalah:
1. Check semua file sudah tercopy dengan benar
2. Pastikan MySQL running
3. Pastikan model files ada di `backend/ml_models/`
4. Check console untuk error messages

---

## 🏆 FITUR UNGGULAN

### 1. AI-Powered Recommendations
Model NCF Anda akan memberikan rekomendasi personal untuk setiap user

### 2. Click Tracking
Setiap kali user klik movie, otomatis tersimpan dan mempengaruhi rekomendasi

### 3. Hybrid Algorithm
Kombinasi AI model + click behavior untuk hasil terbaik

### 4. Real-time Updates
Homepage berubah sesuai behavior user

### 5. Beautiful UI
Tampilan persis seperti Netflix asli

---

## 🎉 SELAMAT!

Anda sekarang punya **Netflix Clone LENGKAP** dengan:
- ✅ Beautiful UI seperti Netflix
- ✅ AI Recommendations dari model Anda
- ✅ Click tracking algorithm
- ✅ Full authentication system
- ✅ Multiple categories
- ✅ Search functionality
- ✅ Personalized experience
- ✅ Production-ready code

**Time to build something AMAZING! 🚀**

---

## 📦 FILE DOWNLOADS

Semua file sudah di-compress dalam:
**`netflix-clone-complete.tar.gz`**

Extract dengan:
```bash
tar -xzf netflix-clone-complete.tar.gz
```

---

**Made with ❤️ for your Netflix Clone Project**
**Powered by AI & Modern Web Technologies**
