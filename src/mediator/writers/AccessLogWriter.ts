import * as fs from "fs/promises";
import { AccessLogRecord } from "../../models/DataRecord";

export class AccessLogWriter {
  private records: AccessLogRecord[] = [];

  write(record: AccessLogRecord): void {
    this.records.push(record);
  }

  async finalize(): Promise<void> {
    await fs.writeFile(
      "output/access_logs.json",
      JSON.stringify(this.records, null, 2)
    );
  }
}