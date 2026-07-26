'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Calculator, MessageCircle, User, LogOut, Menu, X, Search, Bookmark, Clock, MapPin, Globe, Palette, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const TRAFFIC_RULES = [
  {
    id: 1,
    category: 'Helmet Rules',
    icon: '🪖',
    title: 'Two-Wheeler Helmet Mandatory',
    description: 'Both rider and pillion must wear ISI-marked helmets',
    section: 'Section 129',
    fine: 1000,
    repeatFine: 2000,
  },
  {
    id: 2,
    category: 'Seatbelt Rules',
    icon: '🔒',
    title: 'Seatbelt Compulsory',
    description: 'All occupants must wear seatbelts in four-wheelers',
    section: 'Section 194B',
    fine: 1000,
    repeatFine: 2000,
  },
  {
    id: 3,
    category: 'Speed Limits',
    icon: '⚡',
    title: 'Speed Limit Violations',
    description: 'Light Motor Vehicles: 60 km/h (City), 80 km/h (Highway)',
    section: 'Section 183',
    fine: 2000,
    repeatFine: 4000,
  },
  {
    id: 4,
    category: 'License',
    icon: '📄',
    title: 'Driving Without License',
    description: 'Valid driving license mandatory for all vehicle types',
    section: 'Section 181',
    fine: 5000,
    repeatFine: 10000,
  },
  {
    id: 5,
    category: 'Insurance',
    icon: '🛡️',
    title: 'Vehicle Insurance',
    description: 'Third-party insurance mandatory for all vehicles',
    section: 'Section 196',
    fine: 2000,
    repeatFine: 4000,
  },
  {
    id: 6,
    category: 'Pollution',
    icon: '🌫️',
    title: 'Pollution Certificate',
    description: 'Valid PUC (Pollution Under Control) certificate required',
    section: 'Section 190',
    fine: 1000,
    repeatFine: 2000,
  },
  {
    id: 7,
    category: 'Mobile Phone',
    icon: '📱',
    title: 'Mobile Phone Usage',
    description: 'Using mobile phone while driving is prohibited',
    section: 'Section 177',
    fine: 5000,
    repeatFine: 10000,
  },
  {
    id: 8,
    category: 'Drunk Driving',
    icon: '🍺',
    title: 'Drunk Driving',
    description: 'Driving under influence of alcohol or drugs',
    section: 'Section 185',
    fine: 10000,
    repeatFine: 15000,
  },
];

export default function RulesPage() {
  const [user, setUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('cyber-neon');

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      window.location.href = '/';
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setLanguage(parsedUser.language || 'en');
    setTheme(parsedUser.theme || 'cyber-neon');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  const navigateToChatbot = () => {
    window.location.href = '/chatbot';
  };

  const navigateToFineCalculator = () => {
    window.location.href = '/fine-calculator';
  };

  const navigateToProfile = () => {
    window.location.href = '/profile';
  };

  const categories = ['All', ...Array.from(new Set(TRAFFIC_RULES.map(rule => rule.category)))];

  const filteredRules = TRAFFIC_RULES.filter(rule => {
    const matchesCategory = selectedCategory === 'All' || rule.category === selectedCategory;
    const matchesSearch = rule.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rule.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
      <header className="sticky top-0 z-50 glass-strong border-b border-[#2d3748]">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden text-white"
              >
                {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <Shield className="w-8 h-8 text-[#00f0ff]" />
              <div>
                <h1 className="text-xl font-bold gradient-text">DriveLegal AI</h1>
                <p className="text-xs text-[#94a3b8]">Traffic Rules & Regulations</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                onClick={navigateToChatbot}
                variant="gradient"
                size="sm"
                className="hidden md:flex"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                AI Assistant
              </Button>
              <Button
                onClick={navigateToProfile}
                variant="ghost"
                size="icon"
                className="text-white"
              >
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container-custom py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user.name}! 👋
              </h2>
              <div className="flex items-center gap-4 text-[#94a3b8]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{user.state || 'Location not set'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{new Date().toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass border-[#2d3748] hover-lift cursor-pointer" onClick={navigateToChatbot}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00f0ff]/20 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-[#00f0ff]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">AI Chatbot</h3>
                    <p className="text-sm text-[#94a3b8]">Ask any traffic law question</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-[#2d3748] hover-lift cursor-pointer" onClick={navigateToFineCalculator}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ff00ff]/20 flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-[#ff00ff]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Fine Calculator</h3>
                    <p className="text-sm text-[#94a3b8]">Calculate traffic fines</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-[#2d3748] hover-lift cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffff00]/20 flex items-center justify-center">
                    <Bell className="w-6 h-6 text-[#ffff00]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Notifications</h3>
                    <p className="text-sm text-[#94a3b8]">No new updates</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
            <Input
              type="text"
              placeholder="Search traffic rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#1a1f3a] border-[#2d3748] text-white placeholder:text-[#4a5568]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#00f0ff] to-[#ff00ff] text-white'
                    : 'bg-[#1a1f3a] text-[#94a3b8] hover:bg-[#2d3748]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Traffic Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRules.map((rule, index) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass border-[#2d3748] hover-lift h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-4xl">{rule.icon}</div>
                    <Button variant="ghost" size="icon" className="text-[#94a3b8] hover:text-[#00f0ff]">
                      <Bookmark className="w-5 h-5" />
                    </Button>
                  </div>
                  <CardTitle className="text-white">{rule.title}</CardTitle>
                  <CardDescription className="text-[#94a3b8]">
                    {rule.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#94a3b8]">Section:</span>
                    <span className="font-medium text-[#00f0ff]">{rule.section}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#94a3b8]">First Offence:</span>
                    <span className="font-semibold text-white">₹{rule.fine}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#94a3b8]">Repeat Offence:</span>
                    <span className="font-semibold text-[#ff00ff]">₹{rule.repeatFine}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredRules.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#94a3b8] text-lg">No rules found matching your search.</p>
          </div>
        )}

        {/* Floating Action Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <Button
            onClick={navigateToChatbot}
            size="icon"
            className="w-16 h-16 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#ff00ff] shadow-2xl hover:scale-110 transition-transform pulse-glow"
          >
            <MessageCircle className="w-8 h-8" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
