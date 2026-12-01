import assert from "node:assert/strict";
import test from "node:test";
import { projectSchema } from "../src/features/project/model/schemas/project.schema.ts";
import { getChangedProjectFields } from "../src/features/project/model/get-changed-project-fields.ts";
import { moveStatus } from "../src/features/project/model/move-status.ts";
import { getProjectPath } from "../src/shared/config/routes.ts";

const fields = {
  name: "Проект",
  slug: "web-app",
  taskPrefix: "task-WEB",
  description: "",
};

test("project fields follow API limits and normalize blank descriptions to null", () => {
  assert.equal(projectSchema.parse(fields).description, null);
  for (const overrides of [
    { slug: "a" },
    { slug: "Web" },
    { slug: "a--b" },
    { taskPrefix: "1X" },
    { taskPrefix: "a-" },
    { name: " " },
  ]) {
    assert.equal(
      projectSchema.safeParse({ ...fields, ...overrides }).success,
      false,
    );
  }
  assert.equal(projectSchema.parse({ ...fields, name: "  А  " }).name, "А");
});

test("PATCH omits unchanged values and preserves explicit description clearing", () => {
  const after = projectSchema.parse(fields);
  assert.deepEqual(
    getChangedProjectFields({ ...after, description: "Старый текст" }, after),
    { description: null },
  );
  assert.deepEqual(getChangedProjectFields(after, after), {});
});

test("moving a status retains every ID in a new array and respects both ends", () => {
  const ids = ["a", "b", "c"];
  assert.deepEqual(moveStatus(ids, 1, -1), ["b", "a", "c"]);
  assert.deepEqual(moveStatus(ids, 1, 1), ["a", "c", "b"]);
  assert.deepEqual(ids, ["a", "b", "c"]);
  assert.equal(moveStatus(ids, 0, -1), ids);
  assert.equal(moveStatus(ids, 2, 1), ids);
});

test("project links stay scoped to their organization and encode both IDs", () => {
  assert.equal(
    getProjectPath("a/b", "c?d"),
    "/organizations/a%2Fb/projects/c%3Fd",
  );
});

test("project query keys isolate accounts, organizations, and projects", async () => {
  const { projectKeys } =
    await import("../src/entities/project/model/keys/project.keys.ts");
  assert.notDeepEqual(
    projectKeys.lists("a", "one"),
    projectKeys.lists("b", "one"),
  );
  assert.notDeepEqual(
    projectKeys.lists("a", "one"),
    projectKeys.lists("a", "two"),
  );
  assert.notDeepEqual(
    projectKeys.detail("a", "one", "p"),
    projectKeys.detail("a", "two", "p"),
  );
  assert.notDeepEqual(
    projectKeys.detail("a", "one", "p"),
    projectKeys.detail("b", "one", "p"),
  );
});

test("paged project reads keep the archive filter and cookie credentials across cursors", async (t) => {
  const { getCursorPage, getCursorQueryOptions } =
    await import("../src/shared/api/cursor-page.ts");
  globalThis.window = {};
  t.after(() => {
    delete globalThis.window;
  });
  const calls = [];
  t.mock.method(globalThis, "fetch", async (request) => {
    const url = new URL(request.url);
    calls.push([
      url.pathname,
      url.searchParams.get("state"),
      url.searchParams.get("after"),
      request.credentials,
    ]);
    return Response.json({
      items: [],
      nextCursor: calls.length === 1 ? "next" : null,
    });
  });
  const path = "/organizations/org/projects";
  const options = getCursorQueryOptions(
    ["projects", "viewer", "org", "archived"],
    (page) => getCursorPage(path, page, { state: "archived" }),
  );
  const signal = new AbortController().signal;
  const first = await options.queryFn({ signal, pageParam: undefined });
  const last = await options.queryFn({
    signal,
    pageParam: options.getNextPageParam(first),
  });
  assert.equal(options.getNextPageParam(last), undefined);
  assert.deepEqual(calls, [
    [path, "archived", null, "include"],
    [path, "archived", "next", "include"],
  ]);
});
