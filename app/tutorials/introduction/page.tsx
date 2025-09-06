import React from 'react';

export default function Introduction() {
  return (
    <div>
      <h1>Introduction to Next.js</h1>
      <p>
        Welcome to the Next.js tutorial! In this series of lessons, you will learn the fundamentals of Next.js, a popular React framework for building server-rendered applications, static websites, and more.
      </p>
      <h2>What is Next.js?</h2>
      <p>
        Next.js is a React framework that gives you the best developer experience with all the features you need for production: hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more. No config needed.
      </p>
      <h2>Why use Next.js?</h2>
      <ul>
        <li><strong>Server-Side Rendering (SSR):</strong> Render React components on the server, which can improve performance and SEO.</li>
        <li><strong>Static Site Generation (SSG):</strong> Generate static HTML pages at build time, which can be served from a CDN for incredibly fast performance.</li>
        <li><strong>File-based Routing:</strong> Create routes by adding files to the <code>pages</code> directory. No need for a separate routing library.</li>
        <li><strong>API Routes:</strong> Easily create API endpoints as Node.js serverless functions.</li>
        <li><strong>Great Developer Experience:</strong> Features like Fast Refresh give you instantaneous feedback on edits to your React components.</li>
      </ul>
    </div>
  );
}
