import { NextResponse } from "next/server";
import { execSync } from "child_process";

export async function GET() {
  try {
    // Perform auto-sync code validation scan
    const lintOutput = execSync("npm run lint", { encoding: "utf8" });
    const typeCheckOutput = execSync("npx tsc --noEmit", { encoding: "utf8" });

    return NextResponse.json({
      status: "success",
      timestamp: new Date().toISOString(),
      details: {
        lint: lintOutput || "All lint checks passed.",
        typeCheck: typeCheckOutput || "TypeScript compile validation check passed.",
      },
    });
  } catch (error: unknown) {
    const err = error as { message?: string; stdout?: string; stderr?: string };
    return NextResponse.json(
      {
        status: "error",
        timestamp: new Date().toISOString(),
        message: err.message || "Auto-sync compatibility validation check failed.",
        output: err.stdout || err.stderr || "",
      },
      { status: 500 }
    );
  }
}
