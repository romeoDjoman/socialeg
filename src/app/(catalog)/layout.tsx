import type { ReactNode } from "react";
import { connection } from "next/server";

export const instant = false;

export default async function CatalogLayout({ children }: { children: ReactNode }) {
  await connection();
  return children;
}
