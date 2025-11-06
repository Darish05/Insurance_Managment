#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "======================================"
echo "Insurance Policy Management - Setup Check"
echo "======================================"
echo ""

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null
then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Found${NC} ($NODE_VERSION)"
else
    echo -e "${RED}✗ Not found${NC}"
    echo "Please install Node.js from https://nodejs.org/"
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null
then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ Found${NC} ($NPM_VERSION)"
else
    echo -e "${RED}✗ Not found${NC}"
fi

# Check MongoDB
echo -n "Checking MongoDB... "
if command -v mongod &> /dev/null
then
    MONGO_VERSION=$(mongod --version | head -n 1)
    echo -e "${GREEN}✓ Found${NC}"
    
    # Check if MongoDB is running
    echo -n "Checking if MongoDB is running... "
    if pgrep -x mongod > /dev/null
    then
        echo -e "${GREEN}✓ Running${NC}"
    else
        echo -e "${YELLOW}⚠ Not running${NC}"
        echo "  Start with: sudo systemctl start mongod"
    fi
else
    echo -e "${YELLOW}⚠ Not found locally${NC}"
    echo "  You can use MongoDB Atlas (cloud) instead"
    echo "  Update MONGODB_URI in server/.env"
fi

echo ""
echo "======================================"
echo "Checking Project Structure"
echo "======================================"
echo ""

# Check server directory
echo -n "Checking server directory... "
if [ -d "server" ]; then
    echo -e "${GREEN}✓ Found${NC}"
    
    # Check server dependencies
    echo -n "Checking server dependencies... "
    if [ -d "server/node_modules" ]; then
        echo -e "${GREEN}✓ Installed${NC}"
    else
        echo -e "${YELLOW}⚠ Not installed${NC}"
        echo "  Run: cd server && npm install"
    fi
    
    # Check .env file
    echo -n "Checking server .env file... "
    if [ -f "server/.env" ]; then
        echo -e "${GREEN}✓ Found${NC}"
    else
        echo -e "${RED}✗ Not found${NC}"
        echo "  Create server/.env file with required variables"
    fi
else
    echo -e "${RED}✗ Not found${NC}"
fi

# Check client directory
echo -n "Checking client directory... "
if [ -d "client" ]; then
    echo -e "${GREEN}✓ Found${NC}"
    
    # Check client dependencies
    echo -n "Checking client dependencies... "
    if [ -d "client/node_modules" ]; then
        echo -e "${GREEN}✓ Installed${NC}"
    else
        echo -e "${YELLOW}⚠ Not installed${NC}"
        echo "  Run: cd client && npm install"
    fi
else
    echo -e "${RED}✗ Not found${NC}"
fi

echo ""
echo "======================================"
echo "Quick Setup Commands"
echo "======================================"
echo ""
echo "1. Install server dependencies:"
echo "   cd server && npm install"
echo ""
echo "2. Install client dependencies:"
echo "   cd client && npm install"
echo ""
echo "3. Start MongoDB (if local):"
echo "   sudo systemctl start mongod"
echo ""
echo "4. Start backend server:"
echo "   cd server && npm run dev"
echo ""
echo "5. Start frontend (in new terminal):"
echo "   cd client && npm start"
echo ""
echo "======================================"
