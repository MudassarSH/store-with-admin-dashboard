# E-Commerce Store Frontend

A customer-facing e-commerce store built with Next.js, designed to work in conjunction with the Admin Dashboard for complete store management.

##  Introduction

This is the frontend application for the e-commerce platform, providing customers with a seamless shopping experience while integrating with the backend management system.

##  Tech Stack

- **Framework**: Next.js 14.1.4 with App Router
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives with custom implementation

##  Features

### Customer Experience
- **Store Setup**: Automatic store initialization and configuration
- **User Authentication**: Secure login and registration via Clerk
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Multi-store Support**: Architecture designed for multiple store instances

### Store Management
- **Store Creation**: Dynamic store setup and management
- **Multi-tenant Architecture**: Support for independent store operations

##  Project Structure

```
store/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── sign-in/           # Login functionality
│   │    └── sign-up/           # Registration functionality
├── components/                 # Reusable UI components
│   ├── ui/                   # Component library
│    └── modals/                 # Modal components
├── hooks/                     # Custom React hooks
├── lib/                       # Utility functions and database client
└── prisma/                    # Database schema and migrations
```

##  Getting Started

### Prerequisites

- Node.js (v14 or later)
- PostgreSQL database
- Clerk account for authentication

### Installation

1. **Navigate to store directory**:
   ```bash
   cd store
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file with:
   - `DATABASE_URL`: PostgreSQL connection string
   - `CLERK_SECRET_KEY`: Authentication secret

4. **Database setup**:
   ```bash
   # Run migrations
   npx prisma migrate dev

   # Generate Prisma client
   npx prisma generate
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the store.

##  Integration with Admin Dashboard

This store frontend works in conjunction with the Admin Dashboard application:

### Data Flow
- **Store Configuration**: Both applications can create and manage stores
- **Shared Database**: Uses the same PostgreSQL database schema
- **Multi-store Architecture**: Supports multiple independent store instances

### Shared Models
- **Store**: Core store information shared between both applications

##  Deployment

The store frontend can be deployed independently:
- **Vercel**: Recommended for Next.js applications
- **Environment Variables**: Secure configuration for production

##  Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

##  License

This project is licensed under the MIT License.

---

**Note**: This is the customer-facing component of the e-commerce platform, designed to provide a seamless shopping experience while maintaining integration with the backend management system.
