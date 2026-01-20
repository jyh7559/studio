# Supabase Migration Setup Guide  
  
This guide explains how to set up and run Supabase migrations for the project.  
 
## Prerequisites  
  
Before running migrations, you need to install the Supabase CLI. Due to potential npm registry issues, here are multiple ways to install it:  
 
### Option 1: Install via npm  
\`\`\`bash  
npm install -g @supabase/cli  
\`\`\`  
 
### Option 2: Install via package manager (recommended)  
On Windows:  
\`\`\`bash  
# Using Chocolatey  
choco install supabase 
  
# Using Scoop  
scoop install supabase  
\`\`\`  
 
### Option 3: Download binary directly  
Visit https://github.com/supabase/cli/releases and download the appropriate binary for your system.  
  
## Project Setup 
  
1. Initialize the Supabase project (if not already done):  
\`\`\`bash  
supabase init  
\`\`\` 
