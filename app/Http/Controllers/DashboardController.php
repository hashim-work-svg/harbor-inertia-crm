<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $account = Auth::user()->account;

        $organizationsCount = $account->organizations()->count();
        $contactsCount = $account->contacts()->count();
        $usersCount = $account->users()->count();
        $linkedContactsCount = $account->contacts()->whereNotNull('organization_id')->count();

        $topRegions = $account->organizations()
            ->select('region', DB::raw('COUNT(*) as total'))
            ->whereNotNull('region')
            ->where('region', '!=', '')
            ->groupBy('region')
            ->orderByDesc('total')
            ->limit(6)
            ->get()
            ->map(fn ($row) => [
                'region' => $row->region,
                'total' => (int) $row->total,
            ]);

        $recentOrganizations = $account->organizations()
            ->withCount('contacts')
            ->orderBy('name')
            ->limit(5)
            ->get(['id', 'name', 'city', 'region', 'phone'])
            ->map(fn ($org) => [
                'id' => $org->id,
                'name' => $org->name,
                'city' => $org->city,
                'region' => $org->region,
                'phone' => $org->phone,
                'contacts_count' => $org->contacts_count,
            ]);

        $recentContacts = $account->contacts()
            ->with('organization:id,name')
            ->orderBy('last_name')
            ->limit(5)
            ->get(['id', 'first_name', 'last_name', 'email', 'city', 'phone', 'organization_id'])
            ->map(fn ($contact) => [
                'id' => $contact->id,
                'name' => trim($contact->first_name.' '.$contact->last_name),
                'email' => $contact->email,
                'city' => $contact->city,
                'organization' => $contact->organization?->name ?? 'Independent',
            ]);

        return Inertia::render('Dashboard/Index', [
            'metrics' => [
                'organizations' => $organizationsCount,
                'contacts' => $contactsCount,
                'users' => $usersCount,
                'coverageRate' => $contactsCount > 0 ? round(($linkedContactsCount / $contactsCount) * 100) : 0,
            ],
            'topRegions' => $topRegions,
            'recentOrganizations' => $recentOrganizations,
            'recentContacts' => $recentContacts,
        ]);
    }
}
