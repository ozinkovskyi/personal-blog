# personal-blog

My personal blog. Astro + MDX, deployed to Cloudflare Pages.

## Running locally

```bash
npm install
npm run dev
# http://localhost:4321
```

## Stack

- [Astro](https://astro.build) 4.x
- [MDX](https://mdxjs.com) for posts with embedded React
- Tailwind for styling
- Cloudflare Pages for hosting + edge caching
- RSS feed at `/rss.xml`

## Writing a new post

```bash
npm run new-post -- "post-slug-here"
```

Creates `src/content/posts/<slug>.mdx` with frontmatter scaffold.

## Deploy

Push to `main` → Cloudflare Pages auto-deploys via the GitHub integration. Preview deploys are made for every PR.
