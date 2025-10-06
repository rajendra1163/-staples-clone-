# Staples Promo Clone - Backend Migration Complete

## Backend Technology Stack

### Node.js + Express.js Backend
The backend has been successfully migrated from Python FastAPI to Node.js with Express.js.

**Tech Stack:**
- Node.js (v18+)
- Express.js (v4.18.2)
- MongoDB with Mongoose ODM (v8.0.3)
- CORS enabled for cross-origin requests
- Dotenv for environment variables

## API Endpoints

All API endpoints are prefixed with `/api`:

### 1. Root Endpoint
```
GET /api/
Response: { "message": "Hello World" }
```

### 2. Create Status Check
```
POST /api/status
Body: { "client_name": "string" }
Response: {
  "id": "uuid",
  "client_name": "string",
  "timestamp": "ISO Date"
}
```

### 3. Get Status Checks
```
GET /api/status
Response: [
  {
    "id": "uuid",
    "client_name": "string",
    "timestamp": "ISO Date"
  }
]
```

### 4. Health Check
```
GET /health
Response: {
  "status": "healthy",
  "timestamp": "ISO Date",
  "mongodb": "connected|disconnected"
}
```

## File Structure

```
/app/backend/
├── server.js          # Main Express server file
├── package.json       # Node.js dependencies
├── .env              # Environment variables
└── node_modules/     # Installed packages
```

## Environment Variables

The backend uses the following environment variables from `.env`:
- `MONGO_URL` - MongoDB connection string
- `DB_NAME` - Database name
- `PORT` - Server port (default: 8001)

## Key Features

✅ **Express.js Server** - Running on port 8001
✅ **MongoDB Integration** - Using Mongoose ODM
✅ **CORS Enabled** - Full cross-origin support
✅ **Error Handling** - Comprehensive error middleware
✅ **Graceful Shutdown** - Handles SIGTERM and SIGINT signals
✅ **Health Monitoring** - `/health` endpoint for status checks

## Running the Backend

The backend is managed by Supervisor and runs automatically:

```bash
# Check status
sudo supervisorctl status backend

# Restart backend
sudo supervisorctl restart backend

# View logs
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/backend.err.log
```

## Testing the API

```bash
# Test root endpoint
curl http://localhost:8001/api/

# Create a status check
curl -X POST http://localhost:8001/api/status \
  -H "Content-Type: application/json" \
  -d '{"client_name":"test"}'

# Get all status checks
curl http://localhost:8001/api/status

# Health check
curl http://localhost:8001/health
```

## Migration Notes

- Successfully migrated from Python FastAPI to Node.js Express
- All API routes maintained for frontend compatibility
- MongoDB connection using Mongoose instead of Motor
- Same port (8001) and API prefix (/api) preserved
- Zero breaking changes to the frontend
