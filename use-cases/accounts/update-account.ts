import { AccountPayload, Account } from "../../domain/types/accounts";
import { getDb } from "../../infrastructure/db";
import { MongoResponse } from "../../domain/types/mongo";

type UpdateAccountInput = AccountPayload & { id: string };

const updateAccountUseCase = async (
  input: UpdateAccountInput
): Promise<MongoResponse<Account> | null> => {
  const db = await getDb();
  const { id, ...rest } = input;
  await db.collection("accounts").updateOne(
    { id },
    {
      $set: {
        ...rest,
        updatedAt: new Date(),
      },
    }
  );

  const account = await db.collection<Account>("accounts").findOne({
    id,
  });

  return account;
};

export default updateAccountUseCase;
