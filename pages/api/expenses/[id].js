import { readData, writeData } from "../../../lib/db";

export default function handler(req, res) {

  const { id } = req.query;

  const data = readData();

  if (req.method === "PUT") {

    const index = data.expenses.findIndex((e) => e.id == id);

    data.expenses[index] = {
      ...data.expenses[index],
      ...req.body
    };

    writeData(data);

    return res.status(200).json({ message: "Updated" });
  }

  if (req.method === "DELETE") {

    data.expenses = data.expenses.filter((e) => e.id != id);

    writeData(data);

    return res.status(200).json({ message: "Deleted" });
  }

  res.status(405).end();
}