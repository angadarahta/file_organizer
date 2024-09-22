const fs = require('fs');

// Create sample files for testing
function createSampleFiles() {
    const sampleFiles = [
        'document.pdf',
        'resume.docx',
        'notes.txt',
        'photo.jpg',
        'screenshot.png',
        'animation.gif',
        'data.xlsx',
        'budget.csv',
        'presentation.pptx',
        'script.js',
        'styles.css',
        'index.html',
        'music.mp3',
        'video.mp4',
        'archive.zip',
        'backup.rar',
        'config.json',
        'readme.md'
    ];

    console.log('Creating sample files...\n');
    
    sampleFiles.forEach(filename => {
        fs.writeFileSync(filename, `This is a sample ${filename} file for testing.`);
        console.log(`Created: ${filename}`);
    });
    
    console.log('\nSample files created successfully!');
    console.log('Run "node fileOrganizer.js" to organize them.');
}

createSampleFiles();