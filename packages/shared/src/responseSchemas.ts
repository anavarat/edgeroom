// @edgeroom/shared/responseSchemas.ts
import { z } from "zod";
import { IncidentStatusSchema } from "./commonSchemas";
import { RoomSchema, RoomEventSchema, TaskSchema, ChatMessageSchema } from "./domainSchemas";

export const IncidentListItemSchema = z.object({
  incidentKey: z.string().min(1),
  incidentCreatedAt: z.string().min(1),
  status: IncidentStatusSchema,
  resolvedAt: z.string().nullable().optional(),
  room: RoomSchema,
});

export const IncidentDetailSchema = z.object({
  incidentKey: z.string().min(1),
  incidentCreatedAt: z.string().min(1),
  status: IncidentStatusSchema,
  resolvedAt: z.string().nullable().optional(),
  room: RoomSchema,
  events: z.array(RoomEventSchema),
  tasks: z.array(TaskSchema),
});

export const IncidentListResponseSchema = z.object({
  incidents: z.array(IncidentListItemSchema),
  limit: z.number().int(),
  offset: z.number().int(),
});

export const IncidentTriggerResponseSchema = z.object({
  created: z.boolean(),
  incidentKey: z.string().min(1),
  room: RoomSchema,
  event: RoomEventSchema.optional(),
});

export const IncidentCreateResponseSchema = IncidentTriggerResponseSchema;

export const IncidentUpdateResponseSchema = z.object({
  status: IncidentStatusSchema,
  resolvedAt: z.string().nullable().optional(),
});

export const RoomsListResponseSchema = z.object({
  rooms: z.array(RoomSchema),
});

export const RoomStateResponseSchema = z.object({
  room: RoomSchema,
  events: z.array(RoomEventSchema),
  tasks: z.array(TaskSchema),
  messages: z.array(ChatMessageSchema),
});

export const EventsListResponseSchema = z.object({
  events: z.array(RoomEventSchema),
});

export const TasksListResponseSchema = z.object({
  tasks: z.array(TaskSchema),
});

export const MessagesListResponseSchema = z.object({
  messages: z.array(ChatMessageSchema),
});

export const SuccessEnvelopeSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    data: dataSchema,
  });

export const ErrorEnvelopeSchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
    details: z.unknown().optional(),
  }),
});
