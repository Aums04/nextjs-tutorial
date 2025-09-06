
'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  // ... (pagination logic will be added later)

  return (
    <>
      {/* Previous Button */}
      <Link
        href={createPageURL(currentPage - 1)}
        className={currentPage <= 1 ? 'pointer-events-none text-gray-300' : ''}
      >
        Previous
      </Link>

      {/* Next Button */}
      <Link
        href={createPageURL(currentPage + 1)}
        className={currentPage >= totalPages ? 'pointer-events-none text-gray-300' : ''}
      >
        Next
      </Link>
    </>
  );
}
