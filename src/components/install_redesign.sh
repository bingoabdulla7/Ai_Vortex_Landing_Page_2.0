#!/bin/bash

# AI Innovation Lab - Professional Redesign Installation Script
# This script will backup your current files and install the new design

echo "🚀 AI Innovation Lab - Professional Redesign Installer"
echo "=================================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -d "src/components" ]; then
    echo "❌ Error: Please run this script from your Main_Landing_Page/Page_Code directory"
    echo "   Example: cd Main_Landing_Page/Page_Code"
    echo "   Then run: bash install_redesign.sh"
    exit 1
fi

echo "✅ Found src/components directory"
echo ""

# Step 1: Create backup
echo "${BLUE}📦 Step 1: Creating backup...${NC}"
BACKUP_DIR="backup_$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"
cp -r src/components "$BACKUP_DIR/"
cp src/index.css "$BACKUP_DIR/"
echo "${GREEN}✅ Backup created: $BACKUP_DIR${NC}"
echo ""

# Step 2: Copy new components
echo "${BLUE}📁 Step 2: Installing new components...${NC}"

# Assuming redesigned files are in the same directory as this script
REDESIGN_DIR="$(dirname "$0")"

# Copy component files
cp "$REDESIGN_DIR/Hero.tsx" src/components/
echo "   ✅ Hero.tsx installed"

cp "$REDESIGN_DIR/AILab.tsx" src/components/
echo "   ✅ AILab.tsx installed"

cp "$REDESIGN_DIR/About.tsx" src/components/
echo "   ✅ About.tsx installed"

cp "$REDESIGN_DIR/Navbar.tsx" src/components/
echo "   ✅ Navbar.tsx installed"

cp "$REDESIGN_DIR/Footer.tsx" src/components/
echo "   ✅ Footer.tsx installed"

# Copy styles
cp "$REDESIGN_DIR/index.css" src/
echo "   ✅ index.css installed"

echo "${GREEN}✅ All components installed successfully!${NC}"
echo ""

# Step 3: Check dependencies
echo "${BLUE}🔍 Step 3: Checking dependencies...${NC}"
if [ -f "package.json" ]; then
    if grep -q "framer-motion" package.json; then
        echo "   ✅ framer-motion found"
    else
        echo "   ${YELLOW}⚠️  framer-motion not found - installing...${NC}"
        npm install framer-motion
    fi
    
    if grep -q "lucide-react" package.json; then
        echo "   ✅ lucide-react found"
    else
        echo "   ${YELLOW}⚠️  lucide-react not found - installing...${NC}"
        npm install lucide-react
    fi
else
    echo "   ${YELLOW}⚠️  package.json not found - skipping dependency check${NC}"
fi
echo ""

# Step 4: Final message
echo "${GREEN}🎉 Installation Complete!${NC}"
echo ""
echo "=================================================="
echo "Next steps:"
echo "1. Start your dev server: ${BLUE}npm run dev${NC}"
echo "2. Open your browser to: ${BLUE}http://localhost:5173${NC}"
echo "3. Check out the new design! ✨"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Complete documentation"
echo "   - QUICK_START.md - Quick implementation guide"
echo "   - SUMMARY.md - Overview of all enhancements"
echo ""
echo "💾 Backup Location: ${YELLOW}$BACKUP_DIR${NC}"
echo "   (Your original files are safe here)"
echo ""
echo "🔄 To rollback:"
echo "   cp -r $BACKUP_DIR/components/* src/components/"
echo "   cp $BACKUP_DIR/index.css src/"
echo ""
echo "=================================================="
echo "${GREEN}Happy launching! 🚀${NC}"
