'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowLeft, FileText, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

const STATES = [
  'Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana',
  'Maharashtra', 'Gujarat', 'Rajasthan', 'Delhi', 'Uttar Pradesh',
  'West Bengal', 'Bihar', 'Madhya Pradesh', 'Punjab', 'Haryana'
];

const VEHICLE_TYPES = [
  { value: 'bike', label: 'Two-Wheeler (Bike/Scooter)' },
  { value: 'car', label: 'Car/LMV' },
  { value: 'auto', label: 'Auto-Rickshaw' },
  { value: 'truck', label: 'Truck/HMV' },
  { value: 'bus', label: 'Bus' },
];

const VIOLATIONS = [
  {
    id: 1,
    name: 'Not wearing helmet',
    section: 'Section 129',
    firstOffence: 1000,
    repeatOffence: 2000,
    licenceSuspension: 3,
    applicableVehicles: ['bike'],
  },
  {
    id: 2,
    name: 'Not wearing seatbelt',
    section: 'Section 194B',
    firstOffence: 1000,
    repeatOffence: 2000,
    licenceSuspension: 0,
    applicableVehicles: ['car', 'auto', 'truck', 'bus'],
  },
  {
    id: 3,
    name: 'Overspeeding',
    section: 'Section 183',
    firstOffence: 2000,
    repeatOffence: 4000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 4,
    name: 'Driving without license',
    section: 'Section 181',
    firstOffence: 5000,
    repeatOffence: 10000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 5,
    name: 'Driving without insurance',
    section: 'Section 196',
    firstOffence: 2000,
    repeatOffence: 4000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 6,
    name: 'Drunk driving',
    section: 'Section 185',
    firstOffence: 10000,
    repeatOffence: 15000,
    licenceSuspension: 6,
    imprisonment: '6 months - 2 years',
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 7,
    name: 'Using mobile phone while driving',
    section: 'Section 177',
    firstOffence: 5000,
    repeatOffence: 10000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 8,
    name: 'No PUC certificate',
    section: 'Section 190',
    firstOffence: 1000,
    repeatOffence: 2000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 9,
    name: 'Signal jumping/Red light violation',
    section: 'Section 177',
    firstOffence: 5000,
    repeatOffence: 10000,
    licenceSuspension: 0,
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
  {
    id: 10,
    name: 'Dangerous driving',
    section: 'Section 184',
    firstOffence: 5000,
    repeatOffence: 10000,
    licenceSuspension: 6,
    imprisonment: 'Up to 6 months',
    applicableVehicles: ['bike', 'car', 'auto', 'truck', 'bus'],
  },
];

export default function FineCalculatorPage() {
  const [user, setUser] = useState<any>(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedViolation, setSelectedViolation] = useState<any>(null);
  const [isRepeatOffence, setIsRepeatOffence] = useState(false);
  const [calculatedFine, setCalculatedFine] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      window.location.href = '/';
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setSelectedState(parsedUser.state || '');
  }, []);

  const filteredViolations = VIOLATIONS.filter(v =>
    !selectedVehicle || v.applicableVehicles.includes(selectedVehicle)
  );

  const calculateFine = () => {
    if (!selectedState || !selectedVehicle || !selectedViolation) {
      alert('Please select all fields');
      return;
    }

    const fine = isRepeatOffence ? selectedViolation.repeatOffence : selectedViolation.firstOffence;

    setCalculatedFine({
      state: selectedState,
      vehicle: VEHICLE_TYPES.find(v => v.value === selectedVehicle)?.label,
      violation: selectedViolation.name,
      section: selectedViolation.section,
      fine,
      licenceSuspension: selectedViolation.licenceSuspension,
      imprisonment: selectedViolation.imprisonment,
      isRepeatOffence,
    });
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
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.location.href = '/rules'}
            className="text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3">
            <Calculator className="w-8 h-8 text-[#00f0ff]" />
            <div>
              <h1 className="text-xl font-bold gradient-text">Fine Calculator</h1>
              <p className="text-xs text-[#94a3b8]">Calculate traffic violation fines</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Form */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <Card className="glass-strong border-[#2d3748]">
                <CardHeader>
                  <CardTitle className="text-white">Calculate Fine</CardTitle>
                  <CardDescription className="text-[#94a3b8]">
                    Select violation details to calculate fine amount
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8]">State</label>
                    <select
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                    >
                      <option value="">Select State</option>
                      {STATES.map((state) => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8]">Vehicle Type</label>
                    <select
                      value={selectedVehicle}
                      onChange={(e) => setSelectedVehicle(e.target.value)}
                      className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                    >
                      <option value="">Select Vehicle Type</option>
                      {VEHICLE_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#94a3b8]">Violation</label>
                    <select
                      value={selectedViolation?.id || ''}
                      onChange={(e) => {
                        const violation = filteredViolations.find(v => v.id === parseInt(e.target.value));
                        setSelectedViolation(violation);
                      }}
                      className="w-full h-10 rounded-lg border border-[#2d3748] bg-[#1a1f3a] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
                      disabled={!selectedVehicle}
                    >
                      <option value="">Select Violation</option>
                      {filteredViolations.map((violation) => (
                        <option key={violation.id} value={violation.id}>
                          {violation.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="repeat"
                      checked={isRepeatOffence}
                      onChange={(e) => setIsRepeatOffence(e.target.checked)}
                      className="w-4 h-4 rounded border-[#2d3748] bg-[#1a1f3a] text-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]"
                    />
                    <label htmlFor="repeat" className="text-sm text-[#94a3b8]">
                      Repeat Offence
                    </label>
                  </div>

                  <Button
                    onClick={calculateFine}
                    variant="gradient"
                    size="lg"
                    className="w-full"
                  >
                    <Calculator className="w-5 h-5 mr-2" />
                    Calculate Fine
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Result */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              {calculatedFine ? (
                <Card className="glass-strong border-[#2d3748]">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <FileText className="w-6 h-6 text-[#00f0ff]" />
                      Fine Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-gradient-to-r from-[#00f0ff]/10 to-[#ff00ff]/10 border border-[#00f0ff]/20">
                      <div className="text-center">
                        <p className="text-sm text-[#94a3b8] mb-2">Total Fine Amount</p>
                        <p className="text-4xl font-bold gradient-text">
                          {formatCurrency(calculatedFine.fine)}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-[#94a3b8]">State:</span>
                        <span className="text-white font-medium">{calculatedFine.state}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#94a3b8]">Vehicle:</span>
                        <span className="text-white font-medium">{calculatedFine.vehicle}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#94a3b8]">Violation:</span>
                        <span className="text-white font-medium">{calculatedFine.violation}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#94a3b8]">Section:</span>
                        <span className="text-[#00f0ff] font-medium">{calculatedFine.section}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#94a3b8]">Offence Type:</span>
                        <span className="text-white font-medium">
                          {calculatedFine.isRepeatOffence ? 'Repeat Offence' : 'First Offence'}
                        </span>
                      </div>
                    </div>

                    {calculatedFine.licenceSuspension > 0 && (
                      <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-yellow-500">License Suspension</p>
                          <p className="text-xs text-[#94a3b8] mt-1">
                            {calculatedFine.licenceSuspension} months suspension may apply
                          </p>
                        </div>
                      </div>
                    )}

                    {calculatedFine.imprisonment && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-red-500">Imprisonment</p>
                          <p className="text-xs text-[#94a3b8] mt-1">
                            {calculatedFine.imprisonment}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-[#2d3748]">
                      <p className="text-xs text-[#94a3b8] text-center">
                        ⚠️ Fines may vary based on state-specific amendments. Please verify with local traffic authorities.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-strong border-[#2d3748] h-full flex items-center justify-center">
                  <CardContent className="text-center py-12">
                    <Calculator className="w-16 h-16 text-[#94a3b8] mx-auto mb-4 opacity-50" />
                    <p className="text-[#94a3b8]">
                      Select violation details to calculate fine
                    </p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
