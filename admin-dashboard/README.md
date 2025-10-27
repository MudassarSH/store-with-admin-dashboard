# Full Stack E-Commerce Admin Dashboard

## Introduction

This project is a comprehensive e-commerce admin dashboard built with Next.js 13, React, Tailwind CSS, Prisma, and MySQL. The dashboard allows administrators to manage products, orders, and user authentication effectively.

## Features

- **User Authentication**: Secure login and user management using Clerk.
- **Product Management**: Add, update, and delete products with image uploads.
- **Order Management**: View and manage customer orders.
- **Category Management**: Create and manage product categories.
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- MySQL
- Prisma

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/yourusername/ecommerce-admin-dashboard.git
   cd ecommerce-admin-dashboard
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**:
   Create a `.env` file in the root directory and add your database connection string and other necessary environment variables.

4. **Run Database Migrations**:
   ```bash
   npx prisma migrate dev
   ```

5. **Start the Development Server**:
   ```bash
   npm run dev
   ```

### Folder Structure

```
/src
  /components        # Reusable components
  /pages             # Next.js pages
  /prisma            # Prisma schema and migrations
  /styles            # Tailwind CSS styles
  /utils             # Utility functions
```

## Usage

1. **Login**: Access the admin dashboard via the login page.
2. **Dashboard Overview**: View key metrics and recent orders.
3. **Product Management**: Navigate to the products section to add or edit products.
4. **Order Management**: Check the orders section for order details and statuses.
5. **Category Management**: Manage categories through the categories section.

## Contributing

1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature/YourFeature
   ```
3. Make your changes and commit them:
   ```bash
   git commit -m "Add your feature"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/YourFeature
   ```
5. Create a pull request.

## License

This project is licensed under the MIT License.
```