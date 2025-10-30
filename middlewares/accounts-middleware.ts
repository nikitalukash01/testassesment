import { Request, Response, NextFunction } from "express";
import * as schemas from "../schemas/accounts";

async function accountsMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.log(req.body);
  const validationResult = await schemas.AccountPayloadSchema.safeParseAsync(
    req.body
  );
  if (validationResult.error) {
    console.log(validationResult.error)
    return res.status(400).json({
      message: "Validation failed",
      errors: validationResult.error,
    });
  }

  next();
}

export { accountsMiddleware };
