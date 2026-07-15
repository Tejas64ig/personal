import "@testing-library/jest-dom/vitest";

// Test-only defaults so the eagerly-validated public env config does not throw
// when a module imports lib/config/env during tests. Does not affect app or
// backend behavior (production still validates real values at build/runtime).
process.env.NEXT_PUBLIC_ANNIVERSARY_DATE ||= "2026-06-08";
process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||= "demo";
