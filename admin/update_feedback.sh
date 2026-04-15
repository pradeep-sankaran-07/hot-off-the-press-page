#!/bin/bash
# Script to update the feedback tracking CSV file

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

# Run the export script
echo "Updating feedback tracking CSV..."
node admin/export_feedback.js

# Check if the export was successful
if [ $? -eq 0 ]; then
  echo "Update complete!"
  echo "CSV file location: admin/data/feedback_tracking.csv"
  
  # Display record count
  RECORD_COUNT=$(tail -n +2 admin/data/feedback_tracking.csv | wc -l)
  echo "Total records: $RECORD_COUNT"
else
  echo "Error: Failed to update the feedback tracking CSV."
  exit 1
fi

# Ask if user wants to open the CSV file
read -p "Would you like to open the CSV file now? (y/n): " OPEN_FILE
if [[ "$OPEN_FILE" =~ ^[Yy]$ ]]; then
  # Try to open the file with the default application
  case "$(uname -s)" in
    Darwin)
      # macOS
      open "admin/data/feedback_tracking.csv"
      ;;
    Linux)
      # Linux
      xdg-open "admin/data/feedback_tracking.csv" &> /dev/null || \
      echo "Could not open the file. Please open it manually at: admin/data/feedback_tracking.csv"
      ;;
    CYGWIN*|MINGW*|MSYS*)
      # Windows
      start "admin/data/feedback_tracking.csv" &> /dev/null || \
      echo "Could not open the file. Please open it manually at: admin/data/feedback_tracking.csv"
      ;;
    *)
      echo "Could not open the file. Please open it manually at: admin/data/feedback_tracking.csv"
      ;;
  esac
fi

exit 0