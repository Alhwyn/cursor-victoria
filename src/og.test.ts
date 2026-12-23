import { expect, test } from "bun:test";

const html = await Bun.file(new URL("./index.html", import.meta.url)).text();

test("index.html includes Compile-style Open Graph and Twitter tags", () => {
  expect(html).toContain('rel="canonical" href="https://www.cursorvictoria.com/"');
  expect(html).toContain('property="og:title" content="Cursor · Codechella"');
  expect(html).toContain('property="og:url" content="https://www.cursorvictoria.com/"');
  expect(html).toContain('property="og:site_name" content="Cursor"');
  expect(html).toContain('property="og:image" content="https://www.cursorvictoria.com/og.png"');
  expect(html).toContain('property="og:type" content="website"');
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain('name="twitter:title" content="Cursor · Codechella"');
  expect(html).toContain('name="twitter:image" content="https://www.cursorvictoria.com/og.png"');
});

test("og image is a 1200x630 PNG", async () => {
  const bytes = new Uint8Array(
    await Bun.file(new URL("./og.png", import.meta.url)).arrayBuffer(),
  );
  expect(Array.from(bytes.slice(0, 8))).toEqual([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  expect(view.getUint32(16)).toBe(1200);
  expect(view.getUint32(20)).toBe(630);
});
