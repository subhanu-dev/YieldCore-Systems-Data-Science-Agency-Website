# Check if we have commits in the repository
$hasCommits = git rev-parse --verify HEAD 2>$null

if (-not $hasCommits) {
    Write-Host "No commits found. Creating initial commit..." -ForegroundColor Yellow
    
    # Make sure we have a .gitignore file to exclude node_modules
    if (-not (Test-Path .gitignore)) {
        @"
# Dependencies
/node_modules
/.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist

# Misc
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
"@ | Out-File -FilePath ".gitignore" -Encoding utf8
    }
    
    # Stage all files (except those in .gitignore)
    git add .
    
    # Create initial commit
    git commit -m "Initial commit"
}

# Check current branch name
$currentBranch = git branch --show-current

# If we're not on 'main' branch, rename current branch or create 'main'
if ($currentBranch -ne "main") {
    Write-Host "Current branch is '$currentBranch'. Creating/switching to 'main' branch..." -ForegroundColor Yellow
    
    # If we're on 'master' branch (common default)
    if ($currentBranch -eq "master") {
        # Rename master to main
        git branch -M main
    } else {
        # Create and switch to main branch
        git checkout -b main
    }
}

# Verify we're on main branch
$branch = git branch --show-current
Write-Host "Current branch: $branch" -ForegroundColor Green

# Ensure remote is set correctly
git remote set-url origin https://github.com/SakithLiyanage/DS-Agency-React.git

# Push to GitHub
Write-Host "Pushing to GitHub repository..." -ForegroundColor Cyan
git push -u origin main

Write-Host "Done!" -ForegroundColor Green
