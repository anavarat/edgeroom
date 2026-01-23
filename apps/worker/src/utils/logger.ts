type DomainEventLog = {
  kind: string;
  roomId?: string;
  incidentKey?: string;
  taskId?: string;
  eventId?: string;
  messageId?: string;
  status?: string;
  meta?: Record<string, unknown>;
};

export function logger(event: DomainEventLog) {
  const payload = {
    ts: new Date().toISOString(),
    type: "domain_event",
    ...event,
  };
  console.log(JSON.stringify(payload));
}
