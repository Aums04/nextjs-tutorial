import React from 'react';
import Link from 'next/link';

const tutorials = [
  { id: "introduction", title: "Introduction" },
  { id: "setup", title: "Setup & Project Structure" },
  { id: "routing", title: "Pages & Routing" },
  { id: "components", title: "Components & Props" },
  { id: "styling", title: "Styling" },
  { id: "data-fetching", title: "Data Fetching" },
  { id: "api-routes", title: "API Routes" },
  { id: "deployment", title: "Deployment" },
];

export default function TutorialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav id="sidebar" className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
        <div className="position-sticky pt-3">
          <ul className="nav flex-column">
            {tutorials.map(tutorial => (
              <li className="nav-item" key={tutorial.id}>
                <Link className="nav-link" href={`/tutorials/${tutorial.id}`}>
                  {tutorial.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
        {children}
      </main>
    </>
  );
}
