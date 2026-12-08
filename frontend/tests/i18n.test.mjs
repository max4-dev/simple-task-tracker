import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createTranslator } from "next-intl";
import { LOCALES, getDirection } from "../src/shared/i18n/locale.constants.ts";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const catalogs = readdirSync(src, { recursive: true })
  .map(name => name.split(path.sep).join("/"))
  .filter(name => name.endsWith("/i18n/locales"));
const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();

test("every domain ships a valid ICU translation with the same arguments in every locale", () => {
  assert.ok(catalogs.length > 0);
  for (const dir of catalogs) {
    const read = locale => JSON.parse(readFileSync(path.join(src, dir, locale + ".json"), "utf8"));
    const original = read("ru");
    assert.deepEqual(readdirSync(path.join(src, dir)).sort(), LOCALES.map(l => l + ".json").sort());
    for (const locale of LOCALES) {
      const messages = read(locale);
      assert.deepEqual(Object.keys(messages).sort(), Object.keys(original).sort(), dir + "/" + locale);
      const t = createTranslator({ locale, messages, onError(error) { throw error; } });
      for (const [key, value] of Object.entries(messages)) {
        assert.ok(value.trim(), dir + "/" + locale + "/" + key);
        const args = placeholders(original[key]);
        assert.deepEqual(placeholders(value), args, dir + "/" + locale + "/" + key);
        const rendered = t(key, Object.fromEntries(args.map(arg => [arg, "__test__"])));
        if (args.length) assert.ok(rendered.includes("__test__"));
      }
    }
  }
});

test("Arabic uses RTL and the other supported locales use LTR", () => {
  assert.deepEqual(LOCALES.filter(locale => getDirection(locale) === "rtl"), ["ar"]);
  assert.equal(getDirection("en"), "ltr");
});
