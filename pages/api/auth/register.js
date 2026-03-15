import { readData, writeData } from "../../../lib/db";

export default function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, password } = req.body;

  const data = readData();

  const existingUser = data.users.find(u => u.email === email);

  if (existingUser) {
    return res.status(400).json({ error: "User already exists" });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password
  };

  data.users.push(newUser);

  writeData(data);

  console.log("User saved to file:", newUser);

  res.status(201).json({
    message: "User registered successfully"
  });
}