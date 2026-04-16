### Step 1 - Created the project folder
cd kohli_angel_coding_assignment14

### Step 2 - Created React app with TypeScript template
npx create-react-app kohli_angel_final_site --template typescript
cd kohli_angel_final_site

### Step 3 - Installed styled-components
npm install styled-components
npm install --save-dev @types/styled-components

### Step 4 - Copied component library from Assignment 12

### Step 5 - Installed Prettier
npm install --save-dev prettier

### Step 6 - Configured ESLint
ESLint comes pre-installed with Create React App.

### Step 7 - Installed and configured Husky
npm install --save-dev husky
npx husky init

### Step 8 - Configured GitHub Actions
Created .github/workflows/ci.yml

### Step 9 - Installed Storybook
npx storybook@latest init

### Step 10 - Ran Storybook to verify components
npm run storybook
Opens at http://localhost:6006


### Step 11 - Built portfolio using component library

### Step 12 - Created nginx.conf

### Step 14 - Created Dockerfile

### Step 15 - Pushed to GitHub
git init
git add .
git commit -m "Assignment 14 - Portfolio Website"
git remote add origin https://github.com/Angelkohli/kohli_angel_coding_assignment14.git
git push -u origin main


### Step 16 - Clone the repository
git clone https://github.com/Angelkohli/kohli_angel_coding_assignment14.git
cd kohli_angel_coding_assignment14

### Step 17 - Build the Docker image
docker build -t kohli_angel_coding_assignment14 .

### Step 18 - Run the container
docker run --name kohli_angel_coding_assignment14 -p 5575:5575 kohli_angel_coding_assignment14
