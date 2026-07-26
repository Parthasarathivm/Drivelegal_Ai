import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, extractToken } from '@/lib/auth';
import { db } from '@/db';
import { chatMessages, chatSessions, searchHistory } from '@/db/schema';
import { generateSessionId } from '@/lib/utils';

// Mock AI responses - In production, integrate with OpenAI/LangChain/RAG
const generateAIResponse = (message: string, userState?: string): string => {
  const lowerMessage = message.toLowerCase();

  // Helmet related queries
  if (lowerMessage.includes('helmet')) {
    return `🪖 **Helmet Rules in ${userState || 'India'}**\n\nAs per Section 129 of the Motor Vehicles Act:\n\n✓ Both rider and pillion passenger must wear ISI-marked helmets\n✓ Helmets must be properly fastened\n✓ Fine for violation: ₹1,000 (first offense)\n✓ Repeat offense: ₹2,000 + possible license suspension\n\n**Important:** Helmets must meet Bureau of Indian Standards (ISI) specifications. Non-ISI helmets are not accepted.\n\nStay safe! 🛡️`;
  }

  // Seatbelt queries
  if (lowerMessage.includes('seatbelt') || lowerMessage.includes('seat belt')) {
    return `🔒 **Seatbelt Rules**\n\nSection 194B - Motor Vehicles Act:\n\n✓ Driver and all passengers must wear seatbelts\n✓ Mandatory for both front and rear seats\n✓ Fine: ₹1,000 (first offense)\n✓ Repeat offense: ₹2,000\n\n**Child Safety:** Children under 14 must not sit in front seat. Use appropriate child restraints.\n\nBuckle up for safety! 🚗`;
  }

  // Speed limit queries
  if (lowerMessage.includes('speed') || lowerMessage.includes('limit')) {
    return `⚡ **Speed Limits in India**\n\nSection 183 - Speed Limit Violations:\n\n**City Roads:**\n• Light Motor Vehicles: 60 km/h\n• Heavy Vehicles: 40 km/h\n• Two-wheelers: 60 km/h\n\n**Highways:**\n• Light Motor Vehicles: 80-100 km/h\n• Heavy Vehicles: 60 km/h\n• Two-wheelers: 80 km/h\n\n**Fines:**\n• First offense: ₹2,000\n• Repeat offense: ₹4,000\n\nRespect speed limits - Save lives! 🛣️`;
  }

  // License queries
  if (lowerMessage.includes('license') || lowerMessage.includes('licence')) {
    return `📄 **Driving License Information**\n\nSection 181 - Driving Without License:\n\n**Requirements:**\n✓ Valid DL required for all motorized vehicles\n✓ Minimum age: 18 for cars, 16 for non-geared two-wheelers\n✓ Must carry original license while driving\n\n**Penalties:**\n• Driving without license: ₹5,000\n• Repeat offense: ₹10,000 + imprisonment\n\n**Types of Licenses:**\n• Learner's License (valid 6 months)\n• Permanent License (valid 20 years until age 50)\n• Commercial License (for commercial vehicles)\n\nDrive legal, drive safe! 🚦`;
  }

  // Insurance queries
  if (lowerMessage.includes('insurance')) {
    return `🛡️ **Vehicle Insurance**\n\nSection 196 - No Insurance:\n\n**Mandatory Requirements:**\n✓ Third-party insurance is mandatory for all vehicles\n✓ Must be renewed before expiry\n✓ Carry insurance documents while driving\n\n**Penalties:**\n• First offense: ₹2,000\n• Repeat offense: ₹4,000\n• Vehicle may be impounded\n\n**Coverage Types:**\n• Third-party (mandatory)\n• Comprehensive (recommended)\n• Own Damage coverage\n\nProtect yourself and others! 🔐`;
  }

  // Drunk driving queries
  if (lowerMessage.includes('drunk') || lowerMessage.includes('alcohol') || lowerMessage.includes('drinking')) {
    return `🍺 **Drunk Driving - Serious Offense**\n\nSection 185 - Driving Under Influence:\n\n**Legal Limits:**\n• Blood Alcohol Content (BAC): 30 mg per 100 ml\n• Zero tolerance in many states\n\n**Severe Penalties:**\n• First offense: ₹10,000 fine + 6 months imprisonment\n• Repeat offense: ₹15,000 fine + 2 years imprisonment\n• License suspension/cancellation\n\n**Remember:** If you drink, don't drive. If you drive, don't drink.\n\n🚫 Call a cab, use public transport, or designate a driver. Your life and others' lives matter!`;
  }

  // Mobile phone queries
  if (lowerMessage.includes('mobile') || lowerMessage.includes('phone') || lowerMessage.includes('call')) {
    return `📱 **Mobile Phone Usage While Driving**\n\nSection 177 - Mobile Usage:\n\n**Prohibited:**\n✗ Making or receiving calls\n✗ Texting or messaging\n✗ Using social media\n✗ Holding phone in hand\n\n**Allowed:**\n✓ Hands-free calling (Bluetooth)\n✓ Phone mounted on dashboard\n✓ Emergency calls (pull over first)\n\n**Penalties:**\n• First offense: ₹5,000\n• Repeat offense: ₹10,000\n\nIt can wait - your life can't! 🚗`;
  }

  // Pollution certificate queries
  if (lowerMessage.includes('pollution') || lowerMessage.includes('puc')) {
    return `🌫️ **Pollution Under Control (PUC)**\n\nSection 190 - PUC Certificate:\n\n**Requirements:**\n✓ Valid PUC certificate mandatory\n✓ Renewal: Every 6 months\n✓ Must be carried while driving\n\n**Penalties:**\n• No PUC: ₹1,000\n• Repeat offense: ₹2,000\n\n**Where to Get:**\n• Authorized PUC centers\n• Petrol pumps\n• Vehicle service centers\n\nProtect the environment! 🌍`;
  }

  // Parking queries
  if (lowerMessage.includes('parking')) {
    return `🅿️ **Parking Rules**\n\nSection 122 - Parking Violations:\n\n**Prohibited Zones:**\n✗ Near traffic signals\n✗ On footpaths\n✗ At bus stops\n✗ Near fire hydrants\n✗ On main roads (without designation)\n\n**Penalties:**\n• Improper parking: ₹500-₹1,000\n• Vehicle may be towed\n• Towing charges apply\n\nPark responsibly! 🚙`;
  }

  // Emergency vehicle queries
  if (lowerMessage.includes('ambulance') || lowerMessage.includes('emergency')) {
    return `🚑 **Emergency Vehicle Rules**\n\nSection 194E - Give Way to Emergency Vehicles:\n\n**Must Give Way To:**\n✓ Ambulances\n✓ Fire brigades\n✓ Police vehicles on duty\n✓ VIP motorcades (when required)\n\n**Penalties:**\n• Not giving way: ₹10,000\n\n**How to Give Way:**\n1. Move to the left side of the road\n2. Slow down or stop if needed\n3. Don't block intersections\n4. Resume driving only when safe\n\n**Emergency Numbers:**\n• Police: 100\n• Ambulance: 102/108\n• Fire: 101\n\nEvery second counts in emergencies! 🆘`;
  }

  // General greeting
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return `Hello! 👋 I'm your AI Road Safety Assistant.\n\nI can help you with:\n✓ Traffic rules and regulations\n✓ Fine calculations\n✓ License information\n✓ Insurance requirements\n✓ Road safety tips\n✓ Emergency contacts\n\nWhat would you like to know about ${userState ? userState + ' traffic laws' : 'Indian traffic laws'}?`;
  }

  // Default response
  return `I understand you're asking about "${message}".\n\nI can provide detailed information about:\n\n🪖 Helmet and safety rules\n🔒 Seatbelt regulations\n⚡ Speed limits\n📄 Driving license requirements\n🛡️ Vehicle insurance\n🚫 Drunk driving penalties\n📱 Mobile phone usage\n🌫️ Pollution certificates\n🅿️ Parking rules\n\nPlease ask me about any specific traffic rule or safety topic!\n\nYou can also try asking:\n• "What are the helmet rules?"\n• "How much is the fine for drunk driving?"\n• "Tell me about speed limits"\n• "What are seatbelt rules?"\n\nHow can I help you today? 😊`;
};

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const token = extractToken(request.headers.get('Authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { message, sessionId, history } = body;

    if (!message) {
      return NextResponse.json(
        { success: false, message: 'Message is required' },
        { status: 400 }
      );
    }

    // Get user info from database (to access state for context)
    const userStr = request.headers.get('X-User-Data');
    let userState = 'India';
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        userState = userData.state || 'India';
      } catch (e) {
        // Ignore parse errors
      }
    }

    // Generate AI response (mock for now)
    const aiResponse = generateAIResponse(message, userState);

    // Save to search history
    try {
      await db.insert(searchHistory).values({
        userId: payload.userId,
        query: message,
        language: 'en',
        resultsCount: 1,
        wasHelpful: null,
        sessionId: sessionId || generateSessionId(),
      });
    } catch (error) {
      console.error('Error saving search history:', error);
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
