import { pgTable, text, serial, timestamp, boolean, integer, jsonb, varchar, unique, index } from 'drizzle-orm/pg-core';

// Users Table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  password: text('password'), // Nullable for OAuth users
  phone: varchar('phone', { length: 20 }),
  role: varchar('role', { length: 50 }).notNull().default('user'), // user, admin
  avatar: text('avatar'),
  language: varchar('language', { length: 10 }).default('en'), // en, hi, ta, ml, te
  theme: varchar('theme', { length: 50 }).default('cyber-neon'), // Theme preference
  isVerified: boolean('is_verified').default(false),
  isActive: boolean('is_active').default(true),
  googleId: varchar('google_id', { length: 255 }),
  state: varchar('state', { length: 100 }), // User's state
  district: varchar('district', { length: 100 }), // User's district
  city: varchar('city', { length: 100 }), // User's city
  latitude: text('latitude'),
  longitude: text('longitude'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  emailIdx: index('users_email_idx').on(table.email),
}));

// OTP Table for authentication
export const otps = pgTable('otps', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }),
  phone: varchar('phone', { length: 20 }),
  otp: varchar('otp', { length: 6 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(), // login, forgot_password
  expiresAt: timestamp('expires_at').notNull(),
  isUsed: boolean('is_used').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// States Table
export const states = pgTable('states', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  nameHi: varchar('name_hi', { length: 100 }),
  nameTa: varchar('name_ta', { length: 100 }),
  nameMl: varchar('name_ml', { length: 100 }),
  nameTe: varchar('name_te', { length: 100 }),
  code: varchar('code', { length: 10 }).notNull().unique(),
  capital: varchar('capital', { length: 100 }),
  rtoCode: varchar('rto_code', { length: 10 }),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Traffic Laws Table
export const trafficLaws = pgTable('traffic_laws', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  titleHi: text('title_hi'),
  titleTa: text('title_ta'),
  titleMl: text('title_ml'),
  titleTe: text('title_te'),
  description: text('description').notNull(),
  descriptionHi: text('description_hi'),
  descriptionTa: text('description_ta'),
  descriptionMl: text('description_ml'),
  descriptionTe: text('description_te'),
  section: varchar('section', { length: 100 }), // e.g., "Section 194F"
  category: varchar('category', { length: 100 }), // helmet, seatbelt, speed, license, etc.
  stateId: integer('state_id'), // null for national laws
  applicableVehicles: jsonb('applicable_vehicles'), // ['bike', 'car', 'truck']
  isActive: boolean('is_active').default(true),
  sourceDocument: text('source_document'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Fines Table
export const fines = pgTable('fines', {
  id: serial('id').primaryKey(),
  lawId: integer('law_id').references(() => trafficLaws.id),
  stateId: integer('state_id').references(() => states.id),
  violation: text('violation').notNull(),
  violationHi: text('violation_hi'),
  violationTa: text('violation_ta'),
  violationMl: text('violation_ml'),
  violationTe: text('violation_te'),
  section: varchar('section', { length: 100 }),
  vehicleType: varchar('vehicle_type', { length: 50 }), // bike, car, truck, bus, etc.
  firstOffenceFine: integer('first_offence_fine').notNull(),
  repeatOffenceFine: integer('repeat_offence_fine'),
  licenseSuspensionDays: integer('license_suspension_days'),
  imprisonment: text('imprisonment'),
  courtRequired: boolean('court_required').default(false),
  additionalInfo: text('additional_info'),
  additionalInfoHi: text('additional_info_hi'),
  additionalInfoTa: text('additional_info_ta'),
  additionalInfoMl: text('additional_info_ml'),
  additionalInfoTe: text('additional_info_te'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  violationIdx: index('fines_violation_idx').on(table.violation),
}));

// Documents Table (for PDF storage and RAG)
export const documents = pgTable('documents', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  fileUrl: text('file_url').notNull(),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  fileSize: integer('file_size'),
  fileType: varchar('file_type', { length: 50 }),
  category: varchar('category', { length: 100 }), // motor_vehicle_act, state_rules, etc.
  stateId: integer('state_id').references(() => states.id),
  uploadedBy: integer('uploaded_by').references(() => users.id),
  status: varchar('status', { length: 50 }).default('pending'), // pending, processing, completed, failed
  processedPages: integer('processed_pages').default(0),
  totalPages: integer('total_pages'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Embeddings Table (for vector search - stores reference to Qdrant)
export const embeddings = pgTable('embeddings', {
  id: serial('id').primaryKey(),
  documentId: integer('document_id').references(() => documents.id),
  chunkId: varchar('chunk_id', { length: 255 }).notNull(), // UUID in Qdrant
  pageNumber: integer('page_number'),
  chunkIndex: integer('chunk_index'),
  textContent: text('text_content').notNull(),
  textContentHi: text('text_content_hi'),
  textContentTa: text('text_content_ta'),
  textContentMl: text('text_content_ml'),
  textContentTe: text('text_content_te'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  documentIdx: index('embeddings_document_idx').on(table.documentId),
}));

// Search History Table
export const searchHistory = pgTable('search_history', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  query: text('query').notNull(),
  language: varchar('language', { length: 10 }),
  resultsCount: integer('results_count'),
  wasHelpful: boolean('was_helpful'),
  sessionId: varchar('session_id', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('search_history_user_idx').on(table.userId),
}));

// Bookmarks Table
export const bookmarks = pgTable('bookmarks', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  lawId: integer('law_id').references(() => trafficLaws.id),
  fineId: integer('fine_id').references(() => fines.id),
  note: text('note'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userLawIdx: unique('user_law_unique').on(table.userId, table.lawId),
}));

// Chat Sessions Table
export const chatSessions = pgTable('chat_sessions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  sessionId: varchar('session_id', { length: 255 }).notNull().unique(),
  title: varchar('title', { length: 255 }),
  language: varchar('language', { length: 10 }).default('en'),
  isActive: boolean('is_active').default(true),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('chat_sessions_user_idx').on(table.userId),
}));

// Chat Messages Table
export const chatMessages = pgTable('chat_messages', {
  id: serial('id').primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).references(() => chatSessions.sessionId).notNull(),
  userId: integer('user_id').references(() => users.id),
  role: varchar('role', { length: 50 }).notNull(), // user, assistant, system
  content: text('content').notNull(),
  language: varchar('language', { length: 10 }),
  sources: jsonb('sources'), // Array of document references
  voiceInput: boolean('voice_input').default(false),
  voiceOutput: boolean('voice_output').default(false),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  sessionIdx: index('chat_messages_session_idx').on(table.sessionId),
}));

// Notifications Table
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  title: varchar('title', { length: 255 }).notNull(),
  titleHi: varchar('title_hi', { length: 255 }),
  titleTa: varchar('title_ta', { length: 255 }),
  titleMl: varchar('title_ml', { length: 255 }),
  titleTe: varchar('title_te', { length: 255 }),
  message: text('message').notNull(),
  messageHi: text('message_hi'),
  messageTa: text('message_ta'),
  messageMl: text('message_ml'),
  messageTe: text('message_te'),
  type: varchar('type', { length: 50 }), // info, warning, alert, update
  isRead: boolean('is_read').default(false),
  link: text('link'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('notifications_user_idx').on(table.userId),
}));

// Feedback Table
export const feedback = pgTable('feedback', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  sessionId: varchar('session_id', { length: 255 }),
  messageId: integer('message_id').references(() => chatMessages.id),
  rating: integer('rating'), // 1-5
  comment: text('comment'),
  type: varchar('type', { length: 50 }), // accuracy, helpfulness, speed, ui
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Analytics Table
export const analytics = pgTable('analytics', {
  id: serial('id').primaryKey(),
  eventType: varchar('event_type', { length: 100 }).notNull(), // page_view, search, chat, fine_calculator
  userId: integer('user_id').references(() => users.id),
  sessionId: varchar('session_id', { length: 255 }),
  eventData: jsonb('event_data'),
  userAgent: text('user_agent'),
  ipAddress: varchar('ip_address', { length: 50 }),
  location: jsonb('location'), // {state, city, country}
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  eventIdx: index('analytics_event_idx').on(table.eventType),
  createdIdx: index('analytics_created_idx').on(table.createdAt),
}));

// Emergency Contacts Table
export const emergencyContacts = pgTable('emergency_contacts', {
  id: serial('id').primaryKey(),
  stateId: integer('state_id').references(() => states.id),
  district: varchar('district', { length: 100 }),
  city: varchar('city', { length: 100 }),
  type: varchar('type', { length: 50 }).notNull(), // police, ambulance, hospital, traffic_helpline
  name: varchar('name', { length: 255 }).notNull(),
  nameHi: varchar('name_hi', { length: 255 }),
  nameTa: varchar('name_ta', { length: 255 }),
  nameMl: varchar('name_ml', { length: 255 }),
  nameTe: varchar('name_te', { length: 255 }),
  phone: varchar('phone', { length: 20 }).notNull(),
  alternatePhone: varchar('alternate_phone', { length: 20 }),
  email: varchar('email', { length: 255 }),
  address: text('address'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Audit Logs Table
export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  action: varchar('action', { length: 100 }).notNull(), // login, logout, update_profile, admin_action
  tableName: varchar('table_name', { length: 100 }),
  recordId: integer('record_id'),
  changes: jsonb('changes'),
  ipAddress: varchar('ip_address', { length: 50 }),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('audit_logs_user_idx').on(table.userId),
  actionIdx: index('audit_logs_action_idx').on(table.action),
}));

// Password Reset Tokens
export const passwordResetTokens = pgTable('password_reset_tokens', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  isUsed: boolean('is_used').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
