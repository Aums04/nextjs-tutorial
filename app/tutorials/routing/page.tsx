import React from 'react';
import Link from 'next/link';

export default function Routing() {
  return (
    <div>
      <h1>Pages & Routing</h1>
      <p>This tutorial will cover how routing works in Next.js.</p>

      <h2>File-based Routing</h2>
      <p>Next.js has a file-based routing system. This means that the routes in your application are determined by how you structure your files.</p>
      <p>For example, to create a new page at the <code>/about</code> route, you would create a new directory called <code>about</code> inside the <code>app</code> directory, and then create a <code>page.tsx</code> file inside it.</p>
      <pre><code>app/about/page.tsx</code></pre>

      <h2>Linking between pages</h2>
      <p>To link between pages, you can use the <code>Link</code> component from <code>next/link</code>.</p>
      <p>Here's an example of how to link to the about page:</p>
      <pre><code>
        import Link from 'next/link';

        &lt;Link href="/about"&gt;About&lt;/Link&gt;
      </code></pre>

      <h2>Dynamic Routes</h2>
      <p>You can also create dynamic routes. For example, to create a blog post page that can handle different slugs, you can create a file like this:</p>
      <pre><code>app/blog/[slug]/page.tsx</code></pre>
      <p>In this case, <code>[slug]</code> is a dynamic segment. You can access the value of the slug in your component using the <code>params</code> prop.</p>
    </div>
  );
}