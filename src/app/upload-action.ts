"use server";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/lib/db";

export type UploadState = { error?: string; slug?: string } | undefined;

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_BYTES = 8 * 1024 * 1024;

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function uploadArtwork(
  _prev: UploadState,
  form: FormData,
): Promise<UploadState> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: "Sign in first." };

  const artist = await db.artist.findUnique({ where: { userId } });
  if (!artist) return { error: "Turn on your artist profile first." };

  const title = String(form.get("title") ?? "").trim();
  const medium = String(form.get("medium") ?? "").trim();
  const size = String(form.get("size") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const price = Number(form.get("price"));
  const year = Number(form.get("year"));
  const width = Math.round(Number(form.get("width")));
  const height = Math.round(Number(form.get("height")));
  const file = form.get("image");

  if (!title || !medium || !size) return { error: "Title, medium and size are needed." };
  if (!Number.isInteger(price) || price < 0) return { error: "Price should be a whole number of pesos." };
  if (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear())
    return { error: "That year does not look right." };
  if (!(file instanceof File) || file.size === 0) return { error: "Pick an image." };
  const ext = TYPES[file.type];
  if (!ext) return { error: "Image has to be jpg, png or webp." };
  if (file.size > MAX_BYTES) return { error: "Image is over 8 MB." };
  if (!(width > 0 && height > 0)) return { error: "Could not read the image size." };

  const name = `${randomBytes(8).toString("hex")}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));

  const base = slugify(title) || "untitled";
  let slug = base;
  let n = 2;
  while (await db.artwork.findUnique({ where: { slug } })) slug = `${base}-${n++}`;

  await db.artwork.create({
    data: {
      slug,
      title,
      medium,
      size,
      description,
      price,
      year,
      width,
      height,
      image: `/uploads/${name}`,
      artistId: artist.id,
    },
  });
  revalidatePath("/");
  revalidatePath(`/artists/${artist.slug}`);
  return { slug };
}
