#!/bin/bash
# Script to manage feedback data for GelatoConnect

# Set working directory to project root
cd "$(dirname "$0")/.."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
  echo "Error: Node.js is not installed. Please install Node.js to run this script."
  exit 1
fi

# Check if required npm packages are installed
if ! node -e "require('csv-parse')" &> /dev/null || ! node -e "require('csv-stringify/sync')" &> /dev/null; then
  echo "Installing required npm packages..."
  npm install csv-parse csv-stringify
fi

# Pass all arguments to the management script
node admin/manage_feedback.js "$@"

exit 0