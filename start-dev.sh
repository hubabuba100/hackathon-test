#!/bin/bash

echo "🚀 Starting Visit Counter App..."
echo ""
echo "This will start both backend and frontend servers."
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Trap Ctrl+C and cleanup
trap 'kill $(jobs -p) 2>/dev/null' EXIT

# Start backend
cd backend
npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start frontend
cd ../frontend
npm run dev &
FRONTEND_PID=$!

# Wait for both processes
wait
