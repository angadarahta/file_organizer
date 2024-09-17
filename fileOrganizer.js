const fs = require('fs');
const path = require('path');

class FileOrganizer {
    constructor() {
        this.extensionMap = {
            // Images
            '.jpg': 'Images',
            '.jpeg': 'Images',
            '.png': 'Images',
            '.gif': 'Images',
            '.bmp': 'Images',
            '.svg': 'Images',
            '.webp': 'Images',
            
            // Documents
            '.pdf': 'Documents',
            '.doc': 'Documents',
            '.docx': 'Documents',
            '.txt': 'Documents',
            '.rtf': 'Documents',
            '.odt': 'Documents',
            
            // Spreadsheets
            '.xls': 'Spreadsheets',
            '.xlsx': 'Spreadsheets',
            '.csv': 'Spreadsheets',
            '.ods': 'Spreadsheets',
            
            // Presentations
            '.ppt': 'Presentations',
            '.pptx': 'Presentations',
            '.odp': 'Presentations',
            
            // Archives
            '.zip': 'Archives',
            '.rar': 'Archives',
            '.7z': 'Archives',
            '.tar': 'Archives',
            '.gz': 'Archives',
            
            // Code
            '.js': 'Code',
            '.html': 'Code',
            '.css': 'Code',
            '.py': 'Code',
            '.java': 'Code',
            '.cpp': 'Code',
            '.c': 'Code',
            '.php': 'Code',
            '.json': 'Code',
            '.xml': 'Code',
            
            // Audio
            '.mp3': 'Audio',
            '.wav': 'Audio',
            '.flac': 'Audio',
            '.aac': 'Audio',
            '.ogg': 'Audio',
            
            // Video
            '.mp4': 'Video',
            '.avi': 'Video',
            '.mkv': 'Video',
            '.mov': 'Video',
            '.wmv': 'Video',
            
            // Default
            'other': 'Other'
        };
    }

    // Get folder name for a given extension
    getFolderName(extension) {
        return this.extensionMap[extension.toLowerCase()] || this.extensionMap['other'];
    }

    // Create directory if it doesn't exist
    createDirectory(dirPath) {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`Created directory: ${dirPath}`);
        }
    }

    // Organize files in a directory
    organizeFiles(sourceDir = './') {
        try {
            console.log(`Organizing files in: ${path.resolve(sourceDir)}`);
            
            const files = fs.readdirSync(sourceDir);
            let movedCount = 0;
            let errorCount = 0;

            files.forEach(file => {
                const filePath = path.join(sourceDir, file);
                
                // Skip directories and the script itself
                if (fs.statSync(filePath).isDirectory() || file === 'fileOrganizer.js') {
                    return;
                }

                const extension = path.extname(file);
                const folderName = this.getFolderName(extension);
                const targetDir = path.join(sourceDir, folderName);
                
                try {
                    // Create target directory
                    this.createDirectory(targetDir);
                    
                    // Move file
                    const newFilePath = path.join(targetDir, file);
                    fs.renameSync(filePath, newFilePath);
                    console.log(`Moved: ${file} → ${folderName}/`);
                    movedCount++;
                    
                } catch (error) {
                    console.error(`Error moving ${file}: ${error.message}`);
                    errorCount++;
                }
            });

            console.log(`\nOrganization complete!`);
            console.log(`Files moved: ${movedCount}`);
            console.log(`Errors: ${errorCount}`);
            
        } catch (error) {
            console.error(`Error reading directory: ${error.message}`);
        }
    }

    // Display current file organization
    showCurrentOrganization(sourceDir = './') {
        try {
            const files = fs.readdirSync(sourceDir);
            const organization = {};
            
            files.forEach(file => {
                const filePath = path.join(sourceDir, file);
                if (fs.statSync(filePath).isFile()) {
                    const extension = path.extname(file) || 'No Extension';
                    const folderName = this.getFolderName(extension);
                    
                    if (!organization[folderName]) {
                        organization[folderName] = [];
                    }
                    organization[folderName].push(file);
                }
            });

            console.log('\nCurrent File Organization:');
            console.log('==========================');
            Object.keys(organization).forEach(folder => {
                console.log(`\n${folder}:`);
                organization[folder].forEach(file => {
                    console.log(`  📄 ${file}`);
                });
            });
            
        } catch (error) {
            console.error(`Error reading directory: ${error.message}`);
        }
    }
}

// Main execution
if (require.main === module) {
    const organizer = new FileOrganizer();
    const sourceDirectory = process.argv[2] || './';
    
    console.log('File Organizer Script');
    console.log('=====================\n');
    
    // Show current state
    organizer.showCurrentOrganization(sourceDirectory);
    
    // Ask for confirmation
    console.log('\nDo you want to organize these files? (yes/no)');
    process.stdin.once('data', (data) => {
        const response = data.toString().trim().toLowerCase();
        
        if (response === 'yes' || response === 'y') {
            console.log('\nStarting organization...\n');
            organizer.organizeFiles(sourceDirectory);
        } else {
            console.log('Organization cancelled.');
        }
        process.exit();
    });
}

module.exports = FileOrganizer;