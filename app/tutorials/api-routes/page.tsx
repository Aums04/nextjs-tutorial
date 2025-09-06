import React from 'react';

export default function ApiRoutes() {
  return (
    <div>
      <h1>API Routes</h1>
      <p>This tutorial will cover how to create API routes in Next.js.</p>

      <h2>What are API Routes?</h2>
      <p>API routes provide a solution to build your API with Next.js. Any file inside the folder <code>app/api</code> is mapped to <code>/api/*</code> and will be treated as an API endpoint instead of a page.</p>

      <h2>Creating an API Route</h2>
      <p>To create an API route, create a new file inside the <code>app/api</code> directory. For example, you can create a file called <code>hello/route.ts</code> that will be accessible at <code>/api/hello</code>.</p>
      <pre><code>
        // app/api/hello/route.ts
        import { NextResponse } from 'next/server';

        export async function GET(request: Request) {
          return new Response('Hello, Next.js!');
        }
      </code></pre>
      <p>Now, if you visit <code>/api/hello</code>, you will see the text "Hello, Next.js!".</p>

      <h2>Dynamic API Routes</h2>
      <p>You can also create dynamic API routes. For example, to get a user by their ID, you can create a file like this:</p>
      <pre><code>app/api/users/[id]/route.ts</code></pre>
      <p>You can then access the ID from the request:</p>
      <pre><code>
        import { NextResponse } from 'next/server';

        export async function GET(
          request: Request,
          { params }: { params: { id: string } }
        ) {
          const id = params.id;
          // ... fetch user from database
          return NextResponse.json({ id, name: `User ${id}` });
        }
      </code></pre>
    </div>
  );
}