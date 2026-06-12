import * as fs from "fs/promises";

interface RejectedRecord {
  record: unknown;
  error: string;
}

export class RejectedWriter {
  private records: RejectedRecord[] = [];

  write(record: RejectedRecord): void {
    this.records.push(record);
  }

  async finalize(): Promise<void> {
    const lines = this.records.map((record) => JSON.stringify(record));

    await fs.writeFile("output/rejected.jsonl", lines.join("\n"));
  }
}