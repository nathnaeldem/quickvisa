# QuickViza - Scholarship & Job Portal

A modern, premium web application for discovering scholarships and international job opportunities. Built with React, Vite, and Supabase.

## 🌟 Features

### Implemented ✅
- **Modern Premium UI/UX**
  - Stunning gradient-based design with purple/blue theme
  - Glassmorphism effects
  - Smooth animations and transitions
  - Fully responsive (mobile, tablet, desktop)

- **Home Page**
  - Hero section with dual search (scholarships/jobs)
  - Features showcase
  - Latest scholarships and jobs preview
  - Call-to-action sections

- **Scholarships Page**
  - Advanced search and filtering
  - Filter by country and education level
  - Save/bookmark functionality (requires login)
  - Pagination and sorting by deadline

- **Authentication**
  - Beautiful login/signup forms
  - Supabase Auth integration
  - Password visibility toggle
  - Form validation

- **Navigation**
  - Sticky navbar with glassmorphism
  - User menu with dropdown
  - Mobile-responsive hamburger menu
  - Admin panel access for admins

- **Database Schema**
  - Complete SQL schema ready to deploy
  - Row Level Security (RLS) policies
  - Auto-profile creation on signup
  - Sample data included

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account ([sign up free](https://supabase.com))

### Installation

1. **Dependencies are already installed!**
   The project is set up and ready to run.

2. **Set up Supabase Database**
   - Go to your Supabase project at https://supabase.com/dashboard
   - Navigate to the SQL Editor
   - Open the file `supabase/schema.sql` in this project
   - Copy all the SQL code
   - Paste it into the Supabase SQL Editor
   - Click "Run" to create all tables, policies, and sample data

3. **Verify Environment Variables**
   Your `.env` file is already configured with:
   ```
   VITE_SUPABASE_URL=https://ejlcnqvskkfqvoxfkxup.supabase.co
   VITE_SUPABASE_ANON_KEY=sb_publishable_IEQjchQhVpZDpmyccOuXIw_cPbk-3Jd
   ```
   **⚠️ Important:** Please verify these credentials in your Supabase dashboard:
   - Go to Settings > API
   - Check the Project URL and anon/public key match

4. **Development Server**
   The server is already running at: **http://localhost:5173**
   
   To stop it: Press `Ctrl+C` in the terminal
   To restart: Run `npm run dev`

## 📁 Project Structure

```
quickvisa/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with auth state
│   │   └── Footer.jsx          # Site footer
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Scholarships.jsx    # Scholarships listing
│   │   └── Auth.jsx            # Login/Signup page
│   ├── lib/
│   │   └── supabase.js         # Supabase client config
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Premium design system
├── supabase/
│   └── schema.sql              # Database schema
├── .env                        # Environment variables
└── package.json                # Dependencies
```

## 🎨 Design System

### Color Palette
- **Primary:** Yellow/Gold (#eab308)
- **Secondary:** Orange (#f97316)
- **Accent:** Cyan (#06b6d4)
- **Background:** Black (#0a0a0a)
- **Surface:** Dark Gray (#1a1a1a)

### Key Features
- CSS custom properties for easy theming
- Responsive grid system
- Utility classes
- Smooth animations
- Glassmorphism effects

## 🔐 Authentication

The app uses Supabase Auth with:
- Email/password authentication
- Auto-profile creation on signup
- Protected routes for logged-in users
- Admin role support

### First Admin User
After running the SQL schema, you'll need to manually set a user as admin:
1. Sign up for an account
2. In Supabase, go to Table Editor > profiles
3. Find your user and set `is_admin = true`

## 🗄️ Database Tables

- **profiles:** User profiles with admin flag
- **scholarships:** Scholarship listings
- **jobs:** Job postings
- **applications:** User applications
- **saved_items:** Bookmarked opportunities

## 📱 Pages to Visit

1. **Home** - http://localhost:5173/
2. **Scholarships** - http://localhost:5173/scholarships
3. **Login/Signup** - http://localhost:5173/auth

## 🔄 Next Steps

### High Priority
- [ ] Jobs listing page (similar to Scholarships)
- [ ] Scholarship detail page
- [ ] Job detail page
- [ ] User dashboard
- [ ] Admin panel for content management
- [ ] Application submission forms

### Medium Priority
- [ ] Jobs abroad page with filters
- [ ] Saved items page
- [ ] Application tracking
- [ ] Profile management
- [ ] Email notifications

### Nice to Have
- [ ] Blog section
- [ ] Success stories
- [ ] FAQ page
- [ ] About page
- [ ] Contact form

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your Supabase credentials in `.env`
- Check that you've run the SQL schema in Supabase
- Ensure your Supabase project is active

### Styling Issues
- Clear browser cache
- Check that `index.css` is imported in `main.jsx`
- Inspect browser console for errors

### Authentication Not Working
- Verify Supabase project is configured
- Check browser console for auth errors
- Ensure SQL schema was run (creates profile table)

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Set environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
3. Build command: `npm run build`
4. Output directory: `dist`

## 📄 License

All rights reserved - QuickViza © 2026

## 🤝 Support

For issues or questions, please contact: info@quickviza.online

---

**Built with ❤️ using React, Vite, Supabase, and modern web technologies**
