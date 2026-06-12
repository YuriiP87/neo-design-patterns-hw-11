import * as fs from "fs/promises";
import {
  AccessLogRecord,
  DataRecord,
  SystemErrorRecord,
  TransactionRecord,
} from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";

export class ProcessingMediator {
  private accessLogWriter = new AccessLogWriter();
  private transactionWriter = new TransactionWriter();
  private errorLogWriter = new ErrorLogWriter();
  private rejectedWriter = new RejectedWriter();

  public successCount = 0;
  public rejectedCount = 0;

  onSuccess(record: DataRecord): void {
    if (record.type === "access_log") {
      this.accessLogWriter.write(record as AccessLogRecord);
    }

    if (record.type === "transaction") {
      this.transactionWriter.write(record as TransactionRecord);
    }

    if (record.type === "system_error") {
      this.errorLogWriter.write(record as SystemErrorRecord);
    }

    this.successCount++;
  }

  onRejected(original: unknown, error: string): void {
    this.rejectedWriter.write({
      record: original,
      error,
    });

    this.rejectedCount++;
  }

  async finalize(): Promise<void> {
    await fs.mkdir("output", { recursive: true });

    await Promise.all([
      this.accessLogWriter.finalize(),
      this.transactionWriter.finalize(),
      this.errorLogWriter.finalize(),
      this.rejectedWriter.finalize(),
    ]);
  }
}