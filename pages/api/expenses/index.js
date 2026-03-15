import { readData, writeData } from "../../../lib/db";

export default function handler(req, res) {

  const data = readData();

  if (req.method === "GET") {
    return res.status(200).json(data.expenses);
  }

  if (req.method === "POST") {

    const newExpense = {
      id: Date.now(),
      ...req.body
    };

    data.expenses.push(newExpense);

    writeData(data);

    return res.status(201).json(newExpense);
  }

  res.status(405);
}