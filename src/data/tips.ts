export interface Tip {
  day: number;
  title: string;
  description: string;
  images: string[];
}

export const tipsData: Tip[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  title: `Design Principle #${i + 1}`,
  description: "Understanding the fundamentals of design is crucial for creating effective and aesthetically pleasing work. This tip explores a key concept that will elevate your design game.",
  images: [
    `https://picsum.photos/seed/design${i + 1}a/800/600`,
    `https://picsum.photos/seed/design${i + 1}b/800/600`,
    `https://picsum.photos/seed/design${i + 1}c/800/600`,
  ],
}));
