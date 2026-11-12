/**
 * sync_all.js
 * Synchronizes BOTH Events/Engagements and Technical Projects into js/data.js at once!
 */

const { execSync } = require('child_process');

console.log("=== 1/2: Synchronizing Events & Engagements ===");
execSync('node sync_events.js --write', { stdio: 'inherit' });

console.log("\n=== 2/2: Synchronizing Technical Projects ===");
execSync('node sync_projects.js --write', { stdio: 'inherit' });

console.log("\n>>> Portfolio synchronization complete! All changes written to js/data.js <<<");
