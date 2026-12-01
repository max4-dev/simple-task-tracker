import assert from "node:assert/strict";
import test from "node:test";
import { createOrganizationSchema } from "../src/features/organization/model/schemas/create-organization.schema.ts";
import { resolveMembershipState } from "../src/features/organization/model/resolve-membership-state.ts";

test("membership, not a remembered onboarding flag, determines entry after each login", () => {
  assert.equal(
    resolveMembershipState({ status: "success", hasOrganizations: false }),
    "onboarding",
  );
  assert.equal(
    resolveMembershipState({ status: "success", hasOrganizations: true }),
    "member",
  );
  // After losing the last membership, the offer becomes available again.
  assert.equal(
    resolveMembershipState({ status: "success", hasOrganizations: false }),
    "onboarding",
  );
});

test("unavailable or loading memberships are not mistaken for zero organizations", () => {
  for (const hasOrganizations of [false, true]) {
    assert.equal(
      resolveMembershipState({ status: "error", hasOrganizations }),
      "error",
    );
    assert.equal(
      resolveMembershipState({ status: "pending", hasOrganizations }),
      "pending",
    );
  }
});

test("organization validation trims input and matches API name/slug limits", () => {
  assert.deepEqual(
    createOrganizationSchema.parse({
      name: "  Команда  ",
      slug: "  team-42  ",
    }),
    { name: "Команда", slug: "team-42" },
  );
  for (const slug of [
    "ab",
    "TEAM",
    "моя-команда",
    "a--b",
    "-team",
    "team-",
    "a/b",
    "a".repeat(65),
  ]) {
    assert.equal(
      createOrganizationSchema.safeParse({ name: "Команда", slug }).success,
      false,
      slug,
    );
  }
  for (const name of [" ", "a".repeat(101)]) {
    assert.equal(
      createOrganizationSchema.safeParse({ name, slug: "team" }).success,
      false,
    );
  }
  assert.equal(
    createOrganizationSchema.safeParse({
      name: "a".repeat(100),
      slug: "a".repeat(64),
    }).success,
    true,
  );
});
