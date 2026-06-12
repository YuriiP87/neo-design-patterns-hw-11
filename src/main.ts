import * as fs from "fs/promises";
import { AbstractHandler } from "./chain/AbstractHandler";
import { DataRecord, RecordType } from "./models/DataRecord";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";

const handlerMap: Record<RecordType, () => AbstractHandler> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

function isKnownRecordType(type: unknown): type is RecordType {
  return (
    type === "access_log" ||
    type === "transaction" ||
    type === "system_error"
  );
}

async function main(): Promise<void> {
  const rawData = await fs.readFile("src/data/records.json", "utf-8");
  const records: unknown[] = JSON.parse(rawData);

  const mediator = new ProcessingMediator();

  for (const record of records) {
    try {
      if (
        typeof record !== "object" ||
        record === null ||
        !("type" in record)
      ) {
        throw new Error("Invalid record structure");
      }

      const type = record.type;

      if (!isKnownRecordType(type)) {
        throw new Error("Unknown record type");
      }

      const chain = handlerMap[type];
      const processed = chain().handle(record as DataRecord);

      mediator.onSuccess(processed);
    } catch (error) {
      mediator.onRejected(
        record,
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }

  await mediator.finalize();

  console.log(`[INFO] Завантажено записів: ${records.length}`);
  console.log(`[INFO] Успішно оброблено: ${mediator.successCount}`);
  console.log(`[WARN] Відхилено з помилками: ${mediator.rejectedCount}`);
  console.log("[INFO] Звіт збережено у директорії output/");
}

main().catch((error) => {
  console.error("[ERROR]", error);
});