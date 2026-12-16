import assert from "node:assert/strict";
import test from "node:test";
import { formatReleaseDate } from "../src/utils/releaseDate.js";

test("release dates keep the calendar day and omit missing or invalid dates", () => {
      assert.equal(formatReleaseDate("2005-06-10"), "June 10, 2005");
      assert.equal(formatReleaseDate("2024-02-29"), "February 29, 2024");
      for (const value of [undefined, null, "", "2023-02-29", "unknown"]) {
            assert.equal(formatReleaseDate(value), null);
      }
});
