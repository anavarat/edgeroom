// edgeroom/apps/worker/src/handlers/rooms/tasks.ts
import { CreateTaskSchema, UpdateTaskSchema } from "@edgeroom/shared";
import { errorResponse, successResponse, zodIssues } from "../../utils/http";
import { logger } from "../../utils/logger";
import { broadcastToRoom } from "../../utils/roomDo";
import { createTask, listTasks, updateTask } from "../../services/tasksService";
import type { Ctx } from "./helpers";
import { requireRoom, parseJsonBody } from "./helpers";

/**
 * GET /api/rooms/:id/tasks
 * List tasks for a room.
 */
export async function listTasksHandler(c: Ctx) {
  const roomId = c.req.param("id");

  const r = await requireRoom(c, roomId);
  if (!r.ok) return r.res;

  const tasks = await listTasks(c.env, roomId);
  return successResponse(c, { tasks });
}

/**
 * POST /api/rooms/:id/tasks
 * Create a new task and broadcast it.
 */
export async function createTaskHandler(c: Ctx) {
  const roomId = c.req.param("id");

  const r = await requireRoom(c, roomId);
  if (!r.ok) return r.res;

  const body = await parseJsonBody(c);
  const parsed = CreateTaskSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(c, 400, "VALIDATION_ERROR", "Validation failed", zodIssues(parsed.error));
  }

  const task = await createTask(c.env, roomId, parsed.data);
  await broadcastToRoom(c.env, roomId, { kind: "task:created", task });

  logger({
    kind: "task:created",
    roomId,
    taskId: task.id,
  });
  return successResponse(c, task, 201);
}

/**
 * PATCH /api/rooms/:id/tasks/:taskId
 * Update a task and broadcast the change.
 */
export async function updateTaskHandler(c: Ctx) {
  const roomId = c.req.param("id");
  const taskId = c.req.param("taskId");

  const r = await requireRoom(c, roomId);
  if (!r.ok) return r.res;

  const body = await parseJsonBody(c);
  const parsed = UpdateTaskSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(c, 400, "VALIDATION_ERROR", "Validation failed", zodIssues(parsed.error));
  }

  const updated = await updateTask(c.env, roomId, taskId, parsed.data);
  if (!updated) return errorResponse(c, 404, "NOT_FOUND", "Task not found");

  await broadcastToRoom(c.env, roomId, { kind: "task:updated", task: updated });

  logger({
    kind: "task:updated",
    roomId,
    taskId: updated.id,
    status: updated.status,
  });
  return successResponse(c, updated);
}
