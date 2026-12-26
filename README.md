# Veda Garden — Vegetarian Restaurant Website

Veda Garden is a Next.js restaurant website concept for a vegetarian dining experience. The application includes a dish menu, customer accounts, cart and order flows, reservation features, and admin-facing order tools.

**Live demo:** [veda-garden.vercel.app](https://veda-garden.vercel.app)

## Project context

This project models the customer-facing and operational sides of a restaurant website: visitors can explore dishes and restaurant information, while account, cart, order, and reservation flows provide examples of common hospitality interactions. MongoDB/Mongoose models support application data, and the repository includes admin-oriented pages and API routes. The deployed demo is a project preview; confirm service availability and backend configuration before relying on it for real reservations or orders.

## Features

- Restaurant landing pages, menu browsing, and dish details
- Customer sign-up, login, and account settings
- Cart and order flows, including order-related pages
- Reservation experience and restaurant FAQs
- Admin-facing pages and API routes for menu and order workflows
- MongoDB-backed data models and email support

This is an application codebase, not a restaurant directory or booking marketplace. Confirm which services are implemented and available in a deployment before presenting them to customers.

## Technology

- Next.js App Router and React
- MongoDB with Mongoose
- Tailwind CSS and custom styles
- Nodemailer for email workflows

## Local setup

Requirements: Node.js, npm, and a MongoDB connection.

```bash
git clone https://github.com/Himanshu01628/Veda-Garden-Resto.git
cd Veda-Garden-Resto
npm install
```

Copy the example environment file and configure the values required by the app:

```bash
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For production:

```bash
npm run build
npm start
```

## SEO and search indexing

Page metadata is defined in `src/app/layout.js`; the repository also includes `src/app/robots.txt` and `src/app/sitemap.xml`. The deployed preview is linked above. Before a production release, verify that the sitemap uses the canonical public domain and only lists live pages. Keep restaurant location, hours, menu details, contact information, and any local-business structured data accurate and consistent with the actual business. SEO improvements can support discovery but cannot guarantee a Google ranking.

## License

No license file is currently provided. Contact the repository owner before reuse.
