# 🔌 API Documentation - DriveLegal AI

Complete API reference for DriveLegal AI platform.

**Base URL:** `https://your-domain.com/api`  
**Version:** 1.0.0  
**Authentication:** JWT Bearer Token

---

## 📑 Table of Contents

1. [Authentication](#authentication)
2. [User Management](#user-management)
3. [Chat](#chat)
4. [Traffic Laws](#traffic-laws)
5. [Fines](#fines)
6. [States](#states)
7. [Analytics](#analytics)
8. [Error Handling](#error-handling)

---

## 🔐 Authentication

### Register User

**Endpoint:** `POST /api/auth/register`

**Description:** Create a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "language": "en",
    "theme": "cyber-neon"
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Validation error
- `409` - Email already exists
- `500` - Server error

---

### Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and get JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "state": "Tamil Nadu",
    "language": "en",
    "theme": "cyber-neon"
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Invalid credentials
- `403` - Account deactivated
- `500` - Server error

---

### Request OTP

**Endpoint:** `POST /api/auth/request-otp`

**Description:** Request OTP for phone login

**Request Body:**
```json
{
  "phone": "9876543210",
  "type": "login"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "expiresIn": 300
}
```

---

### Verify OTP

**Endpoint:** `POST /api/auth/verify-otp`

**Description:** Verify OTP and login

**Request Body:**
```json
{
  "phone": "9876543210",
  "otp": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP verified",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

---

## 👤 User Management

### Get Profile

**Endpoint:** `GET /api/user/profile`

**Authentication:** Required

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "state": "Tamil Nadu",
    "district": "Chennai",
    "city": "Chennai",
    "language": "en",
    "theme": "cyber-neon",
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
}
```

---

### Update Profile

**Endpoint:** `POST /api/user/update-profile`

**Authentication:** Required

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "9876543210",
  "state": "Karnataka",
  "district": "Bangalore",
  "city": "Bangalore",
  "language": "hi",
  "theme": "road-safety-orange"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully"
}
```

---

### Update Location

**Endpoint:** `POST /api/user/update-location`

**Authentication:** Required

**Request Body:**
```json
{
  "state": "Maharashtra",
  "district": "Mumbai",
  "city": "Mumbai",
  "latitude": "19.0760",
  "longitude": "72.8777"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Location updated successfully"
}
```

---

## 💬 Chat

### Send Message

**Endpoint:** `POST /api/chat`

**Authentication:** Required

**Request Body:**
```json
{
  "message": "What are helmet rules in Tamil Nadu?",
  "sessionId": "session-123",
  "history": [
    {
      "role": "user",
      "content": "Previous message"
    },
    {
      "role": "assistant",
      "content": "Previous response"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "response": "🪖 Helmet Rules in Tamil Nadu\n\nAs per Section 129...",
  "timestamp": "2026-01-01T12:00:00.000Z",
  "sources": [
    {
      "section": "Section 129",
      "title": "Helmet Mandatory"
    }
  ]
}
```

---

### Get Chat Sessions

**Endpoint:** `GET /api/chat/sessions`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "sessions": [
    {
      "id": 1,
      "sessionId": "session-123",
      "title": "Helmet Rules Query",
      "language": "en",
      "messageCount": 5,
      "createdAt": "2026-01-01T10:00:00.000Z",
      "updatedAt": "2026-01-01T10:30:00.000Z"
    }
  ]
}
```

---

### Get Chat History

**Endpoint:** `GET /api/chat/history/:sessionId`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "messages": [
    {
      "id": 1,
      "role": "user",
      "content": "What are helmet rules?",
      "timestamp": "2026-01-01T10:00:00.000Z"
    },
    {
      "id": 2,
      "role": "assistant",
      "content": "Helmet rules...",
      "timestamp": "2026-01-01T10:00:05.000Z"
    }
  ]
}
```

---

## ⚖️ Traffic Laws

### Get All Laws

**Endpoint:** `GET /api/laws`

**Query Parameters:**
- `state` (optional): Filter by state
- `category` (optional): Filter by category
- `language` (optional): Response language
- `page` (optional): Page number
- `limit` (optional): Items per page

**Example:**
```
GET /api/laws?state=Tamil Nadu&category=helmet&language=en&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Helmet Mandatory for Two-Wheeler Riders",
      "description": "Every person driving or riding...",
      "section": "Section 129",
      "category": "helmet",
      "state": "Tamil Nadu",
      "applicableVehicles": ["bike", "scooter"],
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### Get Law by ID

**Endpoint:** `GET /api/laws/:id`

**Response:**
```json
{
  "success": true,
  "law": {
    "id": 1,
    "title": "Helmet Mandatory",
    "description": "...",
    "section": "Section 129",
    "category": "helmet",
    "relatedFines": [
      {
        "firstOffence": 1000,
        "repeatOffence": 2000
      }
    ]
  }
}
```

---

### Search Laws

**Endpoint:** `POST /api/laws/search`

**Request Body:**
```json
{
  "query": "helmet rules",
  "state": "Tamil Nadu",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "id": 1,
      "title": "Helmet Mandatory",
      "description": "...",
      "relevanceScore": 0.95
    }
  ]
}
```

---

## 💰 Fines

### Calculate Fine

**Endpoint:** `POST /api/fines/calculate`

**Request Body:**
```json
{
  "state": "Tamil Nadu",
  "vehicleType": "bike",
  "violation": "not-wearing-helmet",
  "isRepeatOffence": false
}
```

**Response:**
```json
{
  "success": true,
  "fine": {
    "violation": "Not wearing helmet",
    "section": "Section 129",
    "amount": 1000,
    "currency": "INR",
    "isRepeatOffence": false,
    "licenseSuspension": {
      "applicable": true,
      "duration": 90,
      "unit": "days"
    },
    "imprisonment": null,
    "courtRequired": false,
    "additionalInfo": "Helmets must be ISI-marked"
  }
}
```

---

### Get Fines by State

**Endpoint:** `GET /api/fines/:state`

**Response:**
```json
{
  "success": true,
  "fines": [
    {
      "violation": "Helmet violation",
      "firstOffence": 1000,
      "repeatOffence": 2000,
      "section": "Section 129"
    }
  ]
}
```

---

## 🗺️ States

### Get All States

**Endpoint:** `GET /api/states`

**Response:**
```json
{
  "success": true,
  "states": [
    {
      "id": 1,
      "name": "Tamil Nadu",
      "code": "TN",
      "capital": "Chennai",
      "rtoCode": "TN",
      "languageSupport": ["en", "ta"]
    }
  ]
}
```

---

### Get State Details

**Endpoint:** `GET /api/states/:stateId`

**Response:**
```json
{
  "success": true,
  "state": {
    "id": 1,
    "name": "Tamil Nadu",
    "code": "TN",
    "capital": "Chennai",
    "totalLaws": 150,
    "emergencyContacts": [
      {
        "type": "police",
        "number": "100"
      }
    ]
  }
}
```

---

## 📊 Analytics

### Get User Analytics

**Endpoint:** `GET /api/analytics/user`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "analytics": {
    "totalQueries": 50,
    "chatSessions": 10,
    "fineCalculations": 5,
    "bookmarkedLaws": 3,
    "mostSearchedCategory": "helmet",
    "preferredLanguage": "en",
    "activeTheme": "cyber-neon"
  }
}
```

---

### Track Event

**Endpoint:** `POST /api/analytics/track`

**Request Body:**
```json
{
  "eventType": "fine_calculation",
  "eventData": {
    "state": "Tamil Nadu",
    "violation": "helmet"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event tracked"
}
```

---

## 🔍 Search

### Global Search

**Endpoint:** `GET /api/search`

**Query Parameters:**
- `q`: Search query
- `type`: Type filter (laws, fines, all)
- `state`: State filter
- `language`: Response language

**Example:**
```
GET /api/search?q=helmet&type=all&state=Tamil Nadu&language=en
```

**Response:**
```json
{
  "success": true,
  "results": {
    "laws": [...],
    "fines": [...],
    "totalResults": 10
  }
}
```

---

## 📚 Bookmarks

### Add Bookmark

**Endpoint:** `POST /api/bookmarks`

**Authentication:** Required

**Request Body:**
```json
{
  "lawId": 1,
  "note": "Important for my bike"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Bookmark added",
  "bookmarkId": 1
}
```

---

### Get Bookmarks

**Endpoint:** `GET /api/bookmarks`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "bookmarks": [
    {
      "id": 1,
      "lawId": 1,
      "lawTitle": "Helmet Mandatory",
      "note": "Important for my bike",
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Delete Bookmark

**Endpoint:** `DELETE /api/bookmarks/:id`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "message": "Bookmark deleted"
}
```

---

## 🔔 Notifications

### Get Notifications

**Endpoint:** `GET /api/notifications`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "notifications": [
    {
      "id": 1,
      "title": "New Law Update",
      "message": "Speed limit rules updated in Tamil Nadu",
      "type": "update",
      "isRead": false,
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Mark as Read

**Endpoint:** `PUT /api/notifications/:id/read`

**Authentication:** Required

**Response:**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

## ❌ Error Handling

### Error Response Format

```json
{
  "success": false,
  "message": "Error message",
  "error": {
    "code": "ERROR_CODE",
    "details": "Detailed error information"
  }
}
```

### Common Error Codes

| Status Code | Error Code | Description |
|-------------|-----------|-------------|
| 400 | VALIDATION_ERROR | Invalid request data |
| 401 | UNAUTHORIZED | Missing or invalid token |
| 403 | FORBIDDEN | Insufficient permissions |
| 404 | NOT_FOUND | Resource not found |
| 409 | CONFLICT | Resource already exists |
| 429 | RATE_LIMIT_EXCEEDED | Too many requests |
| 500 | INTERNAL_ERROR | Server error |

---

## 🔑 Authentication

### JWT Token Format

**Header:**
```
Authorization: Bearer <token>
```

**Token Payload:**
```json
{
  "userId": 1,
  "email": "user@example.com",
  "role": "user",
  "iat": 1609459200,
  "exp": 1610064000
}
```

**Token Expiry:** 7 days

---

## 📊 Rate Limiting

**Limits:**
- Anonymous: 20 requests/minute
- Authenticated: 100 requests/minute
- Premium: 500 requests/minute

**Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1609459200
```

---

## 🧪 Testing

### Example cURL Requests

**Register:**
```bash
curl -X POST https://api.drivelegal.ai/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

**Login:**
```bash
curl -X POST https://api.drivelegal.ai/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

**Get Profile:**
```bash
curl -X GET https://api.drivelegal.ai/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Chat:**
```bash
curl -X POST https://api.drivelegal.ai/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What are helmet rules?"
  }'
```

---

## 📦 SDKs

### JavaScript/TypeScript

```typescript
import { DriveLegalClient } from '@drivelegal/sdk';

const client = new DriveLegalClient({
  apiKey: 'your-api-key',
  baseUrl: 'https://api.drivelegal.ai'
});

// Login
const { token, user } = await client.auth.login({
  email: 'user@example.com',
  password: 'password'
});

// Chat
const response = await client.chat.send({
  message: 'What are helmet rules?'
});

// Calculate Fine
const fine = await client.fines.calculate({
  state: 'Tamil Nadu',
  violation: 'helmet'
});
```

---

## 🔄 Webhooks

### Register Webhook

**Endpoint:** `POST /api/webhooks`

**Request Body:**
```json
{
  "url": "https://your-server.com/webhook",
  "events": ["law.updated", "fine.changed"],
  "secret": "webhook-secret"
}
```

### Webhook Events

- `law.created` - New law added
- `law.updated` - Law modified
- `law.deleted` - Law removed
- `fine.changed` - Fine amount updated
- `user.registered` - New user signup
- `chat.message` - New chat message

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- All amounts are in INR (Indian Rupees)
- Pagination starts at page 1
- Default limit is 20 items per page
- Maximum limit is 100 items per page

---

## 🆘 Support

**API Issues:** api-support@drivelegal.ai  
**Documentation:** https://docs.drivelegal.ai  
**Status Page:** https://status.drivelegal.ai

---

**Last Updated:** January 2026  
**Version:** 1.0.0
