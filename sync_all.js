/**
 * sync_all.js
 * Synchronizes Events/Engagements, Technical Projects, and Achievements into js/data.js at once!
 */

const { execSync } = require('child_process');

console.log("=== 1/3: Synchronizing Events & Engagements ===");
execSync('node sync_events.js --write', { stdio: 'inherit' });

console.log("\n=== 2/3: Synchronizing Technical Projects ===");
execSync('node sync_projects.js --write', { stdio: 'inherit' });

console.log("\n=== 3/3: Synchronizing Achievements ===");
execSync('node sync_achievements.js --write', { stdio: 'inherit' });

console.log("\n>>> Portfolio synchronization complete! All changes written to js/data.js <<<");
