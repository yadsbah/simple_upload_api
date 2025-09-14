# Upload API

A high-performance file upload service built with **Elysia** and **Bun** runtime, featuring secure file handling, duplicate detection, and Docker containerization with Nginx reverse proxy.

## 🚀 Features

- **High-Performance Uploads**: Built on Bun runtime for exceptional speed and efficiency
- **Secure File Handling**: Secret-based authentication for upload endpoints
- **Duplicate Detection**: MD5-based file hashing prevents duplicate uploads
- **Large File Support**: Supports files up to 10GB in size
- **Docker Ready**: Complete containerization with Docker Compose
- **Nginx Integration**: Reverse proxy with optimized file serving and caching
- **Type-Safe API**: Full TypeScript support with Elysia's built-in validation
- **Auto Directory Creation**: Automatically creates upload directories as needed

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Client      │───▶│     Nginx       │───▶│   Upload API    │
│                 │    │   (Port 9999)   │    │   (Port 3000)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │                        │
                              ▼                        ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │  Static Files   │    │  File Storage   │
                       │   (/uploads/)   │    │   (./uploads/)  │
                       └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

- [Bun](https://bun.sh/) runtime (latest version)
- [Docker](https://www.docker.com/) and Docker Compose (for containerized deployment)

## 🛠️ Installation

### Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/yadsbah/simple_upload_api.git
   cd uploadapi
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Set up environment variables**

   ```bash
   cp example.env .env
   ```

   Edit `.env` with your configuration:

   ```env
   CONTAINER_UPLOAD_DIR="/app/uploads/"
   ROOT_UPLOAD_DIR="./uploads"
   UPLOAD_SECRET="your-secure-secret-key"
   ```

4. **Start the development server**

   ```bash
   bun run dev
   ```

   The API will be available at `http://localhost:3000`

### Docker Deployment

1. **Configure environment variables**

   ```bash
   cp example.env .env
   # Edit .env with your production values
   ```

2. **Start with Docker Compose**

   ```bash
   docker-compose up -d
   ```

   The service will be available at `http://localhost:9999`

## 📚 API Documentation

### Base URL

- **Local Development**: `http://localhost:3000`
- **Docker Deployment**: `http://localhost:9999`

### Endpoints

#### `GET /`

Health check endpoint.

**Response:**

```json
{
  "message": "Upload API is running",
  "madeBy": "Kakas Group"
}
```

#### `POST /upload`

Upload a file to the server.

**Request Body:**

```json
{
  "file": "File", // The file to upload
  "ext": "string", // File extension (e.g., "jpg", "pdf", "mp4")
  "secret": "string" // Authentication secret
}
```

**Success Response (200):**

```json
{
  "url": "/uploads/abc123def456.jpg",
  "didExist": false,
  "fileName": "abc123def456"
}
```

**Error Responses:**

- `401 Unauthorized`: Invalid secret
- `500 Internal Server Error`: Upload failed

## 🔧 Configuration

### Environment Variables

| Variable               | Description                          | Default         |
| ---------------------- | ------------------------------------ | --------------- |
| `CONTAINER_UPLOAD_DIR` | Upload directory path in container   | `/app/uploads/` |
| `ROOT_UPLOAD_DIR`      | Host upload directory path           | `./uploads`     |
| `UPLOAD_SECRET`        | Secret key for upload authentication | `secret`        |

### File Storage

- Files are stored with MD5-hashed names to prevent conflicts
- Original file extensions are preserved
- Duplicate files are detected and return existing URLs
- Upload directory is automatically created if it doesn't exist

## 🐳 Docker Configuration

The project includes a complete Docker setup:

- **Multi-stage build** with Bun Alpine image
- **Nginx reverse proxy** for optimal file serving
- **Volume mounting** for persistent file storage
- **Health checks** and restart policies

### Docker Commands

```bash
# Build and start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build
```

## 🔒 Security Features

- **Secret-based authentication** for upload endpoints
- **File type validation** through extension checking
- **Secure file naming** using MD5 hashing
- **Nginx security headers** and caching policies

## 📊 Performance

- **Bun runtime**: Up to 3x faster than Node.js
- **Elysia framework**: High-performance web framework
- **Nginx caching**: Optimized static file delivery
- **Large file support**: Up to 10GB file uploads

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Made by

**Kakas Group** - Building innovative solutions with modern technology.

---

For support or questions, please open an issue in the repository.
