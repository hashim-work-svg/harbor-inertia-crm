# Harbor CRM — Multi-Tenant Sales CRM (Laravel 11 + Inertia React)

**Harbor CRM** is a pure-Laravel (zero Filament) multi-tenant customer relationship management web application built with **Laravel 11**, **Inertia.js**, **React 18**, **TypeScript**, **Tailwind CSS**, and **SQLite**.

![Harbor CRM Executive Dashboard](screenshots/preview.png)

![Harbor CRM Organizations Directory & Search](screenshots/secondary.png)

## Highlights

- **Pure Laravel + Inertia React SPA**: Server-driven routing with seamless client-side Inertia page transitions—no separate REST boilerplate or Filament dependency.
- **Live SQLite Analytics & Reporting**: Real-time Executive Overview KPIs, regional territory breakdown bars, account contact depth reports, and quick-create actions.
- **Full CRUD & Soft-Delete Workflows**: Multi-tenant Organizations, Contacts, and Team Users with live search, trash filters, pagination, restore actions, and form validation.

## Quick Start

```bash
cp .env.example .env
touch database/database.sqlite
composer install
php artisan key:generate
php artisan migrate --seed
npm install
npm run build
php artisan serve
```

Demo login: `johndoe@example.com` / `secret`.

## License & Attribution

Customized from the MIT-licensed [liorocks/pingcrm-react](https://github.com/liorocks/pingcrm-react) project. Full original MIT license preserved in [LICENSE](LICENSE).
