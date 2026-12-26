import { Link } from '@inertiajs/react';
import { Building2, Users, UserCheck, ShieldCheck, ArrowUpRight, Plus } from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';

interface DashboardProps {
  metrics: {
    organizations: number;
    contacts: number;
    users: number;
    coverageRate: number;
  };
  topRegions: { region: string; total: number }[];
  recentOrganizations: {
    id: number;
    name: string;
    city: string;
    region: string;
    phone: string;
    contacts_count: number;
  }[];
  recentContacts: {
    id: number;
    name: string;
    email: string;
    city: string;
    organization: string;
  }[];
}

function DashboardPage({
  metrics,
  topRegions,
  recentOrganizations,
  recentContacts
}: DashboardProps) {
  const maxRegion = Math.max(...topRegions.map(r => r.total), 1);

  const cards = [
    {
      label: 'Active Organizations',
      value: metrics.organizations,
      sub: 'Multi-tenant accounts',
      icon: Building2,
      accent: 'bg-teal-50 text-teal-700 border-teal-200'
    },
    {
      label: 'CRM Contacts',
      value: metrics.contacts,
      sub: 'Synced directory records',
      icon: Users,
      accent: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    {
      label: 'Account Coverage',
      value: `${metrics.coverageRate}%`,
      sub: 'Contacts mapped to orgs',
      icon: UserCheck,
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      label: 'Team Seats',
      value: metrics.users,
      sub: 'Role-scoped workspace users',
      icon: ShieldCheck,
      accent: 'bg-amber-50 text-amber-700 border-amber-200'
    }
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Executive Overview</h1>
          <p className="mt-1 text-sm text-slate-500">
            Live SQLite-backed organization directory, contact relationships, and regional pipeline distribution.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={route('organizations.create')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 rounded-md hover:bg-teal-700 transition"
          >
            <Plus className="w-4 h-4" />
            New Organization
          </Link>
          <Link
            href={route('contacts.create')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition"
          >
            <Plus className="w-4 h-4" />
            New Contact
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(card => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="p-5 bg-white border rounded-lg shadow-xs border-slate-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide uppercase text-slate-500">
                  {card.label}
                </span>
                <span className={`p-2 border rounded-md ${card.accent}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-bold text-slate-900">{card.value}</div>
              <div className="mt-1 text-xs text-slate-500">{card.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="p-5 bg-white border rounded-lg shadow-xs border-slate-200 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">Key Organizations</h2>
            <Link
              href={route('organizations')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
            >
              View all {metrics.organizations}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-xs uppercase border-b text-slate-500 border-slate-200">
                  <th className="py-2.5 pr-4">Organization</th>
                  <th className="py-2.5 pr-4">City / Region</th>
                  <th className="py-2.5 pr-4">Phone</th>
                  <th className="py-2.5 text-right">Contacts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrganizations.map(org => (
                  <tr key={org.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-4 font-medium text-slate-900">
                      <Link
                        href={route('organizations.edit', org.id)}
                        className="hover:text-teal-700"
                      >
                        {org.name}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">
                      {org.city}
                      {org.region ? `, ${org.region}` : ''}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-500">{org.phone}</td>
                    <td className="py-2.5 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-teal-50 text-teal-700">
                        {org.contacts_count}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-5 bg-white border rounded-lg shadow-xs border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">Regional Distribution</h2>
            <Link
              href={route('reports')}
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              Full Report
            </Link>
          </div>
          <div className="space-y-3.5">
            {topRegions.map(row => (
              <div key={row.region}>
                <div className="flex justify-between mb-1 text-xs font-medium text-slate-700">
                  <span>{row.region}</span>
                  <span className="font-semibold text-slate-900">{row.total} orgs</span>
                </div>
                <div className="w-full h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-teal-600"
                    style={{ width: `${Math.max(12, Math.round((row.total / maxRegion) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-4 mt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase text-slate-500">Recent Contacts</span>
              <Link
                href={route('contacts')}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Directory
              </Link>
            </div>
            <ul className="space-y-2">
              {recentContacts.slice(0, 3).map(c => (
                <li key={c.id} className="flex items-center justify-between text-xs">
                  <Link
                    href={route('contacts.edit', c.id)}
                    className="font-medium truncate text-slate-800 hover:text-teal-700"
                  >
                    {c.name}
                  </Link>
                  <span className="ml-2 truncate text-slate-400">{c.organization}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

DashboardPage.layout = (page: React.ReactNode) => (
  <MainLayout title="Dashboard" children={page} />
);

export default DashboardPage;
