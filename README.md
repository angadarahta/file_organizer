## File Organization Script

A simple Node.js script that automatically organizes files into folders based on their extensions.

### Features
- 📁 Automatically categorizes files by extension
- 🎯 Supports common file types (images, documents, code, etc.)
- 🔄 Safe operation with confirmation prompt
- 📊 Shows organization preview before executing
- 🛠️ Easy to extend with new file types

### Installation & Setup

1. **Ensure Node.js is installed** on your system
2. **Save the scripts** in the directory you want to organize
3. **Optional**: Install as a package
   ```bash
   npm init -y
   ```

### Usage

#### Method 1: Basic Organization
```bash
node fileOrganizer.js
```

#### Method 2: Organize Specific Directory
```bash
node fileOrganizer.js /path/to/directory
```

#### Method 3: Create Sample Files (for testing)
```bash
node createSampleFiles.js
```

#### Method 4: Using npm scripts (if package.json is used)
```bash
npm run organize    # Organize files
npm run samples     # Create sample files
```

### How It Works

1. **Scan Directory**: The script scans the current (or specified) directory
2. **Preview**: Shows how files will be organized
3. **Confirmation**: Asks for user confirmation before moving files
4. **Organization**: Creates folders and moves files accordingly

### Supported File Types

- **Images**: .jpg, .jpeg, .png, .gif, .bmp, .svg, .webp
- **Documents**: .pdf, .doc, .docx, .txt, .rtf, .odt
- **Spreadsheets**: .xls, .xlsx, .csv, .ods
- **Presentations**: .ppt, .pptx, .odp
- **Archives**: .zip, .rar, .7z, .tar, .gz
- **Code**: .js, .html, .css, .py, .java, .cpp, .c, .php, .json, .xml
- **Audio**: .mp3, .wav, .flac, .aac, .ogg
- **Video**: .mp4, .avi, .mkv, .mov, .wmv
- **Other**: All other file types go to "Other" folder

### Customization

You can easily add new file types by modifying the `extensionMap` in `fileOrganizer.js`:

```javascript
this.extensionMap = {
    '.your-extension': 'Your-Folder-Name',
    // ... existing mappings
};
```

### Safety Features

- ✅ Asks for confirmation before moving files
- ✅ Preserves the original script file
- ✅ Handles errors gracefully
- ✅ Doesn't modify directories, only files

### Example Output
```
File Organizer Script
=====================

Current File Organization:
==========================

Documents:
  📄 document.pdf
  📄 resume.docx
  📄 notes.txt

Images:
  📄 photo.jpg
  📄 screenshot.png

Do you want to organize these files? (yes/no)
```

### Requirements
- Node.js 12.0 or higher
- File system write permissions

### License
MIT License - Feel free to modify and distribute