import { FiltreCoursPipe } from './filtre-cours-pipe';

declare const describe: (name: string, definition: () => void) => void;
declare const beforeEach: (action: () => void | Promise<void>) => void;
declare const it: (name: string, action: () => void | Promise<void>) => void;
declare const expect: (actual: unknown) => { toBeTruthy(): void };

describe('FiltreCoursPipe', () => {
  it('create an instance', () => {
    const pipe = new FiltreCoursPipe();
    expect(pipe).toBeTruthy();
  });
});
