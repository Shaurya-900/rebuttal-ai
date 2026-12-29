import type { NextConfig } from "next";

const config: NextConfig = {
  // Read at request time with readFileSync, so they must ship inside each serverless function (Vercel).
  outputFileTracingIncludes: { "/**": ["./fixtures/llm-cache/**", "./eval/results/report.json"] },
};

export default config;
