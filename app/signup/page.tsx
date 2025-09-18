"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff,
  ArrowLeft,
  Chrome,
  Check,
  MessageCircle,
  Users,
  Star,
  Building,
  User,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: ""
  });
  const [newsletter, setNewsletter] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const { register, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setMessage(null);

    try {
      const result = await register(formData);
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        // Redirect will happen automatically via useEffect
      } else {
        if (result.errors) {
          setErrors(result.errors);
        } else {
          setMessage({ type: 'error', text: result.message });
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = () => {
    // TODO: Implement Google OAuth
    setMessage({ type: 'error', text: 'Google signup is not yet implemented.' });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Section - Yellow Background */}
      <div className="hidden lg:flex lg:w-2/3 bg-gradient-to-br from-yellow-400 to-yellow-500 p-12 flex-col justify-between">
        {/* Top Section */}
        <div>
          {/* Logo/Icon */}
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
            <span className="text-3xl">😊</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl font-bold text-black mb-6 leading-tight">
            Create, Share, and
            <span className="block">Network Better</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl text-black/80 mb-8 max-w-lg">
            Create your account and access all professional networking features. 
            Build your digital presence with Kaad.
          </p>

          {/* Images Section */}
          <div className="flex items-center space-x-4 mb-8">
            {/* Profile Images */}
            <div className="flex -space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white font-semibold text-sm">JD</span>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white font-semibold text-sm">SM</span>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white font-semibold text-sm">AR</span>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white font-semibold text-sm">LK</span>
              </div>
            </div>
            <div className="text-black/80">
              <p className="font-semibold">Join 50,000+ professionals</p>
              <p className="text-sm">Already networking with Kaad</p>
            </div>
          </div>

          {/* Feature Images/Illustrations */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-black mb-1">Professional Network</h3>
              <p className="text-sm text-black/70">Connect with industry leaders</p>
            </div>
            <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-3">
                <Building className="w-5 h-5 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-black mb-1">Digital Cards</h3>
              <p className="text-sm text-black/70">Share your info instantly</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="space-y-8">
          {/* Rating Card */}
          <div className="bg-yellow-300/50 rounded-2xl p-6 max-w-md">
            <Badge className="bg-orange-200 text-orange-800 mb-4">
              <Star className="w-3 h-3 mr-1" />
              Rated #1
            </Badge>
            <p className="text-black font-medium mb-4">on 500+ based on user satisfaction</p>
            
            <div className="space-y-2 text-sm text-black/80">
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-600" />
                <span>Digital Business Cards</span>
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-600" />
                <span>Professional Networking</span>
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-600" />
                <span>Contact Management</span>
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-600" />
                <span>QR Code Generation</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="text-black">
            <p className="text-lg font-semibold mb-2">
              Join 50,000+ professionals on the #1 rated networking platform.
            </p>
            <div className="flex items-center text-black/80">
              <MessageCircle className="w-4 h-4 mr-2" />
              <span>Have a question? Chat with us 24/7.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - White Background with Form */}
      <div className="w-full lg:w-1/3 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back to Home Link */}
          <div className="mb-6">
            <Link 
              href="/" 
              className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-2">Sign up</h2>
            <p className="text-muted-foreground">
              Get started for free or{" "}
              <Link href="/login" className="text-primary hover:underline">
                sign in
              </Link>
            </p>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`p-4 rounded-xl flex items-center space-x-3 mb-6 ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-sm font-medium">{message.text}</span>
            </div>
          )}

          {/* Google Signup Button */}
          <Button 
            onClick={handleGoogleSignup}
            variant="outline" 
            className="w-full h-12 rounded-xl border-2 hover:bg-primary/5 hover:border-primary transition-colors mb-6"
            disabled={isSubmitting}
          >
            <Chrome className="w-5 h-5 mr-3" />
            Continue with Google
          </Button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-muted-foreground">or</span>
            </div>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
                  First name
                </label>
                <Input
                  id="first_name"
                  name="first_name"
                  type="text"
                  placeholder="First name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                  className={`h-12 rounded-xl border-2 focus:border-primary ${
                    errors.first_name ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                  required
                  disabled={isSubmitting}
                />
                {errors.first_name && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.first_name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Last name
                </label>
                <Input
                  id="last_name"
                  name="last_name"
                  type="text"
                  placeholder="Last name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                  className={`h-12 rounded-xl border-2 focus:border-primary ${
                    errors.last_name ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                  required
                  disabled={isSubmitting}
                />
                {errors.last_name && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.last_name}
                  </p>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Your work email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your work email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`pl-10 h-12 rounded-xl border-2 focus:border-primary ${
                    errors.email ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                  required
                  disabled={isSubmitting}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-600 flex items-center mt-1">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email}
                </p>
              )}
            </div>


            {/* Password Fields */}
            <div className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="8+ characters with mixed case, numbers, and symbols"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`pl-10 pr-10 h-12 rounded-xl border-2 focus:border-primary ${
                      errors.password ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary"
                    disabled={isSubmitting}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password_confirmation"
                    name="password_confirmation"
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.password_confirmation}
                    onChange={handleInputChange}
                    className={`pl-10 h-12 rounded-xl border-2 focus:border-primary ${
                      errors.password_confirmation ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                {errors.password_confirmation && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.password_confirmation}
                  </p>
                )}
              </div>
            </div>

            {/* Newsletter Checkbox */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="newsletter"
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
                className="w-4 h-4 text-primary border-2 border-gray-300 rounded focus:ring-primary mt-1"
              />
              <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                Subscribe to the Kaad Newsletter for networking inspiration, tips, and best practices.
              </label>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Creating Account...</span>
                </div>
              ) : (
                'Continue'
              )}
            </Button>
          </form>

          {/* Footer Links */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              By signing up, you agree to our{" "}
              <Link href="#" className="text-primary hover:underline">Terms of Service</Link>
              {" "}and{" "}
              <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
