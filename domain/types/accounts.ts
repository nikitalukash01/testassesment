import { z } from "zod";
import { AccountPayloadSchema } from "../../schemas/accounts";

export type AccountPayload = z.infer<typeof AccountPayloadSchema>;

export type Account = AccountPayload & {
  id: string;
  createdAt: Date;
  updatedAt?: Date;
};
