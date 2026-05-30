const fs = require('fs');
const path = require('path');

const baseDir = __dirname;
const supportedFormats = ['.jpg', '.jpeg', '.png', '.webp'];

// Exclude these directories from being scanned
const excludeDirs = ['docs', '.git', 'node_modules'];

function generateMetadata() {
    console.log('Generating metadata...');
    
    // Read all items in the base directory
    const items = fs.readdirSync(baseDir);
    
    for (const item of items) {
        const itemPath = path.join(baseDir, item);
        const stat = fs.statSync(itemPath);
        
        // Process only directories that are not in the exclude list
        if (stat.isDirectory() && !excludeDirs.includes(item)) {
            const characterName = item.toLowerCase();
            
            // Read all files in the character directory
            const files = fs.readdirSync(itemPath);
            
            // Filter only supported image formats
            const images = files.filter(file => {
                const ext = path.extname(file).toLowerCase();
                return supportedFormats.includes(ext);
            });
            
            if (images.length > 0) {
                const metadata = {
                    character: characterName,
                    images: images
                };
                
                const metadataPath = path.join(itemPath, 'metadata.json');
                fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), 'utf-8');
                console.log(`Generated metadata for ${characterName}: ${images.length} images.`);
            }
        }
    }
    
    console.log('Metadata generation complete.');
}

generateMetadata();
