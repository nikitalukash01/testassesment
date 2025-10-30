import { z } from "zod";
import { ACCOUNTS_SCOPE_TYPE } from "../utils/constants";

const BaseModelSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date(),
});

const AccountPayloadSchema = z.object({
  name: z.string(),
  scope: z.enum([
    ACCOUNTS_SCOPE_TYPE.ACCOUNT,
    ACCOUNTS_SCOPE_TYPE.CHILD,
    ACCOUNTS_SCOPE_TYPE.PROSPECT,
  ]),
}).strict();

const AccountSchema = AccountPayloadSchema.and(BaseModelSchema);

export { AccountPayloadSchema, AccountSchema, BaseModelSchema };
