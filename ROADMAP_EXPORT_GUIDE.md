# Q3 2025 Roadmap Export Guide

## Overview
This document explains the complete roadmap content export in CSV format, ready for bulk updates and Excel editing.

## Export File
**File**: `q3-2025-roadmap-export.csv`
**Format**: CSV with headers for Excel compatibility
**Last Updated**: July 9, 2025

## Current Feature Distribution

### Q3 2025 Features (20 total)

#### Growth Section (2 features)
- **More Pre-Integrated Global Brands** - Global brand integrations for revenue growth
- **Powerful AI-Estimator** - Smart estimation engine with AI agents

#### Efficiency Section (9 features)
- **Workflow Builder: Smart Production Paths** - Dynamic job routing across machines
- **Imposition: Adaptive Templates** - Intelligent, rule-driven layouts
- **Production Tracking and Operator Console** - Overhauled floor operations interface
- **AI Wizard for Workflow Setup** - AI-guided workflow configuration
- **Smart Packaging Recommendations** - Data-driven box suggestions
- **Intelligent Batching Rules** - Flexible job grouping strategies
- **AI Wizard for Imposition Setup** - Intelligent imposition template wizard
- **AI-powered Packaging Slips** - Smart, reusable packing slip templates

#### Control Section (5 features)
- **Enhanced Troubleshooting** - Redesigned order management interface
- **Logistics Pricing & Billing Automation** - 100% accurate shipping costs
- **Content Moderation** - Advanced content filtering tools
- **Configurable Packaging Workflow** - Self-service packaging validation
- **Pricing and Invoicing for SKU-Based Work** - Customer-defined pricing tables

### Beyond Q3 Features (4 features)
- **AI-Powered MIS** - Full suite of AI-driven MIS capabilities
- **Direct Mail Packaging and Labels** - Specialized production capabilities
- **End-to-End CO2 Tracking** - Integrated carbon footprint tracking
- **Machine Connectivity and Insights** - Enhanced machine connectivity

## CSV Column Structure

| Column | Description | Example |
|--------|-------------|---------|
| Section | Main roadmap section | "Q3 2025", "Beyond Q3" |
| Category | Feature category | "Growth", "Efficiency", "Control", "Beyond Q3" |
| Feature_ID | Unique identifier | "ai-estimator", "production-tracker" |
| Feature_Title | Display title | "Powerful AI-Estimator" |
| Feature_Description | Main description | Complete feature overview |
| How_To_Use_1 | First benefit/usage | Primary use case |
| How_To_Use_2 | Second benefit/usage | Secondary use case |
| How_To_Use_3 | Third benefit/usage | Tertiary use case |
| Quarter | Release timeline | "Q3", "Beyond Q3" |
| Background_Color | UI styling | "bg-white", "bg-gray-100" |

## Key Features of Current Export

### Content Quality
- All descriptions are PRD-based, not generic content
- Feature titles match exactly between roadmap and feedback board
- All "How To Use" points are specific and actionable
- Content reflects actual product capabilities and benefits

### Technical Integration
- Feature IDs match system implementation
- Background colors align with UI design
- All features have proper category mapping
- Complete 1-to-1 correspondence across components

### Recent Updates Included
- "Production Tracking and Operator Console" (simplified title)
- "AI-powered Packaging Slips" (new Efficiency feature)
- "Pricing and Invoicing for SKU-Based Work" (moved to Control)
- Updated descriptions based on latest PRD content

## Usage Instructions

### For Bulk Updates
1. Download `q3-2025-roadmap-export.csv`
2. Open in Excel or Google Sheets
3. Edit content while preserving column structure
4. Save as CSV format
5. Use with existing update script: `node update-roadmap-from-csv.js q3-2025-roadmap-export.csv`

### Column Requirements
- **Feature_ID**: Must remain unique and match system implementation
- **Section**: Keep consistent for proper categorization
- **Category**: Must match component structure
- **Background_Color**: Use existing values for UI consistency

### Content Guidelines
- Keep descriptions concise but comprehensive
- Ensure "How To Use" points are actionable
- Maintain professional tone throughout
- Use bullet points format for benefits

## System Synchronization
All exported content is synchronized across:
- Main roadmap (Q3Release.tsx)
- Feedback board (Feedback.tsx)
- Feedback modal (FeedbackModal.tsx)
- Image mappings (featureImageMapping.ts)
- Component rendering (FeatureCard.tsx)

## Notes
- Export represents current live system state
- All recent changes and updates included
- Ready for immediate bulk editing and updates
- Maintains full system compatibility