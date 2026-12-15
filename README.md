# Just Codebase

Interactive illustrations for [burakdev](https://burakdev.com/blogs). Each demo has a standalone URL on `https://justcodebase.netlify.app` that also works inside the editor and blog.

## Add a demo

1. Create a page under `src/app/demos/<slug>/page.tsx` and link it from `src/app/page.tsx`. See `src/app/demos/easing/page.tsx` for a working example. Keep the path stable once a post links to it.
2. Render `<DemoReady />` from `@/components/demo-ready` inside the interactive content. For asynchronous content, pass `ready={isReady}` or mount the marker inside the resolved Suspense boundary. Keep it out of the loading fallback and shared layout.
3. Run `npm run dev` and check the route at `http://localhost:44283/demos/<slug>`. Test both a phone-width viewport and the default 420px frame height.
4. Deploy the demo first. Paste its production URL into an empty editor paragraph, or use `/iframe` with the path. Set a descriptive title and adjust the dimensions as needed. Publish the article and rebuild the static blog.

The marker waits for hydration, window load and fonts, then sends the public `justcodebase:ready` message to the parent. It does nothing in a standalone tab. Without that signal the blog offers a retry after 20 seconds. The caption always opens the original URL.
