const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.jsx')) results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
let changedFiles = 0;

files.forEach(file => {
  // skip Hero and Navbar as they are usually above the fold
  if (file.includes('Hero.jsx') || file.includes('Navbar.jsx')) return;
  
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content.replace(/<img\s+(?![^>]*loading=["']lazy["'])/g, '<img loading="lazy" ');
  
  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
    changedFiles++;
    console.log('Updated:', file);
  }
});

console.log('Total files updated:', changedFiles);
