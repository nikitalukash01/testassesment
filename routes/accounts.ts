import { Router } from "express";
import { accountsMiddleware } from "../middlewares/accounts-middleware";
import * as usecases from "../use-cases/accounts";

const accountsRouter = Router();

accountsRouter.post("/accounts", accountsMiddleware, async (req, res) => {
  try {
    const result = await usecases.createAccountUseCase(req.body);
    const { _id, ...account } = result;
    res.status(201).json(account);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

accountsRouter.patch("/accounts/:id", accountsMiddleware, async (req, res) => {
  try {
    const result = await usecases.updateAccountUseCase({
      id: req.params.id,
      ...req.body,
    });
    if (!result) {
      return res.status(404).json({ message: "Account not found" });
    }
    const { _id, ...account } = result;
    res.status(200).json(account);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

accountsRouter.get("/accounts/statistics", async (req, res) => {
  try {
    const result = await usecases.getStatsUseCase();
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default accountsRouter;
