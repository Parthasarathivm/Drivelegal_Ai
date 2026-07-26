import { db } from './index';
import { states, trafficLaws, fines, emergencyContacts } from './schema';
import { hashPassword } from '@/lib/auth';

async function seed() {
  console.log('🌱 Seeding database...');

  try {
    // Seed Indian States
    console.log('📍 Seeding states...');
    const indianStates = [
      { name: 'Andhra Pradesh', code: 'AP', capital: 'Amaravati', rtoCode: 'AP' },
      { name: 'Arunachal Pradesh', code: 'AR', capital: 'Itanagar', rtoCode: 'AR' },
      { name: 'Assam', code: 'AS', capital: 'Dispur', rtoCode: 'AS' },
      { name: 'Bihar', code: 'BR', capital: 'Patna', rtoCode: 'BR' },
      { name: 'Chhattisgarh', code: 'CG', capital: 'Raipur', rtoCode: 'CG' },
      { name: 'Goa', code: 'GA', capital: 'Panaji', rtoCode: 'GA' },
      { name: 'Gujarat', code: 'GJ', capital: 'Gandhinagar', rtoCode: 'GJ' },
      { name: 'Haryana', code: 'HR', capital: 'Chandigarh', rtoCode: 'HR' },
      { name: 'Himachal Pradesh', code: 'HP', capital: 'Shimla', rtoCode: 'HP' },
      { name: 'Jharkhand', code: 'JH', capital: 'Ranchi', rtoCode: 'JH' },
      { name: 'Karnataka', code: 'KA', capital: 'Bengaluru', rtoCode: 'KA' },
      { name: 'Kerala', code: 'KL', capital: 'Thiruvananthapuram', rtoCode: 'KL' },
      { name: 'Madhya Pradesh', code: 'MP', capital: 'Bhopal', rtoCode: 'MP' },
      { name: 'Maharashtra', code: 'MH', capital: 'Mumbai', rtoCode: 'MH' },
      { name: 'Manipur', code: 'MN', capital: 'Imphal', rtoCode: 'MN' },
      { name: 'Meghalaya', code: 'ML', capital: 'Shillong', rtoCode: 'ML' },
      { name: 'Mizoram', code: 'MZ', capital: 'Aizawl', rtoCode: 'MZ' },
      { name: 'Nagaland', code: 'NL', capital: 'Kohima', rtoCode: 'NL' },
      { name: 'Odisha', code: 'OR', capital: 'Bhubaneswar', rtoCode: 'OD' },
      { name: 'Punjab', code: 'PB', capital: 'Chandigarh', rtoCode: 'PB' },
      { name: 'Rajasthan', code: 'RJ', capital: 'Jaipur', rtoCode: 'RJ' },
      { name: 'Sikkim', code: 'SK', capital: 'Gangtok', rtoCode: 'SK' },
      { name: 'Tamil Nadu', code: 'TN', capital: 'Chennai', rtoCode: 'TN' },
      { name: 'Telangana', code: 'TG', capital: 'Hyderabad', rtoCode: 'TG' },
      { name: 'Tripura', code: 'TR', capital: 'Agartala', rtoCode: 'TR' },
      { name: 'Uttar Pradesh', code: 'UP', capital: 'Lucknow', rtoCode: 'UP' },
      { name: 'Uttarakhand', code: 'UK', capital: 'Dehradun', rtoCode: 'UK' },
      { name: 'West Bengal', code: 'WB', capital: 'Kolkata', rtoCode: 'WB' },
      { name: 'Delhi', code: 'DL', capital: 'New Delhi', rtoCode: 'DL' },
      { name: 'Puducherry', code: 'PY', capital: 'Puducherry', rtoCode: 'PY' },
    ];

    await db.insert(states).values(indianStates).onConflictDoNothing();

    // Get state IDs
    const allStates = await db.select().from(states);
    const stateMap = new Map(allStates.map(s => [s.name, s.id]));

    // Seed Traffic Laws
    console.log('⚖️ Seeding traffic laws...');
    const laws = [
      {
        title: 'Helmet Mandatory for Two-Wheeler Riders',
        description: 'Every person driving or riding (otherwise than in a side car, on a motor cycle of any class or description) shall, while in a public place, wear protective headgear conforming to the standards of Bureau of Indian Standards.',
        section: 'Section 129',
        category: 'helmet',
        applicableVehicles: ['bike', 'scooter', 'motorcycle'],
        isActive: true,
      },
      {
        title: 'Seatbelt Compulsory',
        description: 'No person shall drive a motor vehicle or cause or allow a motor vehicle to be driven in any public place unless all the occupants of the vehicle are wearing seat belts while the vehicle is in motion.',
        section: 'Section 194B',
        category: 'seatbelt',
        applicableVehicles: ['car', 'suv', 'truck'],
        isActive: true,
      },
      {
        title: 'Speed Limit Regulations',
        description: 'No person shall drive a motor vehicle in any public place at a speed exceeding the maximum speed limit fixed.',
        section: 'Section 183',
        category: 'speed',
        applicableVehicles: ['bike', 'car', 'truck', 'bus'],
        isActive: true,
      },
      {
        title: 'Valid Driving License Required',
        description: 'No person shall drive a motor vehicle in any public place unless he holds an effective driving licence issued to him authorising him to drive the vehicle.',
        section: 'Section 181',
        category: 'license',
        applicableVehicles: ['bike', 'car', 'truck', 'bus'],
        isActive: true,
      },
      {
        title: 'Vehicle Insurance Mandatory',
        description: 'No person shall use, except as a passenger, or cause or allow any other person to use, a motor vehicle in a public place, unless there is in force in relation to the use of the vehicle by that person or that other person, as the case may be, a policy of insurance.',
        section: 'Section 196',
        category: 'insurance',
        applicableVehicles: ['bike', 'car', 'truck', 'bus'],
        isActive: true,
      },
    ];

    await db.insert(trafficLaws).values(laws).onConflictDoNothing();

    // Get law IDs
    const allLaws = await db.select().from(trafficLaws);

    // Seed Fines
    console.log('💰 Seeding fines...');
    const fineData = [
      {
        violation: 'Not wearing helmet',
        section: 'Section 129',
        vehicleType: 'bike',
        firstOffenceFine: 1000,
        repeatOffenceFine: 2000,
        licenseSuspensionDays: 90,
        isActive: true,
      },
      {
        violation: 'Not wearing seatbelt',
        section: 'Section 194B',
        vehicleType: 'car',
        firstOffenceFine: 1000,
        repeatOffenceFine: 2000,
        licenseSuspensionDays: 0,
        isActive: true,
      },
      {
        violation: 'Over speeding',
        section: 'Section 183',
        vehicleType: 'all',
        firstOffenceFine: 2000,
        repeatOffenceFine: 4000,
        licenseSuspensionDays: 0,
        isActive: true,
      },
      {
        violation: 'Driving without license',
        section: 'Section 181',
        vehicleType: 'all',
        firstOffenceFine: 5000,
        repeatOffenceFine: 10000,
        imprisonment: 'Up to 3 months',
        isActive: true,
      },
      {
        violation: 'Driving without insurance',
        section: 'Section 196',
        vehicleType: 'all',
        firstOffenceFine: 2000,
        repeatOffenceFine: 4000,
        imprisonment: 'Up to 3 months',
        isActive: true,
      },
      {
        violation: 'Drunk driving',
        section: 'Section 185',
        vehicleType: 'all',
        firstOffenceFine: 10000,
        repeatOffenceFine: 15000,
        licenseSuspensionDays: 180,
        imprisonment: '6 months to 2 years',
        isActive: true,
      },
      {
        violation: 'Mobile phone usage while driving',
        section: 'Section 177',
        vehicleType: 'all',
        firstOffenceFine: 5000,
        repeatOffenceFine: 10000,
        isActive: true,
      },
    ];

    await db.insert(fines).values(fineData).onConflictDoNothing();

    // Seed Emergency Contacts
    console.log('🚨 Seeding emergency contacts...');
    const emergencyData = [
      {
        type: 'police',
        name: 'Police Emergency',
        phone: '100',
        isActive: true,
      },
      {
        type: 'ambulance',
        name: 'Ambulance Service',
        phone: '102',
        isActive: true,
      },
      {
        type: 'ambulance',
        name: 'Emergency Ambulance',
        phone: '108',
        isActive: true,
      },
      {
        type: 'hospital',
        name: 'Fire Department',
        phone: '101',
        isActive: true,
      },
      {
        type: 'traffic_helpline',
        name: 'Traffic Police Helpline',
        phone: '1073',
        isActive: true,
      },
      {
        type: 'traffic_helpline',
        name: 'National Highway Authority',
        phone: '1033',
        isActive: true,
      },
    ];

    await db.insert(emergencyContacts).values(emergencyData).onConflictDoNothing();

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run seed if called directly
if (require.main === module) {
  seed()
    .then(() => {
      console.log('🎉 Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}

export default seed;
