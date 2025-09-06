import React from 'react';

export default function Components() {
  return (
    <div>
      <h1>Components & Props</h1>
      <p>This tutorial will cover how to create and use components in Next.js.</p>

      <h2>What are Components?</h2>
      <p>Components are the building blocks of React applications. A component is a self-contained piece of UI (User Interface). In Next.js, you can write components as functions or classes.</p>

      <h2>Creating a Component</h2>
      <p>It's a good practice to create a <code>components</code> directory in your project's root or inside the <code>app</code> directory to store your components.</p>
      <p>Here's an example of a simple functional component:</p>
      <pre><code>
        // components/Button.tsx
        import React from 'react';

        export default function Button({ children }) {
          return &lt;button&gt;{children}&lt;/button&gt;;
        }
      </code></pre>

      <h2>Using a Component</h2>
      <p>You can import and use this component in any of your pages:</p>
      <pre><code>
        import Button from '../components/Button';

        export default function MyPage() {
          return (
            &lt;div&gt;
              &lt;h1&gt;My Page&lt;/h1&gt;
              &lt;Button&gt;Click me&lt;/Button&gt;
            &lt;/div&gt;
          );
        }
      </code></pre>

      <h2>Props</h2>
      <p>Props (short for properties) are a way to pass data from a parent component to a child component. In the example above, <code>children</code> is a prop.</p>
      <p>You can define your own props to customize your components. For example, you could add a <code>color</code> prop to the Button component:</p>
      <pre><code>
        // components/Button.tsx
        export default function Button({ children, color }) {
          return &lt;button style={{ backgroundColor: color }}&gt;{children}&lt;/button&gt;;
        }

        // app/my-page/page.tsx
        &lt;Button color="blue"&gt;Click me&lt;/Button&gt;
      </code></pre>
    </div>
  );
}