# Frontend Authentication Testing Guide

## Prerequisites

1. **Backend API Running**: Make sure your Laravel API is running on `http://localhost:8000`
2. **Frontend Running**: Start your Next.js development server
3. **Environment Setup**: Create `.env.local` file with API URL

## Environment Setup

Create a `.env.local` file in your frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Testing Steps

### 1. Start the Development Servers

**Backend (Terminal 1):**
```bash
cd C:\Projects\kaad-api
php artisan serve
```

**Frontend (Terminal 2):**
```bash
cd C:\Projects\kaad.me
npm run dev
```

### 2. Test Registration Flow

1. **Navigate to Signup**: Go to `http://localhost:3000/signup`
2. **Fill Registration Form**:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `john.doe@example.com`
   - Password: `Password123!`
   - Confirm Password: `Password123!`
3. **Submit Form**: Click "Continue"
4. **Expected Result**: 
   - Success message appears
   - Automatic redirect to dashboard
   - User data displayed in dashboard header

### 3. Test Login Flow

1. **Navigate to Login**: Go to `http://localhost:3000/login`
2. **Fill Login Form**:
   - Email: `john.doe@example.com`
   - Password: `Password123!`
3. **Submit Form**: Click "Sign In"
4. **Expected Result**:
   - Success message appears
   - Automatic redirect to dashboard
   - User data displayed in dashboard header

### 4. Test Protected Routes

1. **Access Dashboard**: Go to `http://localhost:3000/dashboard`
2. **Expected Result**: 
   - Dashboard loads with user information
   - Logout button visible
3. **Test Logout**: Click "Logout" button
4. **Expected Result**:
   - Redirected to login page
   - Auth data cleared

### 5. Test Authentication Persistence

1. **Login Again**: Use the same credentials
2. **Refresh Page**: Press F5 or Ctrl+R
3. **Expected Result**: 
   - User remains logged in
   - Dashboard loads without redirect

### 6. Test Error Handling

#### Invalid Login
1. **Navigate to Login**: Go to `http://localhost:3000/login`
2. **Enter Invalid Credentials**:
   - Email: `invalid@example.com`
   - Password: `wrongpassword`
3. **Submit Form**: Click "Sign In"
4. **Expected Result**: Error message appears

#### Registration Validation
1. **Navigate to Signup**: Go to `http://localhost:3000/signup`
2. **Submit Empty Form**: Click "Continue" without filling fields
3. **Expected Result**: Validation errors appear for each field

#### Duplicate Email Registration
1. **Try to Register**: Use the same email as before
2. **Expected Result**: "Email already exists" error

## API Endpoints Being Tested

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/user` - Get authenticated user
- `POST /api/v1/auth/logout` - User logout

## Browser Developer Tools

### Network Tab
- Monitor API requests and responses
- Check for proper authentication headers
- Verify token storage in cookies

### Application Tab
- Check cookies for `auth_token` and `user_data`
- Verify token expiration settings

### Console Tab
- Look for any JavaScript errors
- Check for authentication-related logs

## Expected Behavior

### Successful Authentication
- ✅ Forms submit without errors
- ✅ Success messages display
- ✅ Automatic redirects work
- ✅ User data persists across page refreshes
- ✅ Protected routes are accessible
- ✅ Logout clears authentication state

### Error Handling
- ✅ Validation errors display inline
- ✅ Network errors show user-friendly messages
- ✅ Invalid credentials show appropriate errors
- ✅ Form fields highlight errors with red borders

### Security Features
- ✅ Tokens stored in secure cookies
- ✅ API requests include authentication headers
- ✅ Automatic logout on token expiration
- ✅ Protected routes redirect unauthenticated users

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend CORS is configured for `localhost:3000`
2. **API Connection**: Verify backend is running on port 8000
3. **Environment Variables**: Check `.env.local` file exists and has correct API URL
4. **Token Issues**: Clear browser cookies and try again

### Debug Steps

1. **Check Network Tab**: Look for failed API requests
2. **Check Console**: Look for JavaScript errors
3. **Check Backend Logs**: Look for Laravel errors
4. **Verify Database**: Check if user was created in database

## Success Criteria

- [ ] User can register successfully
- [ ] User can login successfully  
- [ ] User data persists across page refreshes
- [ ] Protected routes work correctly
- [ ] Logout functionality works
- [ ] Error handling displays appropriate messages
- [ ] Form validation works correctly
- [ ] Loading states display during API calls

## Next Steps

After successful testing:
1. Implement Google OAuth integration
2. Add password reset functionality
3. Implement email verification
4. Add role-based access control
5. Enhance error handling and user feedback
