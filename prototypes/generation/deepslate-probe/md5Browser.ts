/** MD5 bytes for the Deepslate browser bundle. Matches the Node crypto shim. */

function rotate(value: number, shift: number): number {
  return (value << shift) | (value >>> (32 - shift));
}

function md5Bytes(message: string): number[] {
  const bytes = [...new TextEncoder().encode(message)];
  const bitLength = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let index = 0; index < 8; index += 1) bytes.push((bitLength / 2 ** (8 * index)) & 0xff);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;
  const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const table = Array.from({ length: 64 }, (_, index) => Math.floor(Math.abs(Math.sin(index + 1)) * 2 ** 32));

  for (let offset = 0; offset < bytes.length; offset += 64) {
    const words = Array.from({ length: 16 }, (_, index) =>
      (bytes[offset + index * 4] ?? 0)
      | ((bytes[offset + index * 4 + 1] ?? 0) << 8)
      | ((bytes[offset + index * 4 + 2] ?? 0) << 16)
      | ((bytes[offset + index * 4 + 3] ?? 0) << 24),
    );
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;
    for (let index = 0; index < 64; index += 1) {
      let mixed = 0;
      let word = 0;
      if (index < 16) {
        mixed = (b & c) | (~b & d);
        word = index;
      } else if (index < 32) {
        mixed = (d & b) | (~d & c);
        word = (5 * index + 1) % 16;
      } else if (index < 48) {
        mixed = b ^ c ^ d;
        word = (3 * index + 5) % 16;
      } else {
        mixed = c ^ (b | ~d);
        word = (7 * index) % 16;
      }
      const next = b + rotate(a + mixed + (table[index] ?? 0) + (words[word] ?? 0), shifts[(index >> 4) * 4 + (index % 4)] ?? 0);
      a = d;
      d = c;
      c = b;
      b = next | 0;
    }
    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  }

  const result: number[] = [];
  for (const word of [a0, b0, c0, d0]) {
    result.push(word & 0xff, (word >>> 8) & 0xff, (word >>> 16) & 0xff, (word >>> 24) & 0xff);
  }
  return result;
}

export default function md5(value: string, options?: { asBytes?: boolean }): number[] | string {
  const digest = md5Bytes(value);
  if (options?.asBytes) return digest;
  return digest.map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
