import fs from "fs";
import path from "path";

export type Submission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
  productDetails?: string;
  offer?: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "submissions.json");

async function ensureStore(): Promise<void> {
  await fs.promises.mkdir(dataDir, { recursive: true });
  try {
    await fs.promises.access(dataFile, fs.constants.F_OK);
  } catch {
    await fs.promises.writeFile(dataFile, JSON.stringify([], null, 2), "utf8");
  }
}

export async function saveSubmission(
  input: Omit<Submission, "id" | "createdAt">
): Promise<Submission> {
  await ensureStore();
  const raw = await fs.promises.readFile(dataFile, "utf8");
  const list: Submission[] = raw ? JSON.parse(raw) : [];

  const saved: Submission = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
    ...input,
  };

  list.push(saved);
  await fs.promises.writeFile(dataFile, JSON.stringify(list, null, 2), "utf8");
  return saved;
}
