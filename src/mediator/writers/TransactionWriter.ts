import * as fs from "fs/promises";
import { TransactionRecord } from "../../models/DataRecord";

export class TransactionWriter {
  private records: TransactionRecord[] = [];

  write(record: TransactionRecord): void {
    this.records.push(record);
  }

  async finalize(): Promise<void> {
    const header = "timestamp,amount,currency";

    const rows = this.records.map(
      (record) => `${record.timestamp},${record.amount},${record.currency}`
    );

    await fs.writeFile(
      "output/transactions.csv",
      [header, ...rows].join("\n")
    );
  }
}