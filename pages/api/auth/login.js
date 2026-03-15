

import { readData } from "../../../lib/db";

export default function handler(req, res) {

  const { email, password } = req.body;

  const data = readData();

    console.log("Login attempt:", email, password);
  console.log("Users in JSON:", data.users);

  const user = data.users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      error: "Invalid email or password"
    });
  }

  const token = user.id;

  res.status(200).json({
    message: "Login successful",
    token,
    user
  });
}