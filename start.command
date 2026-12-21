#!/bin/bash
# Navigate to the project directory
cd "$(dirname "$0")"

echo "========================================================="
echo "Starting Report Suite Ultimate Local Server (Offline)..."
echo "========================================================="

# Open the browser to localhost:8000
open "http://localhost:8000"

# Start the python HTTP server
python3 -m http.server 8000
