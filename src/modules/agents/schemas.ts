import { z } from "zod";

export const agentsInsertSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(80, { message: "Name is too long" }),
  instructions: z
    .string()
    .trim()
    .min(1, { message: "Instructions are required" })
    .max(4000, { message: "Instructions are too long" }),
});

export const agentsUpdateSchema = agentsInsertSchema.extend({
  id: z.string().min(1, { message: "Id is required" }).max(64),
});
