#!/bin/bash

# Backup script for the web development mastery platform

# Define backup directory
BACKUP_DIR="./backup"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Define the date format for the backup file
DATE=$(date +"%Y%m%d_%H%M%S")

# Backup frontend and backend directories
tar -czf $BACKUP_DIR/frontend_backup_$DATE.tar.gz ./frontend
tar -czf $BACKUP_DIR/backend_backup_$DATE.tar.gz ./backend

# Backup course content
tar -czf $BACKUP_DIR/course_content_backup_$DATE.tar.gz ./course-content

# Backup scripts
tar -czf $BACKUP_DIR/scripts_backup_$DATE.tar.gz ./scripts

# Print completion message
echo "Backup completed successfully! Files are stored in $BACKUP_DIR."