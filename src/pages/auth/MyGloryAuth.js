import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, Briefcase, Camera, ArrowLeft, Check, Eye, EyeOff } from 'lucide-react';
import { authService } from '../../services/authService';

export default function MyGloryAuth() {
  const navigate = useNavigate();
  const [view, setView] = useState('choice'); // choice, client-signin, client-signup, stylist-signin, stylist-signup
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    location: '',
    specialty: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError('');

    try {
      if (view === 'client-signin' || view === 'stylist-signin') {
        // Login
        const response = await authService.login({
          email: formData.email,
          password: formData.password
        });

        // Store token and user data
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Navigate based on role
        if (response.user.role === 'stylist') {
          navigate('/stylist-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else if (view === 'client-signup') {
        // Client signup
        const nameParts = formData.name.split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        const response = await authService.register({
          email: formData.email,
          password: formData.password,
          role: 'client',
          firstName,
          lastName,
          phone: formData.phone,
          location: formData.location
        });

        // Store token and user data
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        navigate('/dashboard');
      } else if (view === 'stylist-signup') {
        // Stylist signup
        const nameParts = formData.name.split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        const response = await authService.register({
          email: formData.email,
          password: formData.password,
          role: 'stylist',
          firstName,
          lastName,
          phone: formData.phone,
          location: formData.location
        });

        // Store token and user data
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        navigate('/stylist-dashboard');
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError(error.response?.data?.error || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Choice Screen
  const ChoiceScreen = () => (
    <div className="min-h-screen bg-[#FAECD6] flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Welcome to MyGlory
          </h1>
          <p className="text-xl text-cream-100">
            Choose how you'd like to continue
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Client Card */}
          <div
            onClick={() => setView('client-signin')}
            className="bg-white rounded-3xl p-8 md:p-12 cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group"
          >
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-cream-100 to-cream-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <User className="w-12 h-12 text-cream-600" />
              </div>
              <h2 className="text-3xl font-bold text-cream-900 mb-4">
                I'm a Client
              </h2>
              <p className="text-cream-600 text-lg mb-6">
                Looking for a talented stylist to book an appointment
              </p>
              <div className="space-y-3 text-left mb-8">
                {[
                  'Browse verified stylists',
                  'View portfolios & reviews',
                  'Book appointments instantly',
                  'Save your favorites'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-cream-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-cream-600" />
                    </div>
                    <span className="text-cream-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-r from-cream-600 to-cream-700 text-white py-4 px-8 rounded-full font-bold text-lg group-hover:shadow-lg transition-shadow">
                Continue as Client
              </div>
            </div>
          </div>

          {/* Stylist Card */}
          <div
            onClick={() => setView('stylist-signin')}
            className="bg-white rounded-3xl p-8 md:p-12 cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group"
          >
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-cream-100 to-cream-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-12 h-12 text-cream-600" />
              </div>
              <h2 className="text-3xl font-bold text-cream-900 mb-4">
                I'm a Stylist
              </h2>
              <p className="text-cream-600 text-lg mb-6">
                Ready to grow my business and connect with clients
              </p>
              <div className="space-y-3 text-left mb-8">
                {[
                  'Get discovered by clients',
                  'Manage your calendar',
                  'Showcase your portfolio',
                  'Keep 95% of earnings'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-cream-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-cream-600" />
                    </div>
                    <span className="text-cream-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-r from-cream-600 to-cream-700 text-white py-4 px-8 rounded-full font-bold text-lg group-hover:shadow-lg transition-shadow">
                Continue as Stylist
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Client Sign In
  const ClientSignIn = () => (
    <div className="min-h-screen bg-[#FAECD6] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => setView('choice')}
          className="flex items-center gap-2 text-cream-600 font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to choice
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cream-600 to-cream-700 bg-clip-text text-transparent mb-2">
              MyGlory
            </h1>
            <h2 className="text-2xl font-bold text-cream-900 mb-2">
              Welcome Back!
            </h2>
            <p className="text-cream-600">
              Sign in to your client account
            </p>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button className="w-full bg-white border-2 border-cream-200 text-cream-700 py-3 rounded-xl font-semibold hover:border-cream-300 hover:bg-cream-50 transition-all flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            <button className="w-full bg-white border-2 border-cream-200 text-cream-700 py-3 rounded-xl font-semibold hover:border-cream-300 hover:bg-cream-50 transition-all flex items-center justify-center gap-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cream-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-cream-500">Or continue with email</span>
            </div>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-cream-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cream-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 border-2 border-cream-200 rounded-xl focus:border-cream-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-cream-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cream-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border-2 border-cream-200 rounded-xl focus:border-cream-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cream-400 hover:text-cream-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-cream-600 border-cream-300 rounded focus:ring-cream-500" disabled={isLoading} />
                <span className="ml-2 text-sm text-cream-600">Remember me</span>
              </label>
              <button className="text-sm font-medium text-cream-600 hover:text-cream-700" disabled={isLoading}>
                Forgot password?
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cream-600 to-cream-700 text-white py-3 rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </div>

          <p className="text-center text-cream-600 mt-6">
            Don't have an account?{' '}
            <button
              onClick={() => setView('client-signup')}
              className="font-semibold text-cream-600 hover:text-cream-700"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  // Client Sign Up
  const ClientSignUp = () => (
    <div className="min-h-screen bg-[#FAECD6] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => setView('choice')}
          className="flex items-center gap-2 text-cream-600 font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to choice
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cream-600 to-cream-700 bg-clip-text text-transparent mb-2">
              MyGlory
            </h1>
            <h2 className="text-2xl font-bold text-cream-900 mb-2">
              Create Your Account
            </h2>
            <p className="text-cream-600">
              Start your hair journey today
            </p>
          </div>

          {/* Social Signup */}
          <div className="space-y-3 mb-6">
            <button className="w-full bg-white border-2 border-cream-200 text-cream-700 py-3 rounded-xl font-semibold hover:border-cream-300 hover:bg-cream-50 transition-all flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
            <button className="w-full bg-white border-2 border-cream-200 text-cream-700 py-3 rounded-xl font-semibold hover:border-cream-300 hover:bg-cream-50 transition-all flex items-center justify-center gap-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Sign up with Facebook
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cream-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-cream-500">Or sign up with email</span>
            </div>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-cream-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cream-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Jane Doe"
                  className="w-full pl-12 pr-4 py-3 border-2 border-cream-200 rounded-xl focus:border-cream-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-cream-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cream-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 border-2 border-cream-200 rounded-xl focus:border-cream-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-cream-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cream-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border-2 border-cream-200 rounded-xl focus:border-cream-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cream-400 hover:text-cream-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start">
              <input type="checkbox" className="w-4 h-4 text-cream-600 border-cream-300 rounded focus:ring-cream-500 mt-1" disabled={isLoading} />
              <span className="ml-2 text-sm text-cream-600">
                I agree to the <button className="text-cream-600 hover:text-cream-700 font-medium" disabled={isLoading}>Terms of Service</button> and <button className="text-cream-600 hover:text-cream-700 font-medium" disabled={isLoading}>Privacy Policy</button>
              </span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cream-600 to-cream-700 text-white py-3 rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </div>

          <p className="text-center text-cream-600 mt-6">
            Already have an account?{' '}
            <button
              onClick={() => setView('client-signin')}
              className="font-semibold text-cream-600 hover:text-cream-700"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  // Stylist Sign In
  const StylistSignIn = () => (
    <div className="min-h-screen bg-[#FAECD6] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => setView('choice')}
          className="flex items-center gap-2 text-white font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to choice
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cream-600 to-cream-700 bg-clip-text text-transparent mb-2">
              MyGlory Pro
            </h1>
            <h2 className="text-2xl font-bold text-cream-900 mb-2">
              Welcome Back, Stylist!
            </h2>
            <p className="text-cream-600">
              Sign in to your professional account
            </p>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500" disabled={isLoading} />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <button className="text-sm font-medium text-purple-600 hover:text-purple-700" disabled={isLoading}>
                Forgot password?
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </div>

          <div className="mt-6 p-4 bg-purple-50 rounded-xl">
            <p className="text-sm text-purple-900 font-medium mb-2">
              ✨ Stylist Benefits
            </p>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Manage bookings & calendar</li>
              <li>• Keep 95% of every booking</li>
              <li>• Get discovered by thousands</li>
            </ul>
          </div>

          <p className="text-center text-gray-600 mt-6">
            New to MyGlory Pro?{' '}
            <button
              onClick={() => setView('stylist-signup')}
              className="font-semibold text-purple-600 hover:text-purple-700"
            >
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  // Stylist Sign Up
  const StylistSignUp = () => (
    <div className="min-h-screen bg-[#FAECD6] flex items-center justify-center p-4 py-12">
      <div className="max-w-2xl w-full">
        <button
          onClick={() => setView('choice')}
          className="flex items-center gap-2 text-white font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to choice
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              MyGlory Pro
            </h1>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Join as a Professional Stylist
            </h2>
            <p className="text-gray-600">
              Start growing your business today
            </p>
          </div>

          <div className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Profile Photo */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                  <Camera className="w-8 h-8 text-purple-600" />
                </div>
                <button
                  type="button"
                  className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700 transition-colors"
                  disabled={isLoading}
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Williams"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Atlanta, GA"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specialty *
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors appearance-none"
                    disabled={isLoading}
                  >
                    <option value="">Select specialty</option>
                    <option value="braids">Braids & Protective Styles</option>
                    <option value="natural">Natural Hair & Silk Press</option>
                    <option value="locs">Locs & Twists</option>
                    <option value="color">Color & Installs</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm font-medium text-purple-900 mb-2">
                📋 What You'll Need Next
              </p>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Portfolio photos (5-10 images)</li>
                <li>• Professional license (if applicable)</li>
                <li>• Service menu & pricing</li>
              </ul>
            </div>

            <div className="flex items-start">
              <input type="checkbox" className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 mt-1" disabled={isLoading} />
              <span className="ml-2 text-sm text-gray-600">
                I agree to the <button className="text-purple-600 hover:text-purple-700 font-medium" disabled={isLoading}>Professional Terms</button>, <button className="text-purple-600 hover:text-purple-700 font-medium" disabled={isLoading}>Terms of Service</button> and <button className="text-purple-600 hover:text-purple-700 font-medium" disabled={isLoading}>Privacy Policy</button>
              </span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Creating Account...' : 'Create Professional Account'}
            </button>
          </div>

          <p className="text-center text-gray-600 mt-6">
            Already have an account?{' '}
            <button
              onClick={() => setView('stylist-signin')}
              className="font-semibold text-purple-600 hover:text-purple-700"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  // Render based on view
  return (
    <>
      {view === 'choice' && <ChoiceScreen />}
      {view === 'client-signin' && <ClientSignIn />}
      {view === 'client-signup' && <ClientSignUp />}
      {view === 'stylist-signin' && <StylistSignIn />}
      {view === 'stylist-signup' && <StylistSignUp />}
    </>
  );
}