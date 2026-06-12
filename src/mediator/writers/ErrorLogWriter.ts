import * as fs from "fs/promises";
import { SystemErrorRecord } from "../../models/DataRecord";

export class ErrorLogWriter {
  private records: SystemErrorRecord[] = [];

  write(record: SystemErrorRecord): void {
    this.records.push(record);
  }

  async finalize(): Promise<void> {
    const lines = this.records.map((record) => JSON.stringify(record));

    await fs.writeFile("output/errors.jsonl", lines.join("\n"));
  }
}