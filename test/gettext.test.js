import assert from "node:assert/strict"
import { test } from "node:test"
import { Gettext } from "gettext-simple"
import po2json from "gettext-simple/po2json"

const catalog = po2json(String.raw`msgid ""
msgstr ""
"Language: fr\n"
"Content-Type: text/plain; charset=UTF-8\n"
"Plural-Forms: nplurals=2; plural=(n > 1);\n"

msgid "Save"
msgstr ""

msgid "Open"
msgstr "Ouvrir"

msgctxt "status"
msgid "Open"
msgstr ""

msgid "one file"
msgid_plural "files"
msgstr[0] ""
msgstr[1] "fichiers"
`)

const { gettext, pgettext, ngettext } = new Gettext(catalog)

test("empty translations fall back like missing entries", () => {
  assert.equal(gettext("Save"), "Save")
  assert.equal(gettext("Close"), "Close")
  assert.equal(gettext("Open"), "Ouvrir")
})

test("an untranslated context falls back to its own source text", () => {
  assert.equal(pgettext("status", "Open"), "Open")
})

test("only the untranslated plural form falls back to the source", () => {
  assert.equal(ngettext("one file", "files", 1), "one file")
  // French uses form zero for 0, but the source fallback is plural.
  assert.equal(ngettext("one file", "files", 0), "files")
  assert.equal(ngettext("one file", "files", 2), "fichiers")
})
