import os

# Comma-separated list of frontend origins allowed to call the API
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
