#!/bin/bash

# =========================
# CONFIGURATION
# =========================
GITHUB_REPO="https://github.com/VNDR-MUSIC/MoneyWise.git"  # GitHub repository URL
BRANCH_NAME="develop"  # Branch to push to
COMMIT_MESSAGE=${1:-"Update Firebase prototype and admin dashboard"}  # Default commit message

# =========================
# SCRIPT START
# =========================

echo "🚀 Starting GitHub push process..."

# Initialize Git if not already
if [ ! -d ".git" ]; then
    echo "🔹 Initializing git repository..."
    git init
fi

# Add remote if not exists
if ! git remote | grep origin > /dev/null; then
    echo "🔹 Adding remote $GITHUB_REPO..."
    git remote add origin $GITHUB_REPO
else
    # If origin exists, update its URL
    echo "🔹 Updating remote origin URL to $GITHUB_REPO..."
    git remote set-url origin $GITHUB_REPO
fi

# Fetch remote branches
git fetch origin

# Create or switch to branch
if git show-ref --verify --quiet refs/heads/$BRANCH_NAME; then
    echo "🔹 Switching to existing branch $BRANCH_NAME..."
    git checkout $BRANCH_NAME
else
    echo "🔹 Creating new branch $BRANCH_NAME..."
    git checkout -b $BRANCH_NAME
fi

# Stage all changes
echo "🔹 Staging files..."
git add .

# Commit changes
echo "🔹 Committing changes..."
git commit -m "$COMMIT_MESSAGE"

# Push to GitHub
echo "🔹 Pushing branch $BRANCH_NAME to GitHub..."
git push -u origin $BRANCH_NAME

echo "✅ Done! Branch '$BRANCH_NAME' is now on GitHub under VNDR-MUSIC."
