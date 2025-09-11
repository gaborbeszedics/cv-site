import { describe, it, expect } from 'vitest';
import { sortByPeriodDesc } from '@/sections/Experience';


describe('sortByPeriodDesc', () => {
  it('sorts by last year number in period descending', () => {
    const data = [
      { title: 'A', company: 'X', period: '2018 – 2020' },
      { title: 'B', company: 'Y', period: '2019 – jelen' },
      { title: 'C', company: 'Z', period: '2023' },
      { title: 'D', company: 'W', period: '2020–2022' },
      { title: 'E', company: 'Q', period: 'n.a.' },
    ] as any;


    const sorted = sortByPeriodDesc(data);
    const titles = sorted.map((x) => x.title);
    expect(titles).toEqual(['C', 'D', 'A', 'B', 'E']);
  });


  it('handles empty and malformed periods gracefully', () => {
    const data = [
      { title: 'A', company: 'X', period: '' },
      { title: 'B', company: 'Y', period: 'foo' },
      { title: 'C', company: 'Z', period: '1999' },
    ] as any;
    const sorted = sortByPeriodDesc(data);
    expect(sorted.map((x) => x.title)).toEqual(['C', 'A', 'B']);
  });
});