# Express TypeScript Prisma Backend

A production-ready Express.js backend template with TypeScript, Prisma ORM, and PostgreSQL, optimized for Vercel deployment.

## 🚀 Features

- **Express.js** with TypeScript
- **Prisma ORM** with PostgreSQL
- **Structured Architecture** (Routes, Controllers, Services, Middleware)
- **Security** (Helmet, CORS, Rate Limiting)
- **Error Handling** with custom error middleware
- **Validation** middleware for request validation
- **Pagination** support for all list endpoints
- **Vercel Ready** with serverless configuration
- **Environment Configuration** with example files

## 📁 Project Structure

```
├── api/
│   └── index.ts                 # Vercel serverless entry point
├── prisma/
│   └── schema.prisma            # Database schema
├── src/
│   ├── controllers/             # Request handlers
│   │   ├── userController.ts
│   │   └── postController.ts
│   ├── middleware/              # Custom middleware
│   │   ├── errorHandler.ts
│   │   ├── rateLimiter.ts
│   │   └── validation.ts
│   ├── routes/                  # API routes
│   │   ├── userRoutes.ts
│   │   ├── postRoutes.ts
│   │   └── index.ts
│   ├── services/                # Business logic
│   │   ├── userService.ts
│   │   └── postService.ts
│   ├── types/                   # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/                   # Utility functions
│   │   ├── database.ts
│   │   └── response.ts
│   └── index.ts                 # Main application file
├── .gitignore
├── env.example                  # Environment variables template
├── package.json
├── tsconfig.json
├── vercel.json                  # Vercel configuration
└── README.md
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

1. Copy the environment template:
```bash
cp env.example .env
```

2. Update `.env` with your database credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS="http://localhost:3000,http://localhost:3001"
```

### 3. Database Setup

1. Generate Prisma client:
```bash
npm run prisma:generate
```

2. Run database migrations:
```bash
npm run prisma:migrate
```

### 4. Development

Start the development server:
```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 5. Seed Database (Optional)

To add sample data to your database:
```bash
npm run prisma:seed
```

This will create 2 users and 5 sample posts.

## 🚀 Vercel Deployment

### 1. Prerequisites

- Vercel account
- PostgreSQL database (recommended: Neon, Supabase, or Railway)

### 2. Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
```bash
npm i -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Set Environment Variables** in Vercel dashboard:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NODE_ENV`: `production`
   - `ALLOWED_ORIGINS`: Your frontend domains (comma-separated)

### 3. Database Migration on Vercel

After deployment, run the migration:
```bash
vercel env pull .env.production
npx prisma migrate deploy
```

## 📚 API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Users
- `POST /api/users` - Create user
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts` - Get all posts (paginated)
- `GET /api/posts/published` - Get published posts only
- `GET /api/posts/author/:authorId` - Get posts by author
- `GET /api/posts/:id` - Get post by ID
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Query Parameters

All list endpoints support pagination:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

Example: `GET /api/users?page=2&limit=5`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:deploy` - Deploy migrations (production)
- `npm run prisma:studio` - Open Prisma Studio
- `npm run vercel-build` - Build for Vercel deployment

## 🛡️ Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API request limiting
- **Input Validation** - Request data validation
- **Error Handling** - Secure error responses

## 📝 Database Schema

The template includes a simple blog-like schema with Users and Posts:

- **Users**: id, email, name, createdAt, updatedAt
- **Posts**: id, title, content, published, authorId, createdAt, updatedAt

## 🔄 Customization

This template is designed to be easily extensible:

1. **Add new models** in `prisma/schema.prisma`
2. **Create services** in `src/services/`
3. **Add controllers** in `src/controllers/`
4. **Define routes** in `src/routes/`
5. **Add middleware** in `src/middleware/`

## 📄 License

MIT License - feel free to use this template for your projects!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

**Happy Coding! 🎉**
