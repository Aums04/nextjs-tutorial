import { fetchRevenue } from '@/app/lib/data';

export default async function Page() {
  const revenue = await fetchRevenue();

  return (
    <main>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <div className="col-span-4">
          <h2 className="text-xl font-semibold">Recent Revenue</h2>
          <div className="mt-4 rounded-xl bg-gray-50 p-4">
            <div className="bg-white p-6">
              <div className="flex items-end">
                {
                  revenue.map((item) => (
                    <div key={item.month} className="flex flex-col items-center">
                      <div style={{ height: `${item.revenue / 100}px` }} className="w-8 bg-blue-300"></div>
                      <p className="text-sm text-gray-500">{item.month}</p>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}