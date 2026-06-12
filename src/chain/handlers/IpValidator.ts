import { AbstractHandler } from "../AbstractHandler";
import { AccessLogRecord } from "../../models/DataRecord";

export class IpValidator extends AbstractHandler {
  protected process(record: AccessLogRecord): AccessLogRecord {
    const ipv4 =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

    if (typeof record.ip !== "string" || !ipv4.test(record.ip)) {
      throw new Error("Invalid IP address");
    }

    return record;
  }
}