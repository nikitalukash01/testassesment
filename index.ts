import express from "express";
import accountsRouter from "./routes/accounts";
import 'dotenv/config';

const app = express();

app.use(express.json());
app.use(accountsRouter);

app.listen(3000, (err) => {
  console.log(err || 'server listens');
});
