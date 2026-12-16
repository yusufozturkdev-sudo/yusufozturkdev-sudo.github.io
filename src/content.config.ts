import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Her yazı src/yazilar içinde bir .md dosyasıdır. Dosya adı, yazının adresi olur.
const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/yazilar' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string().max(200),
    tarih: z.coerce.date(),
    taslak: z.boolean().default(false),
  }),
});

// İngilizcesi olan yazılar: src/yazilar-en içinde aynı adla durur, yazının altında gösterilir.
const ingilizce = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/yazilar-en' }),
  schema: z.object({ baslik: z.string() }),
});

export const collections = { yazilar, ingilizce };
