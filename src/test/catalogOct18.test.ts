import { describe, expect, it } from "vitest";
import { ACCOUNTS } from "@/data/accounts";

describe("December 13 catalog updates", () => {
  it("lists Perfect pirate with a negotiable price", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-157");
    expect(account?.prices).toEqual([{ label: "Preço", value: "A combinar" }]);
    expect(account?.className).toBe("Pirata");
  });

  it("records 0 Jail for Perfect pirate", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-157");
    expect(account?.sections.flatMap((section) => section.items)).toContain("0 Jail");
  });
});

describe("December 7 catalog removals", () => {
  it.each([
    ["acc-154", "Ninja decente para iniciantes — 0 Jail"],
    ["acc-152", "Account boa p/ iniciante — Lv 119 — 0 Jail"],
    ["acc-148", "Ninja p/ iniciantes — 0 Jail"],
    ["acc-139", "Archer c/ 2 epics weapon | 1 credit rune — 0 Jail"],
  ])("removes %s and its exact title", (id, title) => {
    expect(ACCOUNTS.some((account) => account.id === id)).toBe(false);
    expect(ACCOUNTS.some((account) => account.title === title)).toBe(false);
  });
});

describe("December 3 catalog removals", () => {
  it("removes the two Sunshine server listings", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-133")).toBe(false);
    expect(ACCOUNTS.some((account) => account.id === "acc-134")).toBe(false);
    expect(ACCOUNTS.some((account) => /sunshine/i.test(account.title))).toBe(false);
  });

  it("removes the Archer epic credited-rune listing from Origins/ApeMount", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-101")).toBe(false);
    expect(
      ACCOUNTS.some((account) => /origins\/apemount/i.test(account.title)),
    ).toBe(false);
  });
});

describe("December 2 catalog removals", () => {
  it("removes the negotiable Ninja w/ Heavenwonders listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-135")).toBe(false);
  });

  it("removes the 35k Ninja/Warrior/Pirate four-ideal-runes listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-143")).toBe(false);
  });
});

describe("December 1 catalog updates", () => {
  it("removes the one-epic-weapon Heavenwonders ninja while keeping the other Heavenwonders listings", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-144")).toBe(false);
    expect(ACCOUNTS.some((account) => account.title.includes("Ninja c/ Heavenwonders (1x Epic weapon)"))).toBe(false);
    expect(ACCOUNTS.filter((account) => /heavenwonders/i.test(account.title)).length).toBeGreaterThan(0);
  });
});

describe("December 15 catalog removals", () => {
  it.each([
    ["acc-153", "Fire para iniciantes — 0 Jail"],
    ["acc-136", "Ninja c/ Conqueror Blade — 0 Jail"],
    ["acc-126", "Ninja Sacred Star P5 — 332k Rune Points — 41B Donation"],
  ])("removes %s and its exact title", (id, title) => {
    expect(ACCOUNTS.some((account) => account.id === id)).toBe(false);
    expect(ACCOUNTS.some((account) => account.title === title)).toBe(false);
  });
});

describe("November 29 catalog updates", () => {
  it("removes the Water Taoist P1 388 BP listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-88")).toBe(false);
  });
});

describe("October 18 catalog updates", () => {
  it.each([
    ["acc-125", "90k CPs"],
    ["acc-129", "25k CPs"],
  ])("stores the confirmed price for %s", (id, price) => {
    expect(ACCOUNTS.find((account) => account.id === id)?.prices[0]?.value).toBe(price);
  });

  it("includes the confirmed jail information for image 3", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-125");
    expect(account?.sections.flatMap((section) => section.items)).toContain("1 Jail");
  });

  it("lists the new archer as 0 Jail with 1 ideal rune", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-129");
    const items = account?.sections.flatMap((section) => section.items) ?? [];
    expect(items).toContain("0 Jail");
    expect(items).toContain("1 Ideal Rune");
    expect(account?.className).toBe("Archer");
  });

  it("removes the specified Gears P7 Ninja listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-96")).toBe(false);
  });
});

describe("November 23 catalog updates", () => {
  it("removes the requested Archer listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-137")).toBe(false);
  });
  it("prices the HolyGrail ninja with and without unbound runes", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-141");
    const prices = account?.prices.map((p) => `${p.label}: ${p.value}`) ?? [];
    expect(prices).toEqual(["C/ runas unbound: 900k CPs", "Sem runas unbound: 550k CPs"]);
    expect(account?.className).toBe("Ninja");
    expect(account?.sections.flatMap((section) => section.items)).toContain("1 Jail");
  });
});

describe("December 9 catalog removals", () => {
  it("removes the decent beginner Archer listing", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-149")).toBe(false);
    expect(
      ACCOUNTS.some((account) => account.title === "Decent Archer p/ iniciantes — 0 Jail"),
    ).toBe(false);
  });
});

describe("December 8 catalog updates", () => {
  it("prices the perfect strike/counter ninja at 800k CPs with 0 Jail", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-155");
    expect(account?.title).toBe("Perfect strike/counter ninja — 0 Jail");
    expect(account?.prices[0]?.value).toBe("800k CPs");
    expect(account?.className).toBe("Ninja");
    expect(account?.sections.flatMap((section) => section.items)).toContain("0 Jail");
  });

});

describe("November 22 catalog updates", () => {
  it("prices the new HeavenWonders ninja at 38k CPs with 0 Jail", () => {
    const account = ACCOUNTS.find((listing) => listing.id === "acc-140");
    expect(account?.prices[0]?.value).toBe("38k CPs");
    expect(account?.title).toBe("Ninja c/ HeavenWonders — 0 Jail");
    expect(account?.sections.flatMap((section) => section.items)).toContain("0 Jail");
  });

});

describe("November 6 catalog updates", () => {
  it.each([
    ["acc-131", "150k CPs"],
    ["acc-132", "25k CPs"],
  ])("stores the confirmed price for %s", (id, price) => {
    expect(ACCOUNTS.find((account) => account.id === id)?.prices[0]?.value).toBe(price);
  });

  it("keeps jail out of the two water listings that did not show it", () => {
    for (const id of ["acc-131", "acc-132"]) {
      const account = ACCOUNTS.find((listing) => listing.id === id);
      const items = account?.sections.flatMap((section) => section.items) ?? [];
      expect(items.some((item) => /jail/i.test(item))).toBe(false);
      expect(account?.className).toBe("Taoist");
    }
  });
});


describe("December 15 submitted accounts", () => {
  it.each([
    ["acc-159", "Ninja", "0 Jail"],
    ["acc-160", "Taoist", "0 Jail"],
    ["acc-161", "Ninja", "1 Jail"],
  ])("lists %s with its confirmed negotiable price, class and Jail", (id, className, jail) => {
    const matches = ACCOUNTS.filter((account) => account.id === id);
    expect(matches).toHaveLength(1);
    expect(matches[0].prices).toEqual([{ label: "Preço", value: "A negociar" }]);
    expect(matches[0].className).toBe(className);
    expect(matches[0].sections.flatMap((section) => section.items)).toContain(jail);
  });
});


describe("December 19 catalog removals", () => {
  it.each([
    ["acc-156", "Ninja hw/stun c/ 1 ideal — 0 Jail"],
    ["acc-142", "Perfect Break Account — 0 Jail"],
    ["acc-158", "Fire Taoist — 280k Rune Points — 0 Jail"],
  ])("removes %s and its exact title", (id, title) => {
    expect(ACCOUNTS.some((account) => account.id === id)).toBe(false);
    expect(ACCOUNTS.some((account) => account.title === title)).toBe(false);
  });
});

describe("December 24 catalog removals", () => {
  it.each([
    ["acc-151", "Ninja p/ iniciante — 0 Jail"],
    ["acc-163", "Ninja Master P7 — Lv 119 — 0 Jail"],
    ["acc-162", "Ninja c/ Heart Lock — 213k Rune Points — 0 Jail"],
  ])("removes %s and its exact title", (id, title) => {
    expect(ACCOUNTS.some((account) => account.id === id)).toBe(false);
    expect(ACCOUNTS.some((account) => account.title === title)).toBe(false);
  });
});


describe("December 24 submitted accounts", () => {
  it.each([
    ["acc-164", "Archer", "224.400", "0 Jail"],
    ["acc-165", "Ninja", "572.700", "1 Jail"],
    ["acc-166", "Taoist", "260.900", "0 Jail"],
  ])("lists %s with its screenshot facts and negotiable price", (id, className, runePoints, jail) => {
    const matches = ACCOUNTS.filter((account) => account.id === id);
    expect(matches).toHaveLength(1);
    expect(matches[0].className).toBe(className);
    expect(matches[0].prices).toEqual([{ label: "Preço", value: "A negociar" }]);
    const items = matches[0].sections.flatMap((section) => section.items);
    expect(items.some((item) => item.includes(`Rune Points: ${runePoints}`))).toBe(true);
    if (jail) expect(items).toContain(jail);
    else expect(items.some((item) => /jail/i.test(item))).toBe(false);
  });
});


describe("December 30 catalog updates", () => {
  it("removes Perfect Ninja Account 111k Ninpo", () => {
    expect(ACCOUNTS.some((account) => account.id === "acc-147")).toBe(false);
    expect(ACCOUNTS.some((account) => account.title === "Perfect Ninja Account 111k Ninpo — 0 Jail")).toBe(false);
  });
  it.each([
    ["acc-167", "Lv. 109 Shadow Archer", "270.100", null],
    ["acc-168", "Lv. 140 Hawk Archer", "270.400", "1 Jail"],
  ])("lists %s with its screenshot facts and Jail", (id, level, runePoints, jail) => {
    const matches = ACCOUNTS.filter((account) => account.id === id);
    expect(matches).toHaveLength(1);
    expect(matches[0].className).toBe("Archer");
    expect(matches[0].prices).toEqual([{ label: "Preço", value: "A negociar" }]);
    const items = matches[0].sections.flatMap((section) => section.items);
    expect(items).toContain(level);
    expect(items).toContain(`Rune Points: ${runePoints}`);
    if (jail) expect(items).toContain(jail);
    else expect(items.some((item) => /jail/i.test(item))).toBe(false);
  });
});
