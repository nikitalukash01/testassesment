import { Account } from "../../domain/types/accounts";
import { getDb } from "../../infrastructure/db";
import { ACCOUNTS_SCOPE_TYPE } from "../../utils/constants";

type GetStatsOutput = {
  accounts: Array<Account>;
  prospects: Array<Account>;
  children: Array<Account>;
};

const getStatsUseCase = async (): Promise<GetStatsOutput> => {
  const db = await getDb();
  const result = await db
    .collection("accounts")
    .aggregate([
      {
        $facet: {
          accounts: [{ $match: { scope: ACCOUNTS_SCOPE_TYPE.ACCOUNT } }, { $count: "count" }],
          prospects: [{ $match: { scope: ACCOUNTS_SCOPE_TYPE.PROSPECT } }, { $count: "count" }],
          children: [{ $match: { scope: ACCOUNTS_SCOPE_TYPE.CHILD } }, { $count: "count" }],
        },
      },
    ])
    .toArray();

  const counts = {
    accounts: result[0].accounts[0]?.count || 0,
    prospects: result[0].prospects[0]?.count || 0,
    children: result[0].children[0]?.count || 0,
  };

  console.log(counts);
  return counts;
};

export default getStatsUseCase;
