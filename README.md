# E-Commerce Seller Dashboard

A comprehensive e-commerce platform consisting of two interconnected applications: an **Admin Dashboard** for store management and a **Store Frontend** for customer-facing operations.

##  📋 Project Overview

This is a full-stack e-commerce solution with separate applications for:
- **Admin Dashboard**: Complete store management system for sellers
- **Store Frontend**: Customer-facing e-commerce store

##  ️ Architecture

### Admin Dashboard (`admin-dashboard/`)
**Primary Function**: Store management and analytics for sellers

**Tech Stack**:
- **Frontend**: Next.js 14.2.11 with React 18
- **Styling**: Tailwind CSS with custom design system
- **Authentication**: Clerk for user management
- **Database**: PostgreSQL with Prisma ORM
- **Payments**: Stripe integration
- **Image Storage**: Cloudinary integration
- **UI Components**: Radix UI primitives with custom shadcn/ui implementation
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for analytics

### Store Frontend (`store/`)
**Primary Function**: Customer-facing e-commerce store

**Tech Stack**:
- **Frontend**: Next.js 14.1.4 with React 18
- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: PostgreSQL with Prisma ORM
- **UI Components**: Radix UI primitives
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **TypeScript**: Full TypeScript support

##   Core Functionality

### Admin Dashboard Features

#### Store Management
- Multi-store support with store switcher
- Store creation and configuration
- Store settings management

#### Product Management
- Complete CRUD operations for products
- Product categorization with categories
- Size and color variants management
- Featured products and archive functionality
- Image upload and management via Cloudinary

#### Category & Billboard Management
- Category creation and organization
- Billboard management for storefront display
- Image upload and positioning

#### Order Management
- View and manage customer orders
- Order status tracking (paid/unpaid)
- Order item management

#### Analytics & Reporting
- **Total Revenue Tracking**: Real-time revenue calculations from paid orders
- **Sales Count**: Track total number of sales
- **Stock Management**: Monitor product inventory levels
- **Graph Revenue**: Visual analytics with Recharts
- Dashboard overview with key metrics

#### Payment Integration
- Stripe payment processing
- Webhook handling for payment status updates
- Order status synchronization

### Store Frontend Features

#### Customer Experience
- Store setup and initialization
- User authentication and registration
- Responsive design for all devices

##  🔗 How Both Applications Connect

### Shared Database Schema
Both applications use the same PostgreSQL database with the following core models:

#### Store Model
- Store information shared between both applications
- Multi-tenant architecture support

#### Admin Dashboard Extended Models
- **Billboard**: Storefront promotional displays
- **Category**: Product categorization system
- **Size & Color**: Product variant management
- **Product**: Complete product catalog with pricing, images, and variants
- **Order & OrderItem**: Complete order management system
- **Image**: Product image management

### API Integration Points

#### Store Management
- Both applications can create and manage stores
- Shared store data and configuration

#### Order Processing
- Store frontend handles customer orders
- Admin dashboard manages order fulfillment and status
- Real-time order status updates

#### Payment Flow
1. Store frontend processes customer orders
2. Admin dashboard manages payment status and order updates
3. Webhook integration for payment confirmation

##  ️ Database Schema

### Core Models (Shared)
- **Store**: `id`, `name`, `userId`, `createdAt`, `updatedAt`

### Admin Dashboard Exclusive Models
- **Billboard**: `id`, `storeId`, `label`, `imageUrl`
- **Category**: `id`, `storeId`, `billboardId`, `name`
- **Size**: `id`, `storeId`, `name`, `value`
- **Color**: `id`, `storeId`, `name`, `value`
- **Product**: `id`, `storeId`, `categoryId`, `name`, `price`, `isFeatured`, `isArchived`
- **Image**: `id`, `productId`, `url`
- **Order**: `id`, `storeId`, `isPaid`, `phone`, `address`
- **OrderItem**: `id`, `orderId`, `productId`

##   Getting Started

### Prerequisites
- Node.js (v14 or later)
- PostgreSQL database
- Clerk account for authentication
- Stripe account for payments
- Cloudinary account for image storage

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd seller-dashboard
   ```

2. **Install dependencies for both applications**:
   ```bash
   # Admin Dashboard
   cd admin-dashboard
   npm install

   # Store Frontend
   cd ../store
   npm install
   ```

3. **Set up environment variables**:
   Create `.env` files in both directories with:
   - `DATABASE_URL`: PostgreSQL connection string
   - `CLERK_SECRET_KEY`: Authentication secret
   - `STRIPE_API_KEY`: Payment processing
   - Cloudinary configuration

4. **Database setup**:
   ```bash
   # Run migrations
   npx prisma migrate dev

   # Generate Prisma client
   npx prisma generate
   ```

5. **Start development servers**:
   ```bash
   # Admin Dashboard
   cd admin-dashboard
   npm run dev

   # Store Frontend (in separate terminal)
   cd store
   npm run dev
   ```

##  📁 Project Structure

```
seller-dashboard/
├── admin-dashboard/          # Store management application
│   ├── app/
│   │   ├── (auth)/         # Authentication pages
   │   ├── (dashboard)/       # Main dashboard interface
   │    └── api/               # REST API endpoints
├── store/                    # Customer-facing store
│   ├── app/
│   │   ├── (auth)/         # Authentication pages
│   │    └── (root)/           # Public store pages
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utility functions
│    └── prisma/              # Database schema
```

##  🔧 Key Technologies

### Frontend
- **Next.js 14**: App router with server components
- **React 18**: Latest React features
- **Tailwind CSS**: Utility-first styling
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Custom component library

### Backend & Database
- **Prisma**: Type-safe database client
- **PostgreSQL**: Primary database
- **Clerk**: Authentication and user management
- **Stripe**: Payment processing
- **Cloudinary**: Image storage and optimization

### Development Tools
- **TypeScript**: Type safety
- **ESLint**: Code linting
- **PostCSS**: CSS processing

##   Design System

Both applications use a consistent design system with:
- Custom color palette with CSS variables
- Dark mode support
- Responsive design patterns
- Accessible component design

##  📊 Analytics & Monitoring

### Admin Dashboard Analytics
- Revenue tracking and visualization
- Sales performance metrics
- Inventory management
- Order analytics

##  🔄 Integration Points

### Data Flow
1. **Store Creation**: Both applications can create stores
2. **Product Management**: Admin dashboard manages products visible in store
3. **Order Processing**: Store creates orders, admin manages fulfillment
- **Real-time Updates**: Webhook-based order status synchronization

### Payment Processing
- Store frontend initiates orders
- Stripe handles payment processing
- Webhooks update order status in both applications

##   Deployment

Both applications can be deployed independently:
- **Vercel**: Recommended for Next.js applications
- **Database**: PostgreSQL with connection pooling
- **Environment Variables**: Secure configuration management

##  📝 License

This project is licensed under the MIT License.

---

**Note**: This is a comprehensive e-commerce platform designed for scalability and multi-store management. The separation between admin dashboard and store frontend allows for independent scaling and deployment strategies.
