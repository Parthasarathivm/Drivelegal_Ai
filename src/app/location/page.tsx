'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Puducherry'
];

export default function LocationPage() {
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationData, setLocationData] = useState<{
    state: string;
    district: string;
    city: string;
    latitude: string;
    longitude: string;
  } | null>(null);
  const [manualEntry, setManualEntry] = useState(false);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/';
    }
  }, []);

  const detectLocation = async () => {
    setIsDetecting(true);

    try {
      // Get geolocation
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;

      // In production, use reverse geocoding API
      // For demo, simulate location detection
      const mockLocation = {
        state: 'Tamil Nadu',
        district: 'Chennai',
        city: 'Chennai',
        latitude: latitude.toString(),
        longitude: longitude.toString(),
      };

      setLocationData(mockLocation);

      // Save to backend
      await saveLocation(mockLocation);

      // Redirect to rules page after 2 seconds
      setTimeout(() => {
        window.location.href = '/rules';
      }, 2000);
    } catch (error) {
      console.error('Location detection error:', error);
      alert('Unable to detect location. Please enter manually.');
      setManualEntry(true);
    } finally {
      setIsDetecting(false);
    }
  };

  const handleManualSubmit = async () => {
    if (!selectedState || !selectedDistrict || !selectedCity) {
      alert('Please fill all fields');
      return;
    }

    const location = {
      state: selectedState,
      district: selectedDistrict,
      city: selectedCity,
      latitude: '',
      longitude: '',
    };

    setLocationData(location);
    await saveLocation(location);

    setTimeout(() => {
      window.location.href = '/rules';
    }, 1000);
  };

  const saveLocation = async (location: any) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/update-location', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(location),
      });
    } catch (error) {
      console.error('Error saving location:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27] relative overflow-hidden px-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00f0ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#ff00ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-75"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full relative z-10"
      >
        <Card className="glass-strong border-[#2d3748] shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#ff00ff] flex items-center justify-center">
              <MapPin className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl gradient-text">
              Location Access
            </CardTitle>
            <CardDescription className="text-[#94a3b8] text-base mt-2">
              We need your location to show relevant traffic rules and fines for your area
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!manualEntry && !locationData && (
              <div className="space-y-4">
                <Button
                  onClick={detectLocation}
                  disabled={isDetecting}
                  variant="gradient"
                  size="xl"
                  className="w-full"
                >
                  {isDetecting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Detecting Location...
                    </>
                  ) : (
                    <>
                      <Navigation className="w-5 h-5 mr-2" />
                      Detect My Location
                    </>
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#2d3748]" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#1a1f3a] px-2 text-[#94a3b8]">Or</span>
                  </div>
                </div>

                <Button
                  onClick={() => setManualEntry(true)}
                  variant="outline"
                  size="lg"
                  className="w-full bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-[#2d3748]"
                >
                  Enter Manually
                </Button>
              </div>
            )}

            {manualEntry && !locationData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#94a3b8]">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#94a3b8]">District</label>
                  <input
                    type="text"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    placeholder="Enter district"
                    className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white placeholder:text-[#4a5568] focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#94a3b8]">City</label>
                  <input
                    type="text"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    placeholder="Enter city"
                    className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white placeholder:text-[#4a5568] focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setManualEntry(false)}
                    variant="outline"
                    className="flex-1 bg-[#1a1f3a] border-[#2d3748] text-white hover:bg-[#2d3748]"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleManualSubmit}
                    variant="gradient"
                    className="flex-1"
                  >
                    Continue
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {locationData && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Location Confirmed!</h3>
                  <div className="space-y-1 text-[#94a3b8]">
                    <p><span className="font-medium">State:</span> {locationData.state}</p>
                    <p><span className="font-medium">District:</span> {locationData.district}</p>
                    <p><span className="font-medium">City:</span> {locationData.city}</p>
                  </div>
                </div>
                <p className="text-sm text-[#94a3b8]">Redirecting to rules page...</p>
              </motion.div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-[#94a3b8]">
            🔒 Your location is used only to provide relevant traffic information
          </p>
        </div>
      </motion.div>
    </div>
  );
}
