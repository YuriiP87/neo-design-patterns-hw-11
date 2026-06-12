import { AbstractHandler } from "../AbstractHandler";

export class TimestampParser extends AbstractHandler {
  protected process<T extends { timestamp: string }>(record: T): T {
    if (!record.timestamp) {
      throw new Error("Missing timestamp");
    }

    const date = new Date(record.timestamp);

    if (isNaN(date.getTime())) {
      throw new Error("Invalid timestamp");
    }

    return {
      ...record,
      timestamp: date.toISOString(),
    };
  }
}