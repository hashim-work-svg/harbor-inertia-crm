<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ReportsController extends Controller
{
    public function index(): Response
    {
        $account = Auth::user()->account;

        $byRegion = $account->organizations()
            ->select('region', DB::raw('COUNT(*) as org_count'))
            ->whereNotNull('region')
            ->where('region', '!=', '')
            ->groupBy('region')
            ->orderByDesc('org_count')
            ->limit(10)
            ->get();

        $topOrgs = $account->organizations()
            ->withCount('contacts')
            ->orderByDesc('contacts_count')
            ->limit(8)
            ->get(['id', 'name', 'city', 'region'])
            ->map(fn ($o) => [
                'id' => $o->id,
                'name' => $o->name,
                'city' => $o->city,
                'region' => $o->region,
                'contacts_count' => $o->contacts_count,
            ]);

        return Inertia::render('Reports/Index', [
            'byRegion' => $byRegion,
            'topOrgs' => $topOrgs,
        ]);
    }
}
