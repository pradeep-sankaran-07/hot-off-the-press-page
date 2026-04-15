# GelatoConnect Roadmap Content Management

This guide shows you how to easily update your roadmap content using Excel/CSV files.

## Files Created

1. **`roadmap-content-template.csv`** - Your editable content file
2. **`update-roadmap-from-csv.js`** - Script to update the website from your CSV
3. **`ROADMAP_EDITING_GUIDE.md`** - This guide

## How to Update Your Roadmap (Simple 3-Step Process)

### Step 1: Edit the CSV File
1. Open `roadmap-content-template.csv` in Excel, Google Sheets, or any CSV editor
2. Edit the content in the rows and columns:
   - **Section**: Keep as "Growth", "Efficiency", "Control", or "Beyond Q2"
   - **Category**: Same as Section (used for grouping)
   - **Feature_ID**: Unique identifier (no spaces, use dashes)
   - **Feature_Title**: The main title shown on the website
   - **Feature_Description**: Full description text
   - **How_To_Use_1/2/3**: Three bullet points explaining how to use the feature
   - **Quarter**: Change to "Q3" for Q3 roadmap
   - **Background_Color**: Keep as "bg-gray-100" or "bg-white"

### Step 2: Save and Upload
1. Save your CSV file
2. Upload it back to this project (replace the existing file)

### Step 3: Run the Update Script
1. Open the terminal/console
2. Run: `node update-roadmap-from-csv.js`
3. The script will automatically:
   - Create a new roadmap page (Q3Release.tsx if you changed the quarter)
   - Update the feedback board with new features
   - Update the feedback modal with new options

## CSV Structure Explained

The CSV has these columns:

| Column | Description | Example |
|--------|-------------|---------|
| Section | Main category | "Growth" |
| Category | Same as Section | "Growth" |
| Feature_ID | Unique identifier | "customer-connectors" |
| Feature_Title | Display title | "Flexible Order Intake" |
| Feature_Description | Full description | "Managing multiple order intake..." |
| How_To_Use_1 | First bullet point | "Standardize connections across multiple systems" |
| How_To_Use_2 | Second bullet point | "Speed up onboarding of new customers" |
| How_To_Use_3 | Third bullet point | "Reduce IT effort and costs" |
| Quarter | Q2, Q3, Q4, etc. | "Q3" |
| Background_Color | CSS class | "bg-gray-100" |

## Example: Creating Q3 Roadmap

1. Open the CSV file
2. Change the Hero row's Quarter from "Q2" to "Q3"
3. Change the Hero row's Feature_Title to "Q3 2025 Roadmap"
4. Replace all the feature content with your Q3 initiatives
5. Keep the same structure: Growth, Efficiency, Control, Beyond Q3
6. Save the file
7. Run: `node update-roadmap-from-csv.js`

## Tips

- **Keep Feature_IDs unique**: Use lowercase letters, numbers, and dashes only
- **Maintain sections**: Keep the Growth/Efficiency/Control structure
- **Update quarter consistently**: If changing to Q3, update all relevant rows
- **Test changes**: The website will auto-refresh after running the script
- **Backup**: Keep a copy of your original CSV before major changes

## Troubleshooting

If the script doesn't work:
1. Check that your CSV file is properly formatted
2. Make sure all required columns are present
3. Verify Feature_IDs don't have spaces or special characters
4. Ensure the CSV file is in the root directory

## What Gets Updated

When you run the script, it updates:
- ✅ Main roadmap page (Q2Release.tsx → Q3Release.tsx)
- ✅ Feedback board features
- ✅ Feedback modal options
- ✅ All voting and interaction systems

The website will automatically reflect all your changes!