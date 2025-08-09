# How to Get Your Project Locally Using Git

Since there is no direct download option, this guide will walk you through the standard developer process for transferring your project to your local computer using Git and GitHub.

This process has two main stages:
1.  **From this editor:** You will push your project code to a new repository on GitHub.
2.  **On your local computer:** You will "clone" (download) the project from that GitHub repository.

---

### Stage 1: Push Your Code to GitHub (From this Editor)

First, you need a place to store your code online. GitHub is a popular, free service for this.

**1. Create a New, Empty Repository on GitHub:**
   - Go to [GitHub.com](https://github.com) and log in or sign up.
   - Click the `+` icon in the top-right corner and select **"New repository"**.
   - Give your repository a name (e.g., `piecety-app`).
   - Make sure it's set to **Public** or **Private**.
   - **Important:** Do NOT initialize it with a `README`, `.gitignore`, or `license` file. You want an empty repository.
   - Click **"Create repository"**.

**2. Get your Repository URL:**
   - On the next page, GitHub will show you a URL. Copy the HTTPS version. It will look like this:
     ```
     https://github.com/your-username/your-repository-name.git
     ```

**3. Run These Commands in the Terminal (Here in the Editor):**
   - Open the terminal in this development environment.
   - Run the following commands one by one.

   ```bash
   # Step 1: Initialize a new Git repository in your project folder
   git init -b main

   # Step 2: Add all the project files to be tracked by Git
   git add .

   # Step 3: Save a snapshot of your files (this is called a "commit")
   git commit -m "Initial commit of Piecety project"

   # Step 4: Link your project to the empty GitHub repository you created.
   # PASTE THE URL YOU COPIED FROM GITHUB HERE.
   git remote add origin https://github.com/your-username/your-repository-name.git

   # Step 5: Push (upload) your code to GitHub
   git push -u origin main
   ```

---

### Stage 2: Download the Project to Your Local Computer

Now that your code is on GitHub, you can download it to your own machine.

**1. Open a Terminal on Your Local Computer:**
   - Make sure you have [Git installed](https://git-scm.com/downloads) on your computer.
   - Open your command prompt, terminal, or Git Bash.

**2. Navigate to Where You Want to Save the Project:**
   - Use the `cd` (change directory) command to go to your development folder.
     ```bash
     # Example: navigating to your Desktop
     cd ~/Desktop
     ```

**3. Clone (Download) the Project:**
   - Use the `git clone` command followed by your repository URL.

   ```bash
   # PASTE THE SAME GITHUB URL HERE
   git clone https://github.com/your-username/your-repository-name.git
   ```

**4. All Done!**
   - A new folder with your project's name will be created in that location. You can now open it in your favorite code editor (like VS Code), run `npm install`, and then `npm run dev` to start the development server.
   ```bash
   # Navigate into your new project directory
   cd your-repository-name

   # Install all the dependencies
   npm install

   # Start the local development server
   npm run dev
   ```
