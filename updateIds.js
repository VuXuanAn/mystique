const fs = require('fs');
const path = require('path');

const apiPath = path.join(__dirname, 'src/lib/api.ts');
let content = fs.readFileSync(apiPath, 'utf8');

let counter = 11147964068000;
const idMap = new Map();

// Generate a random numeric id
function getNewId(oldId) {
    if (!idMap.has(oldId)) {
        counter++;
        idMap.set(oldId, counter.toString());
    }
    return idMap.get(oldId);
}

// Map the old IDs defined in arrays.
const stringIdsMatch = content.match(/id: "(.*?)"/g);
if (stringIdsMatch) {
    stringIdsMatch.forEach(match => {
        const idMatched = match.match(/id: "(.*?)"/);
        if (idMatched && idMatched[1]) {
            getNewId(idMatched[1]);
        }
    });
}

// Now replace all id, categoryId, sectionId
idMap.forEach((newId, oldId) => {
    // We regex replace `id: "oldId"` -> `id: "newId"`
    content = content.replace(new RegExp(`id: "${oldId}"`, 'g'), `id: "${newId}"`);
    content = content.replace(new RegExp(`categoryId: "${oldId}"`, 'g'), `categoryId: "${newId}"`);
    content = content.replace(new RegExp(`sectionId: "${oldId}"`, 'g'), `sectionId: "${newId}"`);
});

fs.writeFileSync(apiPath, content, 'utf8');
console.log('API mock data IDs updated to numbers successfully.');
