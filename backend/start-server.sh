#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting SkillBazaar Backend Server...${NC}"

# Kill any existing process on port 8000
echo -e "${YELLOW}Checking for existing processes on port 8000...${NC}"
if lsof -ti:8000 > /dev/null 2>&1; then
    echo -e "${YELLOW}Found existing process on port 8000. Killing it...${NC}"
    lsof -ti:8000 | xargs kill -9 2>/dev/null
    sleep 2
fi

# Check if MongoDB URI is set
if [ ! -f .env ]; then
    echo -e "${RED}Error: .env file not found!${NC}"
    echo -e "${YELLOW}Please create a .env file with your MONGO_URI${NC}"
    exit 1
fi

# Start the server
echo -e "${GREEN}Starting server...${NC}"
npm start
