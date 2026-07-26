'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, User, Phone, Eye, EyeOff, Sparkles, Navigation, MessageCircle, Scale, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        // Redirect to location page
        window.location.href = '/location';
      } else {
        alert(data.message || 'Authentication failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Placeholder for Google OAuth
    alert('Google OAuth integration coming soon!');
  };

  const handleOTPLogin = () => {
    // Navigate to OTP login page
    window.location.href = '/auth/otp';
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00f0ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#ff00ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-75"></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-[#ffff00] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-150"></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 py-6 px-8"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-10 h-10 text-[#00f0ff]" />
              <Sparkles className="w-4 h-4 text-[#ffff00] absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">DriveLegal AI</h1>
              <p className="text-xs text-[#94a3b8]">Road Safety Powered by AI</p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl w-full items-center">
          {/* Left Side - Info */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-5xl font-bold leading-tight">
                Your AI-Powered
                <span className="block gradient-text">Road Safety</span>
                Assistant
              </h2>
              <p className="text-lg text-[#94a3b8]">
                Navigate Indian traffic laws with confidence. Get instant answers, calculate fines, and stay safe on the road.
              </p>
            </div>

            <div className="space-y-4">
              <FeatureCard
                icon={<MessageCircle className="w-6 h-6 text-[#00f0ff]" />}
                title="AI Chatbot"
                description="Ask questions in natural language and get instant, accurate answers"
              />
              <FeatureCard
                icon={<Navigation className="w-6 h-6 text-[#ff00ff]" />}
                title="Location-Based Rules"
                description="Automatically get traffic rules specific to your state and city"
              />
              <FeatureCard
                icon={<Scale className="w-6 h-6 text-[#ffff00]" />}
                title="Fine Calculator"
                description="Calculate fines for traffic violations across all Indian states"
              />
              <FeatureCard
                icon={<AlertTriangle className="w-6 h-6 text-[#ff6b35]" />}
                title="Voice Assistant"
                description="Use voice commands to ask questions and get spoken responses"
              />
            </div>
          </motion.div>

          {/* Right Side - Auth Form */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="glass-strong border-[#2d3748] shadow-2xl">
              <CardHeader>
                <CardTitle className="text-3xl gradient-text text-center">
                  {isLogin ? 'Welcome Back' : 'Get Started'}
                </CardTitle>
                <CardDescription className="text-center text-[#94a3b8]">
                  {isLogin
                    ? 'Sign in to access your AI road safety assistant'
                    : 'Create your account to get started'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isLogin && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#94a3b8]">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <Input
                          type="text"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="pl-10 bg-[#1a1f3a] border-[#2d3748] text-white placeholder:text-[#4a5568]"
                          required={!isLogin}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8]">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="pl-10 bg-[#1a1f3a] border-[#2d3748] text-white placeholder:text-[#4a5568]"
                        required
                      />
                    </div>
                  </div>

                  {!isLogin && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#94a3b8]">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="pl-10 bg-[#1a1f3a] border-[#2d3748] text-white placeholder:text-[#4a5568]"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8]">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="pl-10 pr-10 bg-[#1a1f3a] border-[#2d3748] text-white placeholder:text-[#4a5568]"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {isLogin && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="text-sm text-[#00f0ff] hover:underline"
                        onClick={() => window.location.href = '/auth/forgot-password'}
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="gradient"
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="spinner mx-auto"></div>
                    ) : (
                      isLogin ? 'Sign In' : 'Create Account'
                    )}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#2d3748]" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#1a1f3a] px-2 text-[#94a3b8]">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    className="bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-[#2d3748]"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleOTPLogin}
                    className="bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-[#2d3748]"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    OTP
                  </Button>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-sm text-[#94a3b8]"
                  >
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span className="text-[#00f0ff] hover:underline">
                      {isLogin ? 'Sign Up' : 'Sign In'}
                    </span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 py-6 px-8 border-t border-[#2d3748]"
      >
        <div className="max-w-7xl mx-auto text-center text-sm text-[#94a3b8]">
          <p>© 2026 DriveLegal AI - IIT Madras CoERS National Road Safety Hackathon</p>
          <p className="mt-1">Empowering safe driving through AI technology</p>
        </div>
      </motion.footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ x: 10 }}
      className="flex gap-4 p-4 rounded-lg glass hover:glass-strong transition-all cursor-pointer"
    >
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-[#94a3b8]">{description}</p>
      </div>
    </motion.div>
  );
}
