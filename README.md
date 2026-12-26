# Veda Garden — Vegetarian Restaurant Website

Veda Garden is a Next.js restaurant website concept for a vegetarian dining experience. The application includes a dish menu, customer accounts, cart and order flows, reservation features, and admin-facing order tools.

## Features

- Restaurant landing pages, menu browsing, and dish details
- Customer sign-up, login, and account settings
- Cart, order, and reservation experiences
- Admin pages for managing menu and orders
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

Page metadata is defined in `src/app/layout.js`; the repository also includes `src/app/robots.txt` and `src/app/sitemap.xml`. Before deploying, verify that the sitemap uses the correct public site URL and only lists live, canonical pages. Keep titles, descriptions, menu details, and any local-business information accurate. SEO improvements can support discovery but cannot guarantee a Google ranking.

## License

No license file is currently provided. Contact the repository owner before reuse.
