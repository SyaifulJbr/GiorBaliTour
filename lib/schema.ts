import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, real, index } from "drizzle-orm/sqlite-core";

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    role: text("role", { enum: ["user", "admin"] }).default("user"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(
      sql`CURRENT_TIMESTAMP`
    ),
  },
  (table) => ({
    emailIdx: index("users_email_idx").on(table.email),
  })
);

export const cars = sqliteTable(
  "cars",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    capacity: integer("capacity").notNull(),
    transmission: text("transmission", {
      enum: ["manual", "automatic"],
    }).notNull(),
    pricePerDay: real("price_per_day").notNull(),
    imageFilename: text("image_filename").notNull(),
    description: text("description").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).default(
      sql`CURRENT_TIMESTAMP`
    ),
  },
  (table) => ({
    nameIdx: index("cars_name_idx").on(table.name),
  })
);

export const reviews = sqliteTable(
  "reviews",
  {
    id: text("id").primaryKey(),
    carId: text("car_id"),
    userId: text("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    userName: text("user_name").notNull(),
    comment: text("comment").notNull(),
    rating: integer("rating").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).default(
      sql`CURRENT_TIMESTAMP`
    ),
  },
  (table) => ({
    carIdIdx: index("reviews_car_id_idx").on(table.carId),
    userIdIdx: index("reviews_user_id_idx").on(table.userId),
    createdAtIdx: index("reviews_created_at_idx").on(table.createdAt),
  })
);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Car = typeof cars.$inferSelect;
export type NewCar = typeof cars.$inferInsert;

export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
