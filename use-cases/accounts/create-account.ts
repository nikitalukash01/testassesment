import { AccountPayload, Account } from "../../domain/types/accounts";
import { getDb } from "../../infrastructure/db";
import { MongoResponse } from "../../domain/types/mongo";
import * as crypto from "crypto";

type CreateAccountInput = AccountPayload;

const createAccountUseCase = async (
  input: CreateAccountInput
): Promise<MongoResponse<Account>> => {
  const db = await getDb();

  const accountBody = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date(),
  };
  const result = await db.collection("accounts").insertOne(accountBody);

  console.log(accountBody);
  return { _id: result.insertedId, ...accountBody };
};

export default createAccountUseCase;
