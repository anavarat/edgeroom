// @edgeroom/shared/ws/clientMessages.ts
import { z } from "zod";
import { PresenceSchema } from "../schemas";

export const WsHelloSchema = z.object({
  kind: z.literal("hello"),
  user: PresenceSchema,
});
