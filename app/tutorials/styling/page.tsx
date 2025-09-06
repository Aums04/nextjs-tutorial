import React from 'react';

export default function Styling() {
  return (
    <div>
      <h1>Styling in Next.js</h1>
      <p>This tutorial will cover different ways to style your Next.js application.</p>

      <h2>Global CSS</h2>
      <p>You can import CSS files directly into your pages or components. For global styles, you can import them into the root layout.</p>
      <p>We have already done this in our application by importing Bootstrap in <code>app/layout.tsx</code>:</p>
      <pre><code>import 'bootstrap/dist/css/bootstrap.min.css';</code></pre>

      <h2>CSS Modules</h2>
      <p>CSS Modules are a way to locally scope CSS. This means that the styles you write in a CSS Module will not affect other components.</p>
      <p>To use CSS Modules, create a file with the <code>.module.css</code> extension, for example <code>Button.module.css</code>.</p>
      <pre><code>
        /* components/Button.module.css */
        .error {
          color: white;
          background-color: red;
        }
      </code></pre>
      <p>Then, you can import and use it in your component:</p>
      <pre><code>
        import styles from './Button.module.css';

        export function Button() {
          return (
            &lt;button type="button" className={styles.error}&gt;
              Destroy
            &lt;/button&gt;
          );
        }
      </code></pre>

      <h2>Tailwind CSS</h2>
      <p>Tailwind CSS is a utility-first CSS framework that is very popular with Next.js. When we created our app, we included Tailwind CSS.</p>
      <p>You can use Tailwind's utility classes directly in your JSX:</p>
      <pre><code>
        &lt;h1 className="text-3xl font-bold underline"&gt;
          Hello, world!
        &lt;/h1&gt;
      </code></pre>
    </div>
  );
}