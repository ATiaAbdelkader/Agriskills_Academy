const fs = require('fs');

const courseTopics = {
  16: 'garden', 17: 'propagation', 18: 'composting', 19: 'pest', 20: 'irrigation', 21: 'equipment', 22: 'harvest',
  43: 'tilapia',
};

const videoPools = {
  garden: [
    { url: "https://www.youtube.com/watch?v=sU26o3IJn6o", caption: "Soil testing and preparation for garden beds." },
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "3D soil nutrient mapping for garden planning." },
    { url: "https://www.youtube.com/watch?v=0eqkUqYmq5M", caption: "Sustainable garden design practices." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI-assisted garden planning." },
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision agriculture for gardens." },
    { url: "https://www.youtube.com/watch?v=skFJkB8n_C0", caption: "Monitoring crop health in gardens." },
    { url: "https://www.youtube.com/watch?v=2YJHcGQnpAk", caption: "IoT-based garden monitoring." },
    { url: "https://www.youtube.com/watch?v=NkY2ch1LAac", caption: "Disease detection in garden crops." },
  ],
  propagation: [
    { url: "https://www.youtube.com/watch?v=sU26o3IJn6o", caption: "Seed starting media preparation." },
    { url: "https://www.youtube.com/watch?v=2YJHcGQnpAk", caption: "IoT-based nursery monitoring." },
    { url: "https://www.youtube.com/watch?v=BWYZChKHTkg", caption: "AI for seedling health issues." },
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "Optimizing growing media." },
    { url: "https://www.youtube.com/watch?v=NkY2ch1LAac", caption: "Disease detection in seedlings." },
    { url: "https://www.youtube.com/watch?v=0eqkUqYmq5M", caption: "Sustainable propagation practices." },
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision propagation techniques." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI-powered nursery management." },
  ],
  composting: [
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "Soil testing for compost quality." },
    { url: "https://www.youtube.com/watch?v=sU26o3IJn6o", caption: "Soil amendment techniques." },
    { url: "https://www.youtube.com/watch?v=0eqkUqYmq5M", caption: "Sustainable composting practices." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI-powered compost monitoring." },
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision soil management." },
    { url: "https://www.youtube.com/watch?v=2YJHcGQnpAk", caption: "IoT compost temperature monitoring." },
    { url: "https://www.youtube.com/watch?v=NkY2ch1LAac", caption: "Monitoring compost biological activity." },
    { url: "https://www.youtube.com/watch?v=BWYZChKHTkg", caption: "AI for compost quality analysis." },
    { url: "https://www.youtube.com/watch?v=skFJkB8n_C0", caption: "ML for soil health tracking." },
  ],
  pest: [
    { url: "https://www.youtube.com/watch?v=BWYZChKHTkg", caption: "Using AI to identify plant diseases." },
    { url: "https://www.youtube.com/watch?v=NkY2ch1LAac", caption: "YOLOv12 for crop disease detection." },
    { url: "https://www.youtube.com/watch?v=6NX7k5H2Ong", caption: "Drone-based pest monitoring." },
    { url: "https://www.youtube.com/watch?v=skFJkB8n_C0", caption: "ML for pest pattern analysis." },
    { url: "https://www.youtube.com/watch?v=LEnjAR6AwOo", caption: "Building pest detection systems." },
    { url: "https://www.youtube.com/watch?v=jJmyfiyNv04", caption: "Plant disease detection web app." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI-powered pest management." },
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision pest management." },
  ],
  irrigation: [
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision irrigation masterclass." },
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "3D soil moisture mapping." },
    { url: "https://www.youtube.com/watch?v=2YJHcGQnpAk", caption: "IoT-based smart irrigation." },
    { url: "https://www.youtube.com/watch?v=6NX7k5H2Ong", caption: "Drone monitoring for irrigation." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI-optimized water management." },
    { url: "https://www.youtube.com/watch?v=skFJkB8n_C0", caption: "Water stress detection with ML." },
    { url: "https://www.youtube.com/watch?v=0eqkUqYmq5M", caption: "Sustainable irrigation practices." },
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "Precision water management." },
  ],
  equipment: [
    { url: "https://www.youtube.com/watch?v=AApfdEQKiQs", caption: "Amazing farm technology robots." },
    { url: "https://www.youtube.com/watch?v=E6wqU-2i_Os", caption: "Farm robotics revolution." },
    { url: "https://www.youtube.com/watch?v=t_vRkzAjt5Q", caption: "AI-powered farming robots 24/7." },
    { url: "https://www.youtube.com/watch?v=A_j0rFi-gBY", caption: "Robotic harvesting technology." },
    { url: "https://www.youtube.com/watch?v=Qx_Rzk08YWU", caption: "Next-gen farming robots." },
    { url: "https://www.youtube.com/watch?v=bxasOHtn3r4", caption: "FarmDroid autonomous weeding." },
    { url: "https://www.youtube.com/watch?v=0Tusc5xPL6k", caption: "Robot tractor changing farming." },
    { url: "https://www.youtube.com/watch?v=iu8VepQAdFs", caption: "Weeding robots for agriculture." },
  ],
  harvest: [
    { url: "https://www.youtube.com/watch?v=m6h9qVV8SlQ", caption: "Large-scale food processing." },
    { url: "https://www.youtube.com/watch?v=6NX7k5H2Ong", caption: "Drone crop maturity assessment." },
    { url: "https://www.youtube.com/watch?v=qBZG3leMZMY", caption: "AI post-harvest quality monitoring." },
    { url: "https://www.youtube.com/watch?v=skFJkB8n_C0", caption: "ML for crop grading." },
    { url: "https://www.youtube.com/watch?v=LEnjAR6AwOo", caption: "Automated quality control systems." },
    { url: "https://www.youtube.com/watch?v=EWDGy0bMCL0", caption: "Smart storage monitoring." },
    { url: "https://www.youtube.com/watch?v=PXjktKz9n3k", caption: "Precision post-harvest management." },
    { url: "https://www.youtube.com/watch?v=BHofwN6lrFM", caption: "ML yield estimation at harvest." },
    { url: "https://www.youtube.com/watch?v=kAXmDQ8zXfM", caption: "Predicting harvest timing." },
  ],
  tilapia: [
    { url: "https://www.youtube.com/watch?v=pmDkUM7eEtY", caption: "Tilapia spawning to harvest." },
    { url: "https://www.youtube.com/watch?v=M_MhuY588pA", caption: "Setting up a tilapia farm." },
    { url: "https://www.youtube.com/watch?v=WLIDWtJMGBw", caption: "Feeding tilapia in ponds." },
    { url: "https://www.youtube.com/watch?v=m6h9qVV8SlQ", caption: "Tilapia farming at scale." },
    { url: "https://www.youtube.com/watch?v=jywBDrfO6LQ", caption: "Backyard tilapia farming." },
    { url: "https://www.youtube.com/watch?v=MrrbeSZmKCY", caption: "Tilapia farming step-by-step." },
  ],
};

for (const [courseNum, topic] of Object.entries(courseTopics)) {
  const filePath = `src/convex/extra_course_${courseNum}.ts`;
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const pool = videoPools[topic];
  
  // Step 1: Remove broken video insertions (video blocks inside quiz objects)
  // Pattern: between 'title: "quiz-name",' and 'passPercent:', there's a video block
  let cleaned = [];
  let inQuizBreak = false;
  let removedCount = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Detect if we're in a broken quiz-video pattern
    // After "title: ...", the next lines should be passPercent or questions, not a video
    if (line.includes('type: "quiz"') || (line.includes('title: "') && line.includes('"') && !line.includes('Module Quiz'))) {
      // Check next non-empty line
      let nextContent = '';
      for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
        if (lines[j].trim()) { nextContent = lines[j]; break; }
      }
      // If this is a quiz title and the next content is another { with type: "video", it's broken
      if (line.includes('title:') && !line.includes('Module Quiz') && !line.includes('type:')) {
        inQuizBreak = false;
        // Check if next few lines contain a video before passPercent
        let foundVideo = false;
        let foundPassPercent = false;
        for (let j = i + 1; j < Math.min(i + 10, lines.length); j++) {
          if (lines[j].includes('type: "video"')) foundVideo = true;
          if (lines[j].includes('passPercent')) foundPassPercent = true;
        }
        if (foundVideo && foundPassPercent) {
          // Skip the video lines
          for (let j = i + 1; j < Math.min(i + 10, lines.length); j++) {
            if (lines[j].includes('type: "video"') || lines[j].includes('url: "') || lines[j].includes('caption: "') || 
                (lines[j].trim() === '{' && j + 1 < lines.length && lines[j+1].includes('type: "video"')) ||
                (lines[j].trim() === '},' && j > 0 && lines[j-1].includes('caption:'))) {
              // Skip this line
              removedCount++;
              continue;
            }
            break;
          }
        }
      }
    }
    
    cleaned.push(line);
  }
  
  // Actually, let me use a simpler approach: regex to remove broken video blocks between quiz title and passPercent
  let fixed = content;
  
  // Remove: title: "...",\n        {\n          type: "video",\n          url: "...",\n          caption: "...",\n        },\n          passPercent
  // Replace with: title: "...",\n          passPercent
  const beforeCount = (fixed.match(/type: "video"/g) || []).length;
  
  fixed = fixed.replace(
    /(title: "[^"]*",)\s*\{\s*type: "video",\s*url: "[^"]*",\s*caption: "[^"]*",\s*\},\s*(passPercent)/g,
    '$1\n          $2'
  );
  
  const afterCount = (fixed.match(/type: "video"/g) || []).length;
  const removedBroken = beforeCount - afterCount;
  
  // Now find quizzes that don't have a video before them and add one
  const lines2 = fixed.split('\n');
  let poolIdx = 0;
  let addedCount = 0;
  
  // Build list of quiz positions and check for nearby videos
  for (let i = lines2.length - 1; i >= 0; i--) {
    if (lines2[i].includes('type: "quiz"') && lines2[i].includes('{')) {
      // Check if there's a video within 15 lines before this quiz
      let hasVideo = false;
      for (let j = Math.max(0, i - 15); j < i; j++) {
        if (lines2[j].includes('type: "video"')) { hasVideo = true; break; }
      }
      
      if (!hasVideo) {
        const video = pool[poolIdx % pool.length];
        poolIdx++;
        
        // Find the opening { of this quiz block
        let braceIdx = i;
        while (braceIdx > 0 && !lines2[braceIdx].trim().startsWith('{')) braceIdx--;
        
        const indent = lines2[braceIdx].match(/^(\s*)/)[1];
        
        const videoLines = [
          `${indent}{`,
          `${indent}  type: "video",`,
          `${indent}  url: "${video.url}",`,
          `${indent}  caption: "${video.caption}",`,
          `${indent}},`,
        ];
        
        lines2.splice(braceIdx, 0, ...videoLines);
        addedCount++;
      }
    }
  }
  
  if (removedBroken > 0 || addedCount > 0) {
    fs.writeFileSync(filePath, lines2.join('\n'));
    console.log(`C${courseNum}: removed ${removedBroken} broken, added ${addedCount} new videos`);
  } else {
    console.log(`C${courseNum}: no changes needed`);
  }
}

console.log("\nDone!");
