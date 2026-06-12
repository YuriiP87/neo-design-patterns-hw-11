import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord } from "../../models/DataRecord";

export class AmountParser extends AbstractHandler {
  protected process(record: TransactionRecord): TransactionRecord {
    if (record.amount === undefined || record.amount === null) {
      throw new Error("Missing amount");
    }

    const amount =
      typeof record.amount === "string"
        ? Number.parseFloat(record.amount)
        : record.amount;

    if (Number.isNaN(amount)) {
      throw new Error("Invalid amount");
    }

    return {
      ...record,
      amount,
    };
  }
}