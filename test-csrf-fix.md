# CSRF Token Fix Testing Guide

## Problem Fixed
The "CSRF token mismatch" error has been resolved by implementing proper CSRF token handling for Laravel Sanctum.

## Changes Made

### Backend Changes
1. **Added CSRF Cookie Route** (`routes/web.php`):
   ```php
   Route::get('/sanctum/csrf-cookie', function () {
       return response()->json(['message' => 'CSRF cookie set']);
   })->middleware('web');
   ```

### Frontend Changes
1. **Updated API Client** (`lib/api-client.ts`):
   - Added `withCredentials: true` to axios configuration
   - Added `initializeCSRF()` function
   - Added CSRF initialization to auth API methods

2. **Updated Auth Context** (`lib/auth-context.tsx`):
   - Initialize CSRF token on app startup
   - Initialize CSRF token before login/register requests

## Testing Steps

### 1. Start Both Servers
```bash
# Backend (Terminal 1)
cd C:\Projects\kaad-api
php artisan serve

# Frontend (Terminal 2)  
cd C:\Projects\kaad.me
npm run dev
```

### 2. Test CSRF Token Initialization
1. Open browser developer tools (F12)
2. Go to `http://localhost:3000`
3. Check Network tab for a request to `/sanctum/csrf-cookie`
4. Verify the request returns 200 status

### 3. Test Registration (Should Work Now)
1. Navigate to `http://localhost:3000/signup`
2. Fill out the registration form:
   - First Name: `Test`
   - Last Name: `User`
   - Email: `test@example.com`
   - Password: `Password123!`
   - Confirm Password: `Password123!`
3. Click "Continue"
4. **Expected Result**: No CSRF error, successful registration

### 4. Test Login (Should Work Now)
1. Navigate to `http://localhost:3000/login`
2. Fill out the login form:
   - Email: `test@example.com`
   - Password: `Password123!`
3. Click "Sign In"
4. **Expected Result**: No CSRF error, successful login

### 5. Verify CSRF Token in Network Tab
1. Open Network tab in developer tools
2. Look for requests to `/api/v1/auth/login` or `/api/v1/auth/register`
3. Check request headers for:
   - `X-XSRF-TOKEN` header (if present)
   - `Cookie` header with CSRF token
4. Verify `withCredentials: true` is working

## Expected Behavior

### ✅ Success Indicators
- No "CSRF token mismatch" errors in console
- Successful API requests to authentication endpoints
- Proper cookie handling in browser
- Authentication flow works end-to-end

### ❌ Failure Indicators
- CSRF token mismatch errors still appearing
- 419 status codes in network requests
- Authentication requests failing

## Troubleshooting

### If CSRF Error Persists

1. **Check CORS Configuration**:
   ```bash
   # In backend, verify CORS allows credentials
   # Check config/cors.php has 'supports_credentials' => true
   ```

2. **Clear Browser Data**:
   - Clear cookies and local storage
   - Hard refresh (Ctrl+Shift+R)

3. **Check Network Requests**:
   - Verify CSRF cookie request is made
   - Check if cookies are being sent with requests

4. **Backend Logs**:
   ```bash
   # Check Laravel logs for detailed error messages
   tail -f storage/logs/laravel.log
   ```

### Common Issues

1. **CORS Issues**: Make sure `supports_credentials` is true in CORS config
2. **Domain Mismatch**: Verify frontend domain is in Sanctum stateful domains
3. **Cookie Issues**: Check if cookies are being set and sent properly

## Verification Commands

### Check CSRF Route
```bash
curl -X GET http://localhost:8000/sanctum/csrf-cookie -v
```

### Test API with CSRF
```bash
# First get CSRF cookie
curl -c cookies.txt -X GET http://localhost:8000/sanctum/csrf-cookie

# Then test login with cookie
curl -b cookies.txt -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Password123!"}'
```

## Success Criteria

- [ ] No CSRF token mismatch errors
- [ ] Registration works successfully
- [ ] Login works successfully
- [ ] CSRF cookies are properly set and sent
- [ ] Authentication flow completes end-to-end
- [ ] User can access protected routes

The CSRF token mismatch issue should now be resolved!
