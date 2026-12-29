import { getFeedLayout } from './InstagramFeed';

describe('getFeedLayout', () => {
  it('scales the post count and columns with the available feed width', () => {
    expect(getFeedLayout(375)).toEqual({ columns: 1, postCount: 1 });
    expect(getFeedLayout(500)).toEqual({ columns: 2, postCount: 4 });
    expect(getFeedLayout(600)).toEqual({ columns: 3, postCount: 6 });
    expect(getFeedLayout(760)).toEqual({ columns: 3, postCount: 6 });
    expect(getFeedLayout(900)).toEqual({ columns: 3, postCount: 9 });
  });
});
