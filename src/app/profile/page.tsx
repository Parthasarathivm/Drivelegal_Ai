'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Globe, Palette, Save, ArrowLeft, LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { themes, ThemeName } from '@/lib/themes';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം (Malayalam)', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
];

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    district: '',
    city: '',
  });
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedTheme, setSelectedTheme] = useState<ThemeName>('cyber-neon');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      window.location.href = '/';
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setFormData({
      name: parsedUser.name || '',
      email: parsedUser.email || '',
      phone: parsedUser.phone || '',
      state: parsedUser.state || '',
      district: parsedUser.district || '',
      city: parsedUser.city || '',
    });
    setSelectedLanguage(parsedUser.language || 'en');
    setSelectedTheme(parsedUser.theme || 'cyber-neon');
  }, []);

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          language: selectedLanguage,
          theme: selectedTheme,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Update local storage
        const updatedUser = { ...user, ...formData, language: selectedLanguage, theme: selectedTheme };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setIsEditing(false);
        alert('Profile updated successfully!');
      } else {
        alert(data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('An error occurred while updating profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e27]">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27]">
      {/* Header */}
      <header className="glass-strong border-b border-[#2d3748] p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.location.href = '/rules'}
              className="text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-[#00f0ff]" />
              <div>
                <h1 className="text-xl font-bold gradient-text">Profile Settings</h1>
                <p className="text-xs text-[#94a3b8]">Manage your account</p>
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-red-500/20 hover:border-red-500"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* User Info Card */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <Card className="glass-strong border-[#2d3748]">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Personal Information</CardTitle>
                    <CardDescription className="text-[#94a3b8]">
                      Update your personal details
                    </CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button
                      variant="gradient"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-[#2d3748]"
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="gradient"
                        onClick={handleSave}
                        disabled={isSaving}
                      >
                        {isSaving ? (
                          <div className="spinner"></div>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            Save
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      disabled
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!isEditing}
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      State
                    </label>
                    <Input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      disabled={!isEditing}
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      District
                    </label>
                    <Input
                      type="text"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      disabled={!isEditing}
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      City
                    </label>
                    <Input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      disabled={!isEditing}
                      className="bg-[#1a1f3a] border-[#2d3748] text-white disabled:opacity-50"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Language Selection */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-strong border-[#2d3748]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Globe className="w-6 h-6 text-[#00f0ff]" />
                  Language Preference
                </CardTitle>
                <CardDescription className="text-[#94a3b8]">
                  Choose your preferred language
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedLanguage === lang.code
                          ? 'border-[#00f0ff] bg-[#00f0ff]/10'
                          : 'border-[#2d3748] bg-[#1a1f3a] hover:border-[#00f0ff]/50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{lang.flag}</div>
                      <div className="text-sm text-white font-medium">{lang.name}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Theme Selection */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-strong border-[#2d3748]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Palette className="w-6 h-6 text-[#ff00ff]" />
                  Theme Selection
                </CardTitle>
                <CardDescription className="text-[#94a3b8]">
                  Choose your preferred theme
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.values(themes).map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedTheme === theme.id
                          ? 'border-[#00f0ff] bg-[#00f0ff]/10'
                          : 'border-[#2d3748] bg-[#1a1f3a] hover:border-[#00f0ff]/50'
                      }`}
                    >
                      <div
                        className="h-12 rounded-lg mb-3"
                        style={{ background: theme.colors.gradient }}
                      ></div>
                      <h3 className="font-semibold text-white mb-1">{theme.name}</h3>
                      <p className="text-xs text-[#94a3b8]">{theme.description}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Account Info */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-strong border-[#2d3748]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-6 h-6 text-[#ffff00]" />
                  Account Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Account Type:</span>
                  <span className="text-white font-medium capitalize">{user.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Status:</span>
                  <span className="text-green-500 font-medium">Active</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Member Since:</span>
                  <span className="text-white font-medium">
                    {new Date(user.createdAt || Date.now()).toLocaleDateString('en-IN')}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
