import assert from "node:assert/strict";
import test from "node:test";
import { groupSearchResults } from "../src/utils/searchResults.js";

test("search keeps translated titles and identical IDs in separate media groups", () => {
      const results = groupSearchResults([
            { media_type: "movie", id: 7, title: "Dune", release_date: "2021-09-15", vote_average: 7.84 },
            { media_type: "tv", id: 7, original_name: "Dune", first_air_date: "2000-12-03" },
            { media_type: "person", id: 8, name: "Jane", profile_path: "/jane.jpg" },
            { media_type: "movie", id: null },
            { media_type: "collection", id: 9 },
      ], "Duna");

      assert.deepEqual(results.movie, [{
            value: "7", label: "Dune", year: "2021", rating: "7.8", image: "/noImage.jpg", keywords: ["Duna"],
      }]);
      assert.equal(results.tv[0].value, "7");
      assert.equal(results.tv[0].year, "2000");
      assert.equal(results.tv[0].rating, "");
      assert.equal(results.person[0].image, "https://image.tmdb.org/t/p/w185/jane.jpg");
      assert.equal(results.collection, undefined);
});
