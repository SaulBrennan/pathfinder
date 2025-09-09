#!/bin/bash

# Git Upload Script for Bedrock FinOps
# This script automates the Git workflow for uploading changes

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in a Git repository
if [ ! -d ".git" ]; then
    print_error "Not in a Git repository. Please run this script from your project directory."
    exit 1
fi

# Get current branch
CURRENT_BRANCH=$(git branch --show-current)
print_status "Current branch: $CURRENT_BRANCH"

# Check for uncommitted changes
if [ -z "$(git status --porcelain)" ]; then
    print_warning "No changes to commit. Repository is up to date."
    exit 0
fi

# Show current status
print_status "Current Git status:"
git status --short

# Add all changes
print_status "Adding all changes..."
git add .

# Get commit message
if [ -n "$1" ]; then
    COMMIT_MSG="$1"
else
    # Generate default commit message based on changes
    CHANGED_FILES=$(git diff --cached --name-only | head -3 | tr '\n' ' ')
    COMMIT_MSG="Update: $CHANGED_FILES"
fi

# Commit changes
print_status "Committing changes with message: $COMMIT_MSG"
git commit -m "$COMMIT_MSG"

# Push to remote
print_status "Pushing to remote repository..."
if git push origin "$CURRENT_BRANCH"; then
    print_success "Successfully pushed to $CURRENT_BRANCH"
else
    print_error "Failed to push. Please check your remote configuration."
    exit 1
fi

# Show final status
print_status "Final repository status:"
git status --short

print_success "Upload complete!"
