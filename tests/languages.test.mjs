import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";
import {
  siteContent,
  earlyAccessUrl,
  contactEmail,
} from "../src/content/site.ts";
import {
  services,
  training,
  tools,
  contactUrl,
} from "../src/content/studio.ts";
import { lessons } from "../src/content/lessons.ts";
import { experiments } from "../src/content/experiments.ts";
import {
  locales,
  isLocale,
  translator,
  localizedPath,
  splitPath,
} from "../src/content/locales.ts";
import { matchesTerm } from "../src/lib/keywords.ts";
import { localIntent } from "../src/lib/leads.ts";

const extraLanguages = locales.filter((code) => code !== "it" && code !== "en");

function catalog(locale) {
  return extraLanguages.includes(locale)
    ? JSON.parse(readFileSync(`src/locales/${locale}.json`, "utf8"))
    : {};
}

// Check the actual messages used by content blocks and inline t() calls so
// newly added English strings can't silently appear in translated pages.
function messages() {
  const keys = new Set(["month"]);
  function add(value) {
    if (typeof value === "string") {
      if (value && !/^€[\d,]+( \/ month)?$/.test(value)) keys.add(value);
    } else if (value && typeof value === "object")
      Object.values(value).forEach(add);
  }
  add(siteContent.en);
  services.forEach((s) => add([s.name, s.en]));
  add(training.en);
  tools.forEach((t) => add(t.en));
  lessons.forEach((l) => add(l.en));
  add(experiments.en);
  for (const file of readdirSync("src", { recursive: true }).filter((f) =>
    /\.tsx?$/.test(f),
  )) {
    const source = ts.createSourceFile(
      file,
      readFileSync("src/" + file, "utf8"),
      ts.ScriptTarget.Latest,
    );
    function visit(node) {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "t" &&
        node.arguments.length === 2 &&
        ts.isStringLiteralLike(node.arguments[1])
      )
        add(node.arguments[1].text);
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  return [...keys].sort();
}

test("all EU languages and every registered translation have complete catalogs", () => {
  for (const code of "bg hr cs da nl en et fi fr de el hu ga it lv lt mt pl pt ro sk sl es sv".split(
    " ",
  ))
    assert.ok(isLocale(code));
  assert.deepEqual(
    readdirSync("src/locales")
      .filter((f) => f.endsWith(".json"))
      .sort(),
    extraLanguages.map((l) => l + ".json").sort(),
  );
  const keys = messages();
  for (const code of extraLanguages) {
    const d = catalog(code);
    assert.deepEqual(Object.keys(d).sort(), keys, code);
    for (const source of keys) {
      const value = d[source];
      assert.ok(typeof value === "string" && value.trim(), code + " " + source);
      assert.doesNotMatch(value, /&#\d+;|\uFFFD/);
      assert.deepEqual(
        value.match(/\{[^}]+\}/g),
        source.match(/\{[^}]+\}/g),
        code + " " + source,
      );
      if (
        /^(Essential ·|Growth ·|Premium ·|Course in development|Individual consultation|Jev evaluates|Estimate based)/.test(
          source,
        )
      )
        assert.deepEqual(
          value.match(/\d+/g)?.sort(),
          source.match(/\d+/g)?.sort(),
          code + " " + source,
        );
    }
    assert.equal(d["AI for your\nbusiness."].split("\n").length, 2);
  }
});

test("languages retain every euro amount, lesson answer position and Academy email destination", () => {
  assert.equal(contactEmail, "nicolo@emilia-lab.com");
  for (const code of locales) {
    const { localize, t } = translator(code, catalog(code));
    const draft = new URL(earlyAccessUrl(t));
    assert.equal(draft.pathname, contactEmail);
    assert.ok(draft.searchParams.get("body").includes("\n\n"));
    for (const s of services) {
      const amounts = (options) =>
        options.map(([, price]) => price.replace(/\D/g, ""));
      assert.deepEqual(
        amounts(localize(s).packages),
        amounts(s.en.packages),
        code,
      );
    }
    for (const l of lessons) {
      const copy = localize(l);
      assert.equal(copy.answers.length, l.en.answers.length);
      assert.ok(copy.feedback[l.correctAnswer]);
    }
  }
});

test("language links preserve fragments and quote parameters", () => {
  assert.equal(localizedPath("/#servizi", "fr"), "/fr#servizi");
  assert.equal(localizedPath("#formazione", "de"), "#formazione");
  assert.equal(
    localizedPath(contactUrl("web", 3), "pl"),
    "/pl/contatti?servizio=web&opzione=3",
  );
  for (const code of locales) {
    for (const path of [
      "/",
      "/servizi/creative",
      "/learn",
      "/laboratorio/contatti",
    ]) {
      assert.deepEqual(splitPath(localizedPath(path, code)), {
        locale: code,
        path,
      });
    }
  }
  assert.equal(isLocale("constructor"), false);
  assert.equal(isLocale("../de"), false);
});

test("localized demo keywords allow accents and punctuation, conflicting requests get reviewed", () => {
  assert.ok(matchesTerm("Θέλω ΠΡΩΙΝΌ!", ["πρωινό"]));
  assert.ok(matchesTerm("Hat das Hotel Frühstück?", ["Frühstück"]));
  assert.equal(matchesTerm("catalogue", ["cat"]), false);
  assert.equal(localIntent("Quiero comprar", { buy: true }), "buy");
  assert.equal(
    localIntent("Quiero comprar o vender", { buy: true, sell: true }),
    "review",
  );
  assert.equal(
    localIntent("Ich will nicht mieten", { rent: true, review: true }),
    "review",
  );
});
