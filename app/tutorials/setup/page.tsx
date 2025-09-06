import React from 'react';

export default function Setup() {
  return (
    <div>
      <h1>Setup & Project Structure</h1>
      <p>This tutorial will cover how to set up a new Next.js project and understand the folder structure.</p>
      
      <h2>Prerequisites</h2>
      <p>Before you begin, you need to have Node.js (version 18.17 or later) and npm installed on your machine.</p>

      <h2>Creating a new Next.js app</h2>
      <p>The easiest way to create a new Next.js app is by using <code>create-next-app</code>. Open your terminal and run the following command:</p>
      <pre><code>npx create-next-app@latest my-next-app</code></pre>
      <p>This command will create a new directory called <code>my-next-app</code> with a new Next.js project.</p>

      <h2>Project Structure</h2>
      <p>A new Next.js app using the App Router has the following structure:</p>
      <ul>
        <li><strong>app/:</strong> This is where your application's pages and components will live.</li>
        <li><strong>public/:</strong> This directory is for static assets like images and fonts.</li>
        <li><strong>next.config.mjs:</strong> This is the configuration file for Next.js.</li>
        <li><strong>package.json:</strong> This file contains the project's dependencies and scripts.</li>
      </ul>

      <h3>The `app` directory</h3>
      <p>The <code>app</code> directory is the most important directory in your project. It contains the following files:</p>
      <ul>
        <li><strong>layout.tsx:</strong> This is the root layout for your application. It's shared across all pages.</li>
        <li><strong>page.tsx:</strong> This is the main page of your application.</li>
        <li><strong>globals.css:</strong> This file contains global styles for your application.</li>
      </ul>
    </div>
  );
}