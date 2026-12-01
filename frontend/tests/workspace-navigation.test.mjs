import assert from "node:assert/strict";
import test from "node:test";
import {
  getOrganizationPath,
  getProjectPath,
  getProjectSectionPath,
  getWorkspaceReturnPath,
} from "../src/shared/config/routes.ts";
import { getLastOrganization, rememberOrganization } from "../src/entities/organization/model/organization-preference.ts";
import { getLastProject, rememberProject } from "../src/entities/project/model/project-preference.ts";
import { resolveEntryId } from "../src/shared/lib/resolve-entry-id.ts";
import { suggestProjectFields } from "../src/features/project/model/suggest-project-fields.ts";
import { projectSchema } from "../src/features/project/model/schemas/project.schema.ts";

test("choose a verified or verifiable preference, then a sole visible item", () => {
  const a = { id: "a" },
    b = { id: "b" };
  assert.equal(resolveEntryId([a, b], false, "b"), "b");
  assert.equal(resolveEntryId([a, b], false, "revoked"), null);
  assert.equal(resolveEntryId([a], false, "archived"), "a");
  assert.equal(resolveEntryId([a], true, null), null);
  assert.equal(resolveEntryId([a], true, "later-page"), "later-page");
  assert.equal(resolveEntryId([], false, null), null);
});

test("last project belongs to this account and organization, and storage can be unavailable", (t) => {
  const data = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => data.get(key) ?? null,
      setItem: (key, v) => data.set(key, v),
    },
  };
  t.after(() => delete globalThis.window);
  rememberOrganization("u", "a");
  rememberProject("u", "a", "p1");
  rememberProject("u", "b", "p2");
  assert.equal(getLastOrganization("u"), "a");
  assert.equal(getLastProject("u", "a"), "p1");
  assert.equal(getLastProject("u", "b"), "p2");
  assert.equal(getLastProject("other", "a"), null);
  Object.defineProperty(globalThis.window, "localStorage", {
    get() {
      throw new Error("disabled");
    },
  });
  assert.equal(getLastProject("u", "a"), null);
  rememberProject("u", "a", "p3");
});

test("suggest valid default identifiers for Russian, short, numeric and non-Latin names", () => {
  for (const name of [
    "Каталог",
    "A Б",
    "1",
    "12 задач",
    "工单",
    "💡",
    "Щ".repeat(100),
  ]) {
    const fields = suggestProjectFields(name);
    assert.equal(
      projectSchema.safeParse({ name, ...fields, description: "" }).success,
      true,
      name,
    );
  }
  assert.deepEqual(suggestProjectFields("Каталог"), {
    slug: "katalog",
    taskPrefix: "KAT",
  });
  assert.deepEqual(suggestProjectFields(" "), { slug: "", taskPrefix: "" });
});

test("returning from a task or project settings preserves the selected view", () => {
  const search = "section=members&view=list&task=preview";
  const path = getProjectPath("a", "p");
  assert.equal(getProjectSectionPath("a", "p", search), path + "?view=list");
  assert.equal(getProjectSectionPath("a", "p", search, "settings"), path + "?view=list&section=settings");
  assert.equal(getProjectSectionPath("a", "p"), path);
});

test("internal project and task links survive sign-in and other destinations use home", () => {
  const path = getProjectPath("my-org", "project");
  assert.equal(
    getWorkspaceReturnPath(path + "?view=list"),
    path + "?view=list",
  );
  assert.equal(
    getWorkspaceReturnPath(path + "/tasks/preview"),
    path + "/tasks/preview",
  );
  assert.equal(
    getWorkspaceReturnPath(getOrganizationPath("my-org", "archive")),
    "/organizations/my-org?section=archive",
  );
  assert.equal(getWorkspaceReturnPath("/settings"), "/settings");
  for (const value of [
    "/settings/../outside",
    null,
    "https://example.test",
    "//example.test",
    "/login",
    "/organizations/../outside",
  ])
    assert.equal(getWorkspaceReturnPath(value), "/");
});
