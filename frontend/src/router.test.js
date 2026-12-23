import { test } from "node:test";
import assert from "node:assert/strict";
import { pathFor, viewFor } from "./router.js";

test("every screen round-trips through its path", () => {
  for (const target of [{ view: "list" }, { view: "recipe", id: "a1" }, { view: "edit", id: "a1" }, { view: "draft", id: "d1" }, { view: "new" }, { view: "add" }, { view: "manage" }, { view: "languages" }, { view: "ai" }, { view: "shopping" }, { view: "catalog", id: "ingredients" }, { view: "catalog", id: "units" }, { view: "catalog", id: "recipe_tags" }, { view: "catalog", id: "ingredient_tags" }]) {
    assert.deepEqual(viewFor(pathFor(target)), target);
  }
});

test("the add screen carries a page address to import", () => {
  const url = "https://example.com/r?id=1&x=ä";
  const path = pathFor({ view: "add", url });
  assert.equal(path, "/add?url=https%3A%2F%2Fexample.com%2Fr%3Fid%3D1%26x%3D%C3%A4");
  const [route, search] = path.split("?");
  assert.deepEqual(viewFor(route, `?${search}`), { view: "add", url });
  assert.deepEqual(viewFor("/add", ""), { view: "add" });
});

test("unknown paths show the list", () => {
  assert.deepEqual(viewFor("/nonsense/x"), { view: "list" });
  assert.deepEqual(viewFor(undefined), { view: "list" });
});
