import assert from "assert";
import { test } from "node:test";
import { LIGHT } from "@protomaps/basemaps";
import { paintRules } from "../src/default_style/style";
import { LineSymbolizer } from "../src/symbolizer";
import { GeomType } from "../src/tilecache";

test("road lines use the theme color for their kind", () => {
  const theme = {
    ...LIGHT,
    other: "#111111",
    major: "#333333",
    highway: "#444444",
  };
  theme.minor_a = "#222222";
  const rules = paintRules(theme);

  for (const [kind, color] of [
    ["other", theme.other],
    ["path", theme.other],
    ["minor_road", theme.minor_a],
    ["major_road", theme.major],
    ["highway", theme.highway],
  ]) {
    const feature = {
      props: { kind },
      geomType: GeomType.Line,
      geom: [],
      numVertices: 0,
      bbox: { minX: 0, minY: 0, maxX: 0, maxY: 0 },
    };
    const rule = rules.find(
      (r) => r.dataLayer === "roads" && r.filter?.(15, feature),
    );
    assert(rule?.symbolizer instanceof LineSymbolizer);
    assert.equal(rule.symbolizer.color.get(15, feature), color, kind);
  }
});
