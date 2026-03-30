import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const documents = sqliteTable('documents', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull().default(''),
  createdAt: text('created_at').notNull().$defaultFn(() =>
    new Date().toISOString(),
  ),
  updatedAt: text('updated_at').notNull().$defaultFn(() =>
    new Date().toISOString(),
  ),
});

export type Document = typeof documents.$inferSelect;
export type NewDocument = typeof documents.$inferInsert;
