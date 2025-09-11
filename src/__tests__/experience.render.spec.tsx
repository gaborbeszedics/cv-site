import { render } from "@testing-library/react";
import Root from "@/index";
import { sortByPeriodDesc } from "@/sections/Experience";
import { content } from "@/data/content";
import { describe, it, expect } from "vitest";

describe("Experience render order", () => {
  it("renders roles in descending order by period", () => {
    const { container } = render(<Root />);
    const headings = Array.from(container.querySelectorAll("h3"));

    const expected = sortByPeriodDesc(content.experience).map((r) => r.title);
    const renderedOrder = headings
      .filter((h) => expected.some((t) => h.textContent?.includes(t)))
      .map(
        (h) => expected.find((t) => h.textContent?.includes(t))!
      ) as string[];

    expect(renderedOrder).toEqual(expected);
  });
});
