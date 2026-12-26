import { Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

interface ReportsProps {
  byRegion: { region: string; org_count: number }[];
  topOrgs: {
    id: number;
    name: string;
    city: string;
    region: string;
    contacts_count: number;
  }[];
}

function ReportsPage({ byRegion, topOrgs }: ReportsProps) {
  const maxVal = Math.max(...byRegion.map(r => r.org_count), 1);

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Account &amp; Regional Reports</h1>
      <p className="mb-6 text-sm text-slate-500">
        Aggregated SQLite CRM metrics across active accounts, contact coverage, and regional territories.
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="p-6 bg-white border rounded-lg shadow-xs border-slate-200">
          <h2 className="mb-4 text-base font-bold text-slate-900">Organizations by Region</h2>
          <div className="space-y-3">
            {byRegion.map(row => (
              <div key={row.region}>
                <div className="flex justify-between mb-1 text-xs font-medium text-slate-700">
                  <span>{row.region}</span>
                  <span className="font-semibold text-slate-900">{row.org_count}</span>
                </div>
                <div className="w-full h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${Math.max(10, Math.round((row.org_count / maxVal) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-white border rounded-lg shadow-xs border-slate-200">
          <h2 className="mb-4 text-base font-bold text-slate-900">Top Accounts by Contact Depth</h2>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-xs uppercase border-b text-slate-500 border-slate-200">
                <th className="py-2 pr-3">Organization</th>
                <th className="py-2 pr-3">Territory</th>
                <th className="py-2 text-right">Contacts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topOrgs.map(org => (
                <tr key={org.id} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-3 font-medium text-slate-900">
                    <Link href={route('organizations.edit', org.id)} className="hover:text-teal-700">
                      {org.name}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-500">
                    {org.city}{org.region ? `, ${org.region}` : ''}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-teal-700">
                    {org.contacts_count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

ReportsPage.layout = (page: React.ReactNode) => (
  <MainLayout title="Reports" children={page} />
);

export default ReportsPage;
