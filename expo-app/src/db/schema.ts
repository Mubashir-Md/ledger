export interface Syncable {
  updatedAt: number;
  version: number;
  deviceId: string;
  userId: string | null;
  deletedAt?: number;
}

export interface Event extends Syncable {
  id: string;
  rawText: string;
  source: 'text' | 'voice' | 'ocr';
  createdAt: number;
}

export interface Commitment extends Syncable {
  id: string;
  title: string;
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  createdAt: number;
}

export interface Reflection extends Syncable {
  id: string;
  title: string;
  summary: string;
  honoredCommitments: string; // Stored as JSON string of array
  pendingCommitments: string; // Stored as JSON string of array
  createdAt: number;
}

export interface Routine extends Syncable {
  id: string;
  title: string;
  description: string;
  schedule: string; // Stored as JSON string (e.g., cron or simple representation)
  timeOfDay: string;
  createdAt: number;
}

export const CREATE_EVENTS_TABLE = `
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY NOT NULL,
  rawText TEXT NOT NULL,
  source TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deviceId TEXT NOT NULL,
  userId TEXT,
  deletedAt INTEGER
);
`;

export const CREATE_COMMITMENTS_TABLE = `
CREATE TABLE IF NOT EXISTS commitments (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  frequency TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deviceId TEXT NOT NULL,
  userId TEXT,
  deletedAt INTEGER
);
`;

export const CREATE_REFLECTIONS_TABLE = `
CREATE TABLE IF NOT EXISTS reflections (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  honoredCommitments TEXT NOT NULL,
  pendingCommitments TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deviceId TEXT NOT NULL,
  userId TEXT,
  deletedAt INTEGER
);
`;

export const CREATE_ROUTINES_TABLE = `
CREATE TABLE IF NOT EXISTS routines (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  schedule TEXT NOT NULL,
  timeOfDay TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deviceId TEXT NOT NULL,
  userId TEXT,
  deletedAt INTEGER
);
`;

export interface Setting extends Syncable {
  key: string;
  value: string;
}

export const CREATE_SETTINGS_TABLE = `
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL,
  updatedAt INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  deviceId TEXT NOT NULL,
  userId TEXT,
  deletedAt INTEGER
);
`;
