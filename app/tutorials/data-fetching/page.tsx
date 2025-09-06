import React from 'react';

export default function DataFetching() {
  return (
    <div>
      <h1>Data Fetching in Next.js</h1>
      <p>This tutorial will cover data fetching strategies in Next.js.</p>

      <h2>Server-Side Rendering (SSR)</h2>
      <p>With Server-Side Rendering, the data for a page is fetched on the server every time a user requests it. This is useful for pages that have frequently changing data.</p>
      <p>To use SSR, you can use <code>getServerSideProps</code> in your page component.</p>
      <pre><code>
        export async function getServerSideProps(context) {
          const res = await fetch(`https://api.example.com/data`);
          const data = await res.json();

          return {
            props: { data }, // will be passed to the page component as props
          };
        }
      </code></pre>

      <h2>Static Site Generation (SSG)</h2>
      <p>With Static Site Generation, the data for a page is fetched at build time. This is useful for pages that don't change often, like a blog post.</p>
      <p>To use SSG, you can use <code>getStaticProps</code> in your page component.</p>
      <pre><code>
        export async function getStaticProps(context) {
          const res = await fetch(`https://api.example.com/data`);
          const data = await res.json();

          return {
            props: { data }, // will be passed to the page component as props
          };
        }
      </code></pre>

      <h2>Client-Side Data Fetching</h2>
      <p>You can also fetch data on the client-side, just like in a regular React application. You can use a library like SWR or React Query, or just use <code>useEffect</code> and <code>useState</code>.</p>
      <pre><code>
        import { useState, useEffect } from 'react';

        function Profile() {
          const [data, setData] = useState(null);
          const [isLoading, setLoading] = useState(true);

          useEffect(() => {
            fetch('/api/profile-data')
              .then((res) => res.json())
              .then((data) => {
                setData(data);
                setLoading(false);
              });
          }, []);

          if (isLoading) return &lt;p&gt;Loading...&lt;/p&gt;;
          if (!data) return &lt;p&gt;No profile data&lt;/p&gt;;

          return (
            &lt;div&gt;
              &lt;h1&gt;{data.name}&lt;/h1&gt;
              &lt;p&gt;{data.bio}&lt;/p&gt;
            &lt;/div&gt;
          );
        }
      </code></pre>
    </div>
  );
}