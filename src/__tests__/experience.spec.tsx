import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Experience, { sortByPeriodDesc } from "@/sections/Experience";
import { content } from "@/data/content";

describe("sortByPeriodDesc", () => {
  test("rendezés legfrissebb év szerint", () => {
    const testData = [
      { title: "Role A", company: "Comp A", period: "2010 – 2012" },
      { title: "Role B", company: "Comp B", period: "2015 – 2018" },
      { title: "Role C", company: "Comp C", period: "2020 – jelen" },
    ];
    const sorted = sortByPeriodDesc(testData as any);
    expect(sorted[0].title).toBe("Role C");
    expect(sorted[1].title).toBe("Role B");
    expect(sorted[2].title).toBe("Role A");
  });
});

describe("Experience component", () => {
  test("megjelenik a szekció címe", () => {
    render(<Experience />);
    expect(screen.getByText(/Szakmai tapasztalat/i)).toBeInTheDocument();
  });

  test("legalább egy tapasztalat renderelődik", () => {
    render(<Experience />);
    const roles = content.experience;
    for (const role of roles) {
      expect(screen.getByText(role.company)).toBeInTheDocument();
    }
  });

  test("a rendezett tapasztalatok első eleme a legfrissebb", () => {
    const sorted = sortByPeriodDesc(content.experience);
    expect(sorted[0].period).toMatch(/\d{4}|jelen/);
  });
});
