# GelatoConnect Feedback Tracking

This admin directory contains tools for tracking and analyzing user feedback, early access requests, and feature upvotes from the GelatoConnect roadmap and feedback board.

## Feedback Tracking CSV

The main data file is located at:
```
admin/data/feedback_tracking.csv
```

This CSV file contains the following columns:
- `timestamp`: Date and time of the interaction (ISO format)
- `interaction_type`: Type of interaction (upvote, feedback, early_access)
- `feature_id`: ID of the feature being referenced
- `feature_name`: Name of the feature
- `category`: Feature category (Growth, Efficiency, Control, Beyond Q2, Other)
- `name`: User's name
- `email`: User's email address
- `details`: Additional details or comments
- `upvote_count`: Number of upvotes (for feedback items)

## Scripts for Managing Feedback Data

### Export Script

The `export_feedback.js` script is used to update the CSV file with the latest data from the application.

#### Prerequisites

The script requires Node.js and these npm packages:
```
npm install csv-parse csv-stringify
```

#### Usage

Run the script from the project root directory:
```
node admin/export_feedback.js
```

Or use the convenience shell script:
```
./admin/update_feedback.sh
```

This will:
1. Load existing CSV data
2. Load the latest app data from the JSON storage
3. Merge the data and remove duplicates
4. Sort by timestamp (newest first)
5. Write the updated CSV file

### Management Script

The `manage_feedback.js` script provides tools to view and modify feedback data (both in CSV and application storage).

#### Usage

Run the script from the project root directory with the following commands:
```
./admin/manage_feedback.sh list          # List all feedback items
./admin/manage_feedback.sh delete [id]   # Delete a specific feedback item by ID
./admin/manage_feedback.sh deleteall     # Delete all feedback items (requires confirmation)
./admin/manage_feedback.sh export        # Export all data to CSV
```

When you delete feedback using this tool, the changes are applied to both the JSON storage (used by the application) and the CSV file.

#### Example Workflow for Removing Inappropriate Content

1. List all feedback to find the ID of the inappropriate item:
   ```
   ./admin/manage_feedback.sh list
   ```

2. Delete the specific feedback item using its ID:
   ```
   ./admin/manage_feedback.sh delete 1679581234567
   ```

3. Confirm that the item has been removed:
   ```
   ./admin/manage_feedback.sh list
   ```

### Analysis Script

The `analyze_feedback.js` script generates insights and metrics from the feedback data.

#### Usage

Run the script from the project root directory:
```
node admin/analyze_feedback.js
```

This will:
1. Load data from the CSV file
2. Generate statistics and insights
3. Write the analysis to `admin/data/feedback_analysis.json`
4. Print a summary of key findings to the console

The analysis includes:
- Breakdown by interaction type
- Top upvoted features
- Features most requested for early access
- Most active days
- Common email domains
- Statistics by category

### Automation

You can set up a cron job or scheduled task to run these scripts regularly to keep the data updated with the latest feedback.

## Data Privacy

This data contains user contact information. Please ensure you handle this data in accordance with your privacy policy and applicable data protection regulations (GDPR, CCPA, etc.).

## Analysis

The standardized CSV format makes it easy to import this data into tools like:
- Excel or Google Sheets for basic analysis
- Tableau or Power BI for visualization
- Custom reporting tools

## Useful Queries

When analyzing this data, here are some useful queries:

1. Most requested features by upvote count:
   - Sort by `upvote_count` in descending order
   
2. Features with most early access requests:
   - Filter by `interaction_type` = "early_access"
   - Count by `feature_id`
   
3. Detailed feedback by category:
   - Filter by `interaction_type` = "feedback"
   - Group by `category`