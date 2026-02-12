# QuickViza Supabase Setup Guide

## Step 1: Access Your Supabase Dashboard

1. Go to https://supabase.com/dashboard
2. Sign in to your account
3. Select your project (or create a new one)

## Step 2: Run the Database Schema

1. In your Supabase project, click on the **"SQL Editor"** in the left sidebar
2. Click **"New query"** button
3. Open the file `supabase/schema.sql` from this project
4. Copy **ALL** the SQL code from that file
5. Paste it into the Supabase SQL Editor
6. Click the **"Run"** button (or press Ctrl/Cmd + Enter)

This will create:
- ✅ 5 database tables (profiles, scholarships, jobs, applications, saved_items)
- ✅ Row Level Security (RLS) policies
- ✅ Automatic triggers for timestamps
- ✅ Sample data (3 scholarships and 3 jobs)

## Step 3: Verify the Setup

1. Click on **"Table Editor"** in the left sidebar
2. You should see these tables:
   - profiles
   - scholarships
   - jobs
   - applications
   - saved_items

3. Click on **"scholarships"** table
4. You should see 3 sample scholarships (Fulbright, DAAD, Chevening)

5. Click on **"jobs"** table
6. You should see 3 sample jobs (Nurse, Software Engineer, Civil Engineer)

## Step 4: Verify Your API Credentials

1. Click on the **"Settings"** icon (gear) in the left sidebar
2. Click on **"API"**
3. Find your credentials:

   **Project URL:**
   Should look like: `https://[project-id].supabase.co`
   Currently in .env: `https://ejlcnqvskkfqvoxfkxup.supabase.co`

   **anon/public key:**
   Should be a long JWT token starting with `eyJ...`
   Currently in .env: `sb_publishable_IEQjchQhVpZDpmyccOuXIw_cPbk-3Jd`

4. **IMPORTANT:** If these don't match, update your `.env` file with the correct values

## Step 5: Enable Email Confirmations (Optional but Recommended)

1. Go to **"Authentication"** in the left sidebar
2. Click on **"Settings"**
3. Scroll to **"Email Auth"**
4. You can configure:
   - Disable "Confirm email" for testing (not recommended for production)
   - Set up email templates
   - Configure SMTP settings

For development, you can disable email confirmation:
- Uncheck "Enable email confirmation"
- Click Save

## Step 6: Create Your Admin User

After the website is running and you've signed up for an account:

1. Go to **"Table Editor"** > **"profiles"**
2. Find your user (look for your email)
3. Click the edit icon (pencil)
4. Change `is_admin` from `false` to `true`
5. Click Save

Now you'll have access to the Admin Panel in the website!

## Step 7: Authentication Settings (Important!)

1. Go to **"Authentication"** > **"URL Configuration"**
2. Add your site URLs:
   - Development: `http://localhost:5173`
   - Production: `https://quickviza.online` (when you deploy)

3. Go to **"Authentication"** > **"Providers"**
4. Ensure **"Email"** is enabled

## Common Issues

### Issue: "Row Level Security" errors
**Solution:** Make sure you ran the entire SQL schema, especially the policies section.

### Issue: Can't sign up new users
**Solution:** 
1. Check that the profile trigger was created
2. Go to Database > Functions and look for `handle_new_user`
3. If missing, re-run the SQL schema

### Issue: Can't see sample data
**Solution:**
1. The INSERT statements are at the bottom of schema.sql
2. Make sure you ran the entire file
3. Check Table Editor to verify data

### Issue: API credentials don't work
**Solution:**
1. Double-check you copied the full URL (including https://)
2. Ensure you're using the "anon/public" key, not the "service_role" key
3. The anon key should be safe to use in your frontend

## Next Steps

Once everything is set up:
1. Open your browser to http://localhost:5173
2. Test sign up / sign in
3. Browse scholarships and jobs
4. Try bookmarking items (requires login)
5. Make yourself admin and access the admin panel

## Support

If you encounter any issues:
- Check the Supabase logs (Database > Logs)
- Check your browser console for errors
- Verify all environment variables are correct
