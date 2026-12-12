![alt text](image.png)

![alt text](image-1.png)

The engineering mindset to develop: Don't ask only, "Does this feature work?" Ask, "What happens when the network fails, the user disconnects, the server restarts, or the same event is received twice?" That's the difference between implementing a feature and engineering a reliable system.

### mind mapping for socket

https://www.mindmeister.com/app/board/af100ad6-db95-44b4-bc49-e059c220d830

### Prod learnings

The quickest fix for your existing project is to use --legacy-peer-deps during Vercel's installation, just as you previously needed locally. We should not use --force or downgrade React as a first step.

# Git, Build Artifacts & Vercel Deployment — Revision Notes

## 1. Mental Model

| Component           | Responsibility                                     |
| ------------------- | -------------------------------------------------- |
| Git                 | Tracks source-code changes                         |
| GitHub              | Hosts the remote Git repository                    |
| `.gitignore`        | Tells Git which files/directories to ignore        |
| `.npmrc`            | Configures npm behavior                            |
| `package.json`      | Defines dependencies and scripts                   |
| `package-lock.json` | Locks dependency versions                          |
| `npm install`       | Installs project dependencies                      |
| `npm run build`     | Compiles the frontend into deployable static files |
| Vercel              | Builds and hosts the frontend                      |

## 2. Important Files

| File / Directory    | What                      | Why / When Used                                          | How It Works                                          | Where                   |
| ------------------- | ------------------------- | -------------------------------------------------------- | ----------------------------------------------------- | ----------------------- |
| `.gitignore`        | Git exclusion rules       | Prevent generated files and secrets from being committed | Git skips matching untracked files                    | Project root            |
| `.npmrc`            | npm configuration         | Configure dependency installation behavior               | npm reads settings during installation                | `frontend/.npmrc`       |
| `package.json`      | Project manifest          | Define dependencies and scripts                          | npm reads dependencies and executes scripts           | `frontend/`             |
| `package-lock.json` | Dependency lockfile       | Reproducible dependency installation                     | Records exact resolved dependency versions            | `frontend/`             |
| `.env`              | Environment configuration | Store local URLs and configuration                       | Application reads environment variables               | `frontend/`, `backend/` |
| `build/`            | Compiled frontend output  | Deploy the React application                             | React build process generates optimized static assets | `frontend/build/`       |

## 3. Why We Added `.npmrc`

**Problem:**

- React version: `18.2.0`
- Material-UI v4: `4.12.4`
- Material-UI v4 declares peer compatibility with React 16/17.
- npm encountered a peer dependency conflict.

**Solution:**

File: `frontend/.npmrc`

```ini
legacy-peer-deps=true
```

| Question | Explanation                                                              |
| -------- | ------------------------------------------------------------------------ |
| What?    | npm configuration setting                                                |
| Why?     | Resolve the existing peer dependency conflict during installation        |
| When?    | When installing dependencies locally or on Vercel                        |
| How?     | npm ignores peer dependency conflicts when resolving the dependency tree |
| Where?   | `frontend/.npmrc`                                                        |

**Engineering note:** This bypasses peer dependency enforcement; it does not guarantee runtime compatibility. Test the application thoroughly. Avoid using `--force` as a shortcut.

## 4. What Is a Peer Dependency?

| Dependency type    | Meaning                                                   |
| ------------------ | --------------------------------------------------------- |
| `dependencies`     | Packages required by the application                      |
| `devDependencies`  | Packages needed during development/build                  |
| `peerDependencies` | Packages expected to be provided by the consuming project |

Example:

```json
{
  "peerDependencies": {
    "react": "^16.8.0 || ^17.0.0"
  }
}
```

Material-UI v4 expects a compatible React version, which explains the npm conflict with React 18.

## 5. Git Workflow: Untracked vs Staged vs Committed

| Git state | Meaning                               | Command      |
| --------- | ------------------------------------- | ------------ |
| Untracked | New file not tracked by Git           | `git status` |
| Modified  | Existing tracked file changed         | `git status` |
| Staged    | Changes selected for next commit      | `git add`    |
| Committed | Changes saved in local Git history    | `git commit` |
| Pushed    | Commits uploaded to remote repository | `git push`   |

### Our actual case

Git reported:

```text
Untracked files:
    frontend/.npmrc
    frontend/build/
```

Decision:

| File              | Action | Reason                                      |
| ----------------- | ------ | ------------------------------------------- |
| `frontend/.npmrc` | Commit | Required npm configuration                  |
| `frontend/build/` | Ignore | Generated build output; Vercel generates it |

### Correct commands

Add to root `.gitignore`:

```gitignore
frontend/build/
```

Stage only required files:

```bash
git add frontend/.npmrc .gitignore
```

Verify:

```bash
git status
```

Commit:

```bash
git commit -m "Configure frontend dependency installation"
```

Push:

```bash
git push origin main
```

## 6. Why We Don't Commit the React Build Folder

| Question          | Explanation                                                                   |
| ----------------- | ----------------------------------------------------------------------------- |
| What?             | `build/` contains compiled HTML, CSS and JavaScript                           |
| Why ignore it?    | It is generated from source code and dependencies                             |
| When generated?   | During `npm run build`                                                        |
| How deployed?     | Vercel installs dependencies, runs the build command and publishes the output |
| Where configured? | Vercel Output Directory = `build`                                             |

Mental model:

```text
Source Code
    |
    v
npm install
    |
    v
Dependencies
    |
    v
npm run build
    |
    v
build/
    |
    v
Vercel Hosting
```

## 7. Vercel Deployment Workflow

| Step | What happens                        | Why                                |
| ---- | ----------------------------------- | ---------------------------------- |
| 1    | Connect GitHub repository           | Vercel gets source code            |
| 2    | Select `frontend` as Root Directory | Deploy only React frontend         |
| 3    | Run `npm install`                   | Install dependencies               |
| 4    | Run `npm run build`                 | Compile React application          |
| 5    | Publish `build/`                    | Serve static frontend              |
| 6    | Assign deployment URL               | Make application accessible online |

### Our Vercel configuration

| Setting          | Value            |
| ---------------- | ---------------- |
| Root Directory   | `frontend`       |
| Framework        | Create React App |
| Build Command    | `npm run build`  |
| Output Directory | `build`          |
| Install Command  | `npm install`    |

## 8. Environment Variables: Local vs Production

| Environment | API URL                        | Socket URL              |
| ----------- | ------------------------------ | ----------------------- |
| Local       | `http://localhost:8000/api/v2` | `http://localhost:4000` |
| Production  | Render backend URL             | Render socket URL       |

Frontend environment variables:

```env
REACT_APP_SERVER=https://YOUR-BACKEND.onrender.com/api/v2
REACT_APP_SOCKET_SERVER=https://YOUR-SOCKET.onrender.com
```

Usage:

```js
export const server = process.env.REACT_APP_SERVER;
```

```js
const ENDPOINT = process.env.REACT_APP_SOCKET_SERVER;
```

**Important:** Create React App embeds `REACT_APP_` variables into the frontend build. Never put database passwords, JWT secrets or private API keys in frontend environment variables.

## 9. What a 2-Year-Experience Software Engineer Should Know

| Topic                 | Expected understanding                                       |
| --------------------- | ------------------------------------------------------------ |
| Git                   | Branching, staging, committing, pushing, resolving conflicts |
| `.gitignore`          | Exclude secrets, build output and generated files            |
| npm                   | Dependencies, peer dependencies, lockfiles and installation  |
| Build process         | Difference between source code and compiled output           |
| Environment variables | Separate local, staging and production configuration         |
| CI/CD                 | Git push can trigger automated builds and deployments        |
| Deployment logs       | Identify dependency, build and runtime errors                |
| Monorepo deployment   | Deploy separate applications from separate root directories  |
| Security              | Never commit secrets or expose private keys in frontend code |
| Production debugging  | Check build logs, runtime logs, network requests and CORS    |

## 10. Commands to Remember

```bash
# Check changes
git status

# Stage selected files
git add frontend/.npmrc .gitignore

# Commit
git commit -m "Configure frontend dependencies"

# Push
git push origin main

# Install dependencies
npm install

# Build frontend
npm run build

# Run frontend locally
npm start
```

## Final Mental Model

```text
Developer changes code
        |
        v
Git tracks source files
        |
        v
.gitignore excludes generated files/secrets
        |
        v
git add -> git commit -> git push
        |
        v
GitHub repository
        |
        v
Vercel detects new commit
        |
        v
npm install (.npmrc config applies)
        |
        v
npm run build
        |
        v
React build output
        |
        v
Vercel publishes frontend
        |
        v
Live application
```

**Key engineering principle:** Commit source code and configuration, not generated build artifacts or secrets. Let the deployment platform reproduce the build from your repository.

### Port in Depolyments

we never write ports in deployment of be or socket
