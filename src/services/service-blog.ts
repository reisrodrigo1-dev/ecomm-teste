"use server";
import { blogTags, type BlogTags } from "@/constants/blog.data";
import { blogFetchUrl } from "@/constants/links";
import { cache } from "react";

const FALLBACK_IMAGE = "/logos/meu_curso_logo.png";

// Here we fetch the link provided by the first post array and return the image url
const fetchImages = async (url: string): Promise<BlogMedia["source_url"]> => {
  const data = await fetch(url, {
    cache: "force-cache",
    next: { revalidate: 3600 }, // 1 hour
  });
  const res: BlogMedia = await data.json();
  return res.source_url;
};

const fetchBlog = cache(
  async ({
    tags,
  }: {
    tags?: BlogTags | "" | null;
  }): Promise<BlogPost[] | undefined> => {
    const searchTags = tags ? `?tags=${blogTags[tags]}` : "";

    // Do the fetch in blog endpoint
    try {
      const data = await fetch(`${blogFetchUrl}${searchTags}`, {
        cache: "force-cache",
        next: { revalidate: 3600 }, // 1 hour
      });

      const res: BlogPost[] = await data.json();
      // The array that we get dont have an image prop
      const posts = await Promise.all(
        /**
         *
         *	So we need to fetch the "wp:featuredmedia", there is an link who leads us
         *	to the image endpoint.
         *	To be more clear I break the function in two phases
         */

        res.slice(0, 3).map(async (post) => {
          if (!post._links["wp:featuredmedia"]) {
            return { ...post, image: FALLBACK_IMAGE };
          }

          const image = await fetchImages(
            post._links["wp:featuredmedia"][0].href
          );

          /**
           *
           * After fetch the link, we return the same child object
           * but inserting the new image prop
           *
           */

          return { ...post, image };
        })
      );
      return posts;
    } catch (e) {
      console.error(e);
    }
  }
);

export { fetchBlog };
