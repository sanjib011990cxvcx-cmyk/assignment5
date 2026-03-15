import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib/data.json");

export function readData() {

  if (!fs.existsSync(filePath)) {
    return { users: [], expenses: [] };
  }

  const fileData = fs.readFileSync(filePath, "utf8");

  if (!fileData) {
    return { users: [], expenses: [] };
  }

  return JSON.parse(fileData);
}

export function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}