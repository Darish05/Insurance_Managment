#!/bin/bash

# Insurance Policy Management System - Auto Setup Script
# This script automates the installation of dependencies

echo "=========================================="
echo "Insurance Policy Management - Auto Setup"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if we're in the right directory
if [ ! -d "server" ] || [ ! -d "client" ]; then
    echo -e "${RED}Error: Please run this script from the Exp9 directory${NC}"
    exit 1
fi

# Install server dependencies
echo -e "${YELLOW}Installing server dependencies...${NC}"
cd server
if npm install; then
    echo -e "${GREEN}✓ Server dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install server dependencies${NC}"
    exit 1
fi
cd ..

echo ""

# Install client dependencies
echo -e "${YELLOW}Installing client dependencies...${NC}"
cd client
if npm install; then
    echo -e "${GREEN}✓ Client dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install client dependencies${NC}"
    exit 1
fi
cd ..

echo ""
echo "=========================================="
echo -e "${GREEN}✓ Setup completed successfully!${NC}"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Make sure MongoDB is running:"
echo "   sudo systemctl start mongod"
echo ""
echo "2. Start the backend server (in one terminal):"
echo "   cd server && npm run dev"
echo ""
echo "3. Start the frontend (in another terminal):"
echo "   cd client && npm start"
echo ""
echo "4. Open your browser at: http://localhost:3000"
echo ""
echo "=========================================="
echo "For detailed documentation, see README.md"
echo "=========================================="
