import { TriCoursPipe } from './tri-cours-pipe';

declare const describe: (name: string, definition: () => void) => void;
declare const beforeEach: (action: () => void | Promise<void>) => void;
declare const it: (name: string, action: () => void | Promise<void>) => void;
declare const expect: (actual: unknown) => { toBeTruthy(): void };

describe('TriCoursPipe', () => {
  it('create an instance', () => {
    const pipe = new TriCoursPipe();
    expect(pipe).toBeTruthy();
  });
});
