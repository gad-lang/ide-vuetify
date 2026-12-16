import { describe, expect, test } from "bun:test";
import { badgeText, chevronOf, groupStrips, splitActions, stripButtonOf } from "../src/dock/strips";
import type { PanelAction, StripButton } from "../src/dock/types";

const btn = (id: string, side: StripButton["side"], extra: Partial<StripButton> = {}): StripButton =>
  ({ id, label: id, icon: "mdi-x", side, ...extra });

// The buttons in their strips, in their order; at the bottom, those at its
// end apart; a temporary one only while its panel is open.
describe("groupStrips", () => {
  test("by strip and order", () => {
    const g = groupStrips(
      [btn("editor", "left"), btn("docs", "right"), btn("git", "bottom"), btn("tasks", "bottom", { align: "right" }), btn("changes", "left")],
      () => false,
    );
    expect(g.left.map((b) => b.id)).toEqual(["editor", "changes"]);
    expect(g.right.map((b) => b.id)).toEqual(["docs"]);
    expect(g.bottom.start.map((b) => b.id)).toEqual(["git"]);
    expect(g.bottom.end.map((b) => b.id)).toEqual(["tasks"]);
  });
  test("a temporary one while open", () => {
    const buttons = [btn("annotations", "right"), btn("formula", "right", { temporary: true })];
    expect(groupStrips(buttons, () => false).right.map((b) => b.id)).toEqual(["annotations"]);
    expect(groupStrips(buttons, (id) => id === "formula").right.map((b) => b.id)).toEqual(["annotations", "formula"]);
  });
});

describe("stripButtonOf", () => {
  test("its placement's strip, by default", () => {
    const c = {} as never;
    expect(stripButtonOf({ id: "a", label: "A", component: c, placement: "right" }).side).toBe("right");
    expect(stripButtonOf({ id: "a", label: "A", component: c }).side).toBe("bottom");
    const b = stripButtonOf({ id: "a", label: "A", component: c, placement: "bottom", strip: "left", badge: 3 });
    expect(b.side).toBe("left");
    expect(b.badge).toBe(3);
    expect(b.expand).toBe(true);
    expect(b.icon).toBe("mdi-view-split-horizontal");
  });
});

describe("chevronOf", () => {
  test("where the panel goes", () => {
    expect(chevronOf("right", false)).toBe("mdi-chevron-left");
    expect(chevronOf("right", true)).toBe("mdi-chevron-right");
    expect(chevronOf("left", false)).toBe("mdi-chevron-right");
    expect(chevronOf("bottom", false)).toBe("mdi-chevron-up");
    expect(chevronOf("bottom", true)).toBe("mdi-chevron-down");
  });
});

describe("badgeText", () => {
  test("none for zero or empty", () => {
    expect(badgeText(0)).toBe("");
    expect(badgeText("")).toBe("");
    expect(badgeText(undefined)).toBe("");
    expect(badgeText(3)).toBe("3");
    expect(badgeText("9+")).toBe("9+");
  });
});

// The primary actions always in the header; the others up to the room left,
// the rest in the menu — one alone not in a menu.
describe("splitActions", () => {
  const act = (id: string, primary = false): PanelAction => ({ id, icon: "mdi-x", title: id, onClick: () => {}, primary });
  const ids = (a: PanelAction[]) => a.map((x) => x.id);
  test("all fit", () => {
    const r = splitActions([act("apply", true), act("cancel")], 3);
    expect(ids(r.shown)).toEqual(["apply", "cancel"]);
    expect(r.more).toEqual([]);
  });
  test("the rest in the menu", () => {
    const r = splitActions([act("a"), act("apply", true), act("b"), act("c"), act("d")], 3);
    expect(ids(r.shown)).toEqual(["a", "apply", "b"]);
    expect(ids(r.more)).toEqual(["c", "d"]);
  });
  test("one left over in the header", () => {
    const r = splitActions([act("a"), act("b"), act("c"), act("d")], 3);
    expect(ids(r.shown)).toEqual(["a", "b", "c", "d"]);
    expect(r.more).toEqual([]);
  });
});
