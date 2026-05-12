import { pgTable, serial, varchar, text, timestamp, integer, pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum('role', ['Perawat', 'Admin_IPSRS', 'Teknisi']);
export const priorityEnum = pgEnum('priority', ['Darurat', 'Tinggi', 'Menengah', 'Rendah']);
export const statusEnum = pgEnum('status', ['Menunggu', 'Diproses', 'Selesai']);

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  role: roleEnum('role').notNull(),
});

export const tickets = pgTable('tickets', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  location: varchar('location', { length: 255 }).notNull(),
  priority: priorityEnum('priority').notNull(),
  status: statusEnum('status').notNull().default('Menunggu'),
  reporterId: integer('reporter_id').references(() => users.id).notNull(),
  technicianId: integer('technician_id').references(() => users.id),
  photoUrl: varchar('photo_url', { length: 512 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
