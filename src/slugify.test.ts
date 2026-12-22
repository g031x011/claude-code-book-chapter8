import { describe, it, expect } from 'vitest';
import { slugify } from './slugify';

describe('slugify', () => {
  it('空白区切りの英単語をハイフンでつなぐ', () => {
    // Given: 準備
    const input = 'Hello World';

    // When: 実行
    const result = slugify(input);

    // Then: 検証
    expect(result).toBe('hello-world');
  });

  it('連続する記号を1つのハイフンにまとめる', () => {
    expect(slugify('a  --  b!!c')).toBe('a-b-c');
  });

  it('先頭と末尾のハイフンを除く', () => {
    expect(slugify('  --Hello--  ')).toBe('hello');
  });

  it('アクセント記号を取り除く', () => {
    expect(slugify('Café Crème')).toBe('cafe-creme');
  });

  it('空文字は空文字を返す', () => {
    expect(slugify('')).toBe('');
  });

  it('文字列以外はTypeErrorをスローする', () => {
    expect(() => slugify(123 as unknown as string)).toThrow(TypeError);
  });
});
