// edgeroom/packages/shared/src/types.ts
import { z } from "zod";

import { RoomSchema, RoomEventSchema, TaskSchema, ChatMessageSchema } from "./domainSchemas";
import { PresenceSchema, IncidentStatusSchema } from "./commonSchemas";
import {
  CreateRoomSchema,
  CreateEventSchema,
  CreateTaskSchema,
  UpdateTaskSchema,
  IncidentTriggerSchema,
  IncidentCreateSchema,
  IncidentUpdateSchema,
  CreateChatMessageSchema,
} from "./apiSchemas";
import {
  IncidentListItemSchema,
  IncidentDetailSchema,
  IncidentListResponseSchema,
  IncidentTriggerResponseSchema,
  IncidentCreateResponseSchema,
  IncidentUpdateResponseSchema,
  RoomsListResponseSchema,
  RoomStateResponseSchema,
  EventsListResponseSchema,
  TasksListResponseSchema,
  MessagesListResponseSchema,
  ErrorEnvelopeSchema,
} from "./responseSchemas";
import { WsHelloSchema } from "./ws/clientMessages";
import { WsServerMessageSchema } from "./ws/serverMessages";

export type Presence = z.infer<typeof PresenceSchema>;
export type Room = z.infer<typeof RoomSchema>;
export type RoomEvent = z.infer<typeof RoomEventSchema>;
export type Task = z.infer<typeof TaskSchema>;
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export type CreateRoomInput = z.infer<typeof CreateRoomSchema>;
export type CreateEventInput = z.infer<typeof CreateEventSchema>;
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type IncidentTriggerInput = z.infer<typeof IncidentTriggerSchema>;
export type IncidentCreateInput = z.infer<typeof IncidentCreateSchema>;
export type IncidentStatus = z.infer<typeof IncidentStatusSchema>;
export type IncidentUpdateInput = z.infer<typeof IncidentUpdateSchema>;
export type CreateChatMessageInput = z.infer<typeof CreateChatMessageSchema>;

export type IncidentListItem = z.infer<typeof IncidentListItemSchema>;
export type IncidentDetail = z.infer<typeof IncidentDetailSchema>;

export type IncidentListResponse = z.infer<typeof IncidentListResponseSchema>;
export type IncidentTriggerResponse = z.infer<typeof IncidentTriggerResponseSchema>;
export type IncidentCreateResponse = z.infer<typeof IncidentCreateResponseSchema>;
export type IncidentUpdateResponse = z.infer<typeof IncidentUpdateResponseSchema>;

export type RoomsListResponse = z.infer<typeof RoomsListResponseSchema>;
export type RoomStateResponse = z.infer<typeof RoomStateResponseSchema>;
export type EventsListResponse = z.infer<typeof EventsListResponseSchema>;
export type TasksListResponse = z.infer<typeof TasksListResponseSchema>;
export type MessagesListResponse = z.infer<typeof MessagesListResponseSchema>;

export type SuccessEnvelope<T> = { success: true; data: T };
export type ErrorEnvelope = z.infer<typeof ErrorEnvelopeSchema>;

export type WsClientHello = z.infer<typeof WsHelloSchema>;
export type WsServerMessage = z.infer<typeof WsServerMessageSchema>;


  



