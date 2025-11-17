# Historical Coffee & Tea Shop Website

A beautiful, modern website for a historical reenactment coffee and tea shop business. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Home Page**: Welcome page with hero section, features, and call-to-action sections
- **Shop Page**: E-commerce-style page for selling coffee, tea, and handmade goods with category filtering
- **Events Page**: Calendar view showing upcoming historical reenactment events
- **Blog Page**: Blog with posts about the making process, historical details, and event stories
- **Admin Page**: Full content management system for managing products, blog posts, and events
  - Product management: Add, edit, and delete products
  - Blog post management: Create, edit, and delete blog posts with HTML content support
  - Event management: Add, edit, and delete events with date and status tracking
  - Password-protected admin access (default: `admin123`)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```powershell
npm install
```

2. Run the development server:
```powershell
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```powershell
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── blog/
│   │   ├── [id]/          # Individual blog post pages
│   │   └── page.tsx        # Blog listing page
│   ├── events/
│   │   └── page.tsx        # Events calendar page
│   ├── shop/
│   │   └── page.tsx        # Shop/products page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   └── Navigation.tsx      # Navigation component
└── public/                 # Static assets (add images here)
```

## Customization

### Adding Products

Edit the `products` array in `app/shop/page.tsx` to add or modify products.

### Adding Events

Edit the `events` array in `app/events/page.tsx` to add or modify upcoming events.

### Adding Blog Posts

Edit the `blogPosts` array in `app/blog/page.tsx` and add corresponding content in `app/blog/[id]/page.tsx`.

## Styling

The website uses a vintage/historical theme with custom colors defined in `tailwind.config.ts`:
- Vintage Brown: `#8B4513`
- Vintage Tan: `#D2B48C`
- Vintage Cream: `#F5E6D3`
- Vintage Dark: `#3E2723`

## Technologies

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library

## Admin Access

The admin page is accessible at `/admin`. Default password is `admin123`.

**Important**: Change the password in production! Edit the password check in `app/admin/page.tsx` or implement proper authentication.

### Admin Features

1. **Product Management**
   - Add new products with name, description, price, category, and emoji image
   - Edit existing products
   - Delete products
   - Filter by category (Coffee, Tea, Handmade Goods)

2. **Blog Post Management**
   - Create new blog posts with title, excerpt, full HTML content, date, category, and read time
   - Edit existing posts
   - Delete posts
   - Support for HTML formatting in content

3. **Event Management**
   - Add new events with name, location, date, description, and status
   - Edit existing events
   - Delete events
   - Mark events as upcoming or past

All data is stored in browser localStorage. In production, you should replace this with a proper database or CMS integration.

## Next Steps

- Replace localStorage with a proper database or CMS
- Add a payment integration for the shop (e.g., Stripe)
- Implement proper authentication for admin access
- Add image uploads for products and blog posts
- Implement a contact form
- Add SEO optimization
- Set up analytics

