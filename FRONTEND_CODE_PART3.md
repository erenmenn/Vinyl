# 🎬 NETFLIX CLONE - FRONTEND CODE PART 3 (Final Styles & Setup)

## 🎨 REMAINING CSS FILES

### ======== FILE 26: src/styles/auth.css ========

```css
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.auth-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('https://assets.nflxext.com/ffe/siteui/vlv3/styles/imgs/netflix-bg.jpg') center/cover;
  filter: brightness(0.4);
}

.auth-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 450px;
  padding: 60px 70px;
  background-color: rgba(0,0,0,0.75);
  border-radius: 4px;
}

.auth-logo {
  text-align: center;
  color: var(--netflix-red);
  font-size: 40px;
  margin-bottom: 30px;
  font-weight: bold;
}

.auth-form h2 {
  font-size: 32px;
  margin-bottom: 30px;
}

.auth-form input {
  width: 100%;
  padding: 16px 20px;
  margin-bottom: 16px;
  background-color: #333;
  border: none;
  border-radius: 4px;
  color: white;
  font-size: 16px;
}

.auth-form input:focus {
  outline: none;
  background-color: #454545;
}

.auth-form button {
  width: 100%;
  padding: 16px;
  background-color: var(--netflix-red);
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-radius: 4px;
  margin-top: 20px;
  transition: background-color 0.3s;
}

.auth-form button:hover:not(:disabled) {
  background-color: #f40612;
}

.auth-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  background-color: #e87c03;
  color: white;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 16px;
  font-size: 14px;
}

.auth-footer {
  margin-top: 20px;
  color: var(--netflix-gray);
  font-size: 14px;
}

.auth-footer a {
  color: white;
  text-decoration: underline;
}

.auth-footer a:hover {
  text-decoration: none;
}
```

---

### ======== FILE 27: src/styles/pages.css ========

```css
.browse-page,
.my-list-page {
  padding-top: 80px;
  min-height: 100vh;
}

.browse-content,
.my-list-content {
  padding: 40px 0;
}

.browse-content h1,
.my-list-content h1 {
  font-size: 36px;
  margin-bottom: 30px;
  padding: 0 50px;
}

.rows-container {
  margin-top: -100px;
  position: relative;
  z-index: 10;
}

.empty-list {
  text-align: center;
  padding: 100px 20px;
  color: var(--netflix-gray);
  font-size: 18px;
}
```

---

### ======== FILE 28: src/styles/search.css ========

```css
.search-page {
  min-height: 100vh;
  padding-top: 100px;
}

.search-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 50px;
}

.search-form {
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
}

.search-form input {
  flex: 1;
  padding: 16px 20px;
  background-color: #333;
  border: 1px solid #555;
  border-radius: 4px;
  color: white;
  font-size: 16px;
}

.search-form input:focus {
  outline: none;
  border-color: white;
}

.search-form button {
  padding: 16px 30px;
  background-color: var(--netflix-red);
  color: white;
  border-radius: 4px;
  font-size: 18px;
  transition: background-color 0.3s;
}

.search-form button:hover {
  background-color: #f40612;
}

.search-results h2 {
  font-size: 24px;
  margin-bottom: 30px;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.no-results {
  text-align: center;
  padding: 100px 20px;
  color: var(--netflix-gray);
  font-size: 18px;
}
```

---

### ======== FILE 29: src/styles/footer.css ========

```css
.footer {
  background-color: var(--netflix-dark);
  padding: 50px;
  margin-top: 100px;
  border-top: 1px solid #333;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.footer-content p {
  color: var(--netflix-gray);
  margin-bottom: 20px;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.footer-links a {
  color: var(--netflix-gray);
  font-size: 14px;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: white;
}
```

---

### ======== FILE 30: src/styles/modal.css ========

```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background-color: #181818;
  border-radius: 8px;
  max-width: 850px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: #181818;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 20px;
  z-index: 10;
  transition: background-color 0.3s;
}

.modal-close:hover {
  background-color: #333;
}

.modal-header {
  height: 400px;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 40px;
  position: relative;
}

.modal-header h2 {
  font-size: 36px;
  margin-bottom: 20px;
}

.modal-play {
  padding: 12px 30px;
  background-color: white;
  color: black;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
}

.modal-play:hover {
  background-color: rgba(255,255,255,0.75);
}

.modal-body {
  padding: 40px;
}

.modal-info {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  color: var(--netflix-light-gray);
  font-size: 14px;
}

.modal-info .rating {
  color: #46d369;
  font-weight: bold;
}

.description {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
  color: var(--netflix-light-gray);
}

.genres {
  font-size: 14px;
  color: var(--netflix-gray);
}

.genres strong {
  color: white;
}
```

---

## 🚀 COMPLETE SETUP INSTRUCTIONS

### Step 1: Create All Frontend Files

Buat semua file dengan struktur berikut:

```bash
cd frontend

# Buat semua folder
mkdir -p src/{components,pages,services,context,hooks,styles}

# Copy semua kode dari FRONTEND_CODE_PART1.md, PART2.md, dan PART3.md
# ke masing-masing file sesuai nomor file-nya
```

---

### Step 2: Install Dependencies

```bash
cd frontend
npm install
```

Ini akan install:
- react
- react-dom
- react-router-dom
- axios
- react-icons
- vite

---

### Step 3: Run Frontend

```bash
npm run dev
```

Frontend akan jalan di: **http://localhost:3000**

---

## 📋 CHECKLIST FINAL

### Backend ✅
- [x] Database schema created
- [x] Sample data seeded
- [x] Models created (User, Movie, Click, Rating)
- [x] Controllers created (Auth, Movie, Click, Recommendation)
- [x] Routes & middleware set up
- [x] Python ML integration script ready
- [x] Server.js configured

### Frontend 🔨
- [ ] Copy semua file dari dokumentasi ini
- [ ] Install dependencies
- [ ] Test semua pages
- [ ] Customize styles sesuai kebutuhan

### ML Model ⚠️
- [ ] Save model dari notebook (.h5 file)
- [ ] Save encoders (.pkl files)
- [ ] Save movies_data.csv
- [ ] Copy ke `backend/ml_models/`

### Database 🗄️
- [ ] MySQL installed dan running
- [ ] Database created
- [ ] Schema & seed loaded

---

## 🎯 TESTING FLOW

1. **Register** di `/register`
2. **Login** di `/login`
3. Lihat **Homepage** dengan personalized recommendations
4. **Click movie** → Otomatis track di database
5. Lihat **My List** → Akan muncul based on clicks
6. **Search movies** di `/search`
7. **Browse** all categories di `/browse`

---

## 🔧 CUSTOMIZATION TIPS

### Mengganti Warna Netflix:
Edit `src/styles/global.css`:
```css
:root {
  --netflix-red: #E50914;  /* Ganti dengan warna Anda */
  --netflix-black: #141414;
  --netflix-dark: #000000;
}
```

### Menambah Category Baru:
1. Tambah data di `database/seed.sql`
2. Category otomatis muncul di Browse page

### Mengubah Jumlah Recommendations:
Edit di `src/pages/Home.jsx`:
```jsx
const aiRecs = await clickService.getAIRecommendations(20); // Default: 10
```

---

## 📊 API ENDPOINTS YANG TERSEDIA

### Authentication:
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Movies:
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie detail
- `GET /api/movies/category/:category` - Get by category
- `GET /api/movies/search/:query` - Search movies

### Click Tracking:
- `POST /api/clicks` - Track click
- `GET /api/clicks/history` - Get history
- `GET /api/clicks/recommendations` - Get click-based recs

### AI Recommendations:
- `GET /api/recommendations/ai` - AI recommendations
- `GET /api/recommendations/hybrid` - Hybrid recommendations
- `GET /api/recommendations/homepage` - Personalized homepage

---

## 🐛 TROUBLESHOOTING

### Problem: "Cannot connect to database"
**Solution:** Check MySQL credentials in `backend/.env`

### Problem: "Model file not found"
**Solution:** Ensure model files are in `backend/ml_models/`

### Problem: "Token expired"
**Solution:** Login again, token expires after 7 days

### Problem: "CORS error"
**Solution:** Check `CLIENT_URL` in `backend/.env` matches frontend URL

---

## 📦 DEPLOYMENT READY

Project ini sudah siap untuk deployment ke:
- **Frontend:** Vercel, Netlify
- **Backend:** Heroku, Railway, DigitalOcean
- **Database:** AWS RDS, DigitalOcean Managed MySQL

---

## 🎉 SELAMAT!

Anda sekarang punya **Netflix Clone lengkap** dengan:
- ✅ Beautiful Netflix-style UI
- ✅ AI-powered recommendations
- ✅ Click tracking algorithm
- ✅ User authentication
- ✅ Multiple movie categories
- ✅ Search functionality
- ✅ Personalized homepage
- ✅ Backend API lengkap
- ✅ MySQL database

**ENJOY YOUR NETFLIX CLONE! 🎬🍿**
