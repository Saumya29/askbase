import assert from "node:assert/strict";
import { test } from "node:test";
import { filterSitemapUrls } from "../lib/crawl";

test("filterSitemapUrls keeps same-origin entries", () => {
  const kept = filterSitemapUrls(
    ["https://docs.example.com/a", "https://docs.example.com/b#intro", "/c"],
    "https://docs.example.com/sitemap.xml"
  );
  assert.deepEqual(kept, [
    "https://docs.example.com/a",
    "https://docs.example.com/b",
    "https://docs.example.com/c",
  ]);
});

test("filterSitemapUrls drops blank entries, other hosts, internal addresses and non-http schemes", () => {
  const kept = filterSitemapUrls(
    [
      "https://evil.example.net/page",
      "http://169.254.169.254/latest/meta-data/",
      "http://localhost:3000/admin",
      "http://docs.example.com/downgraded",
      "file:///etc/passwd",
      "",
      "   ",
    ],
    "https://docs.example.com/sitemap.xml"
  );
  assert.deepEqual(kept, []);
});
