# Parneet Kaur — Developer Portfolio | Assignment 14

RRC Polytech — Full Stack Web Development

A responsive Create React App portfolio that builds on the Assignment 12 UI Garden component library. The site includes basic information, six course projects, skills, learning resources and developer setup. It reuses the original Button, Card, Dropdown, Img, Label and Text components; all 13 original components, their Storybook stories and their tests are retained in `src/components`.

## Run the production site (required)

Prerequisites: Docker Desktop (running), Git, and internet access to download Docker images and npm packages. Extract or clone the project and open a terminal in `Kaur_Parneet_final_site` (the folder containing `Dockerfile` and `package.json`).

```sh
docker compose up --build -d
```

Open **http://localhost:5575** or **http://127.0.0.1:5575** in your browser.

Alternatively, use Docker directly (do not run both methods at the same time):

```sh
docker build -t kaur-parneet-assignment14 .
docker run -d --name Kaur_Parneet_coding_assignment14 -p 127.0.0.1:5575:5575 kaur-parneet-assignment14
```

- Container name: `Kaur_Parneet_coding_assignment14`
- Container working directory and production files: `/Kaur_Parneet_final_site`
- Host and container ports: `5575`
- The Node stage installs dependencies and runs the CRA production build. The Nginx stage serves only its optimized output. Docker Compose (or `docker run --name`) assigns the container name; Dockerfile itself cannot assign a running container name.

### Verify

```sh
docker ps --filter name=Kaur_Parneet_coding_assignment14
docker exec Kaur_Parneet_coding_assignment14 pwd
docker exec Kaur_Parneet_coding_assignment14 ls
```

Expected: running container, host port 5575, `/Kaur_Parneet_final_site`, and `index.html`, `static` and `projects` in the working directory. In PowerShell:

```powershell
(Invoke-WebRequest http://127.0.0.1:5575).StatusCode
Start-Process 'http://localhost:5575'
```

Expected status 200. Verify browser navigation, project filter and reset, all project images, links and mobile layout. To stop: `docker compose down`. If using the direct Docker method instead: `docker rm -f Kaur_Parneet_coding_assignment14`. If the name or port is already in use, stop the old container first.

## Development and testing

Use Node.js 22 LTS and npm. In the project folder:

```sh
npm ci
npm run test:ci
npm run build
npm start
```

`npm start` runs the development server on port 3000 by default; it is not the required Docker production deployment. `npm run build` produces optimized files in `build/`. The original library tests and new portfolio tests are discovered by the `*.tests.tsx` Jest configuration.

Optional: `npm run storybook` opens Storybook on port 6006, where the original components can be inspected separately. `npm run build-storybook` creates its static documentation.

## CI/CD

The workflow `.github/workflows/ci.yml` runs on pushes and pull requests. It checks out source, installs locked dependencies, runs the tests, creates a production build, builds and starts the Docker container, checks the working directory and verifies the HTTP response and a local image. It stops the container and uploads the production build as a workflow artifact on success. This automates continuous integration and prepares a deliverable artifact; actual deployment is local via Docker. No production hosting or automatic public release is configured.

## Content and component reuse

| Requirement | Implementation |
| --- | --- |
| Basic information | Name, program, introduction, city, graduation, GitHub and LinkedIn |
| Work | Six projects with titles, descriptions, local SVG illustrations, links and technology lists |
| Skills | Descriptions, languages/frameworks and tools |
| Resources | Six resources with title, icon, summary and documentation link |
| Developer setup | VS Code, terminal, recommended Consolas font and supporting links |
| Component library | Original Assignment 12 components used directly in the portfolio |
| Docker | Multi-stage CRA build, Nginx and exact name, directory and port |
| CI/CD | GitHub Actions workflow, automated tests and build/deployment checks |

The SVG images are original conceptual illustrations rather than screenshots. Two project links point to known repository paths; four others open individual local project notes because direct repository URLs have not been confirmed. Replace them with verified direct links and actual screenshots if available. The VS Code settings, terminal and font are suggested defaults; personalize them to match your actual preferences.

## GitHub submission

Create a new empty GitHub repository named `Kaur_Parneet_coding_assignment14` (do not initialize with a README). Run from the project folder:

```sh
git init
git add .
git commit -m "Build Assignment 14 developer portfolio"
git branch -M main
git remote add origin https://github.com/Pkaur789/Kaur_Parneet_coding_assignment14.git
git push -u origin main
```

Confirm the URL and Actions workflow results in GitHub. Submit the **Dockerfile**, **README.md**, and the actual GitHub repository URL in the LEARN Dropbox. The ZIP contains the complete source and may also be submitted if the instructor requests it. Do not submit `node_modules`.

## Verification status

The Assignment 14 source was prepared using the original Assignment 12 archive. The current creation environment cannot resolve npm's registry and has no Docker executable, so the new test suite, CRA build and running Docker container could not be verified here. Run the checks above before submitting. No test or build success is claimed for Assignment 14 until it is actually run.
