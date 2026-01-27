// @edgeroom/shared/commonSchemas.ts
import { z } from "zod";

export const PresenceSchema = z.object({
  userId: z.string().min(1),
  displayName: z.string().min(1).max(60),
});

export const EventTypeSchema = z.enum(["note", "status", "link"]);

export const TaskStatusSchema = z.enum(["open", "done"]);

export const IncidentStatusSchema = z.enum(["open", "resolved"]);
