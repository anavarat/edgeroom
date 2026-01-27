// @edgeroom/shared/ws/clientMessages.ts
import { z } from "zod";
import { PresenceSchema } from "../commonSchemas";

export const WsHelloSchema = z.object({
  kind: z.literal("hello"),
  user: PresenceSchema,
});
