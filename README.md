<h1 align="center">
  <a href="https://safdarjamal.github.io/quiz-app/">
    QuizApp
  </a>
</h1>

<p align="center">
  <a href="https://github.com/SafdarJamal/quiz-app/actions?query=workflow%3A%22Node.js+CI%22">
    <img src="https://github.com/SafdarJamal/quiz-app/workflows/Node.js%20CI/badge.svg" alt="Node.js CI" />
  </a>
  <a href="https://github.com/SafdarJamal/quiz-app/releases">
    <img src="https://img.shields.io/github/v/release/SafdarJamal/quiz-app" alt="GitHub Release (latest by date)" />
  </a>
  <a href="https://github.com/SafdarJamal/quiz-app/blob/master/LICENSE">
    <img src="https://img.shields.io/github/license/SafdarJamal/quiz-app" alt="License" />
  </a>
</p>

<p align="center">
  QuizApp is a free and open-source quiz application that lets you play fully customized quizzes right in the browser.
</p>

![QuizApp](https://github.com/SafdarJamal/quiz-app/assets/48409548/22e9696d-bab4-4aa5-a028-4a4f9ce71777)

## Built with

- [React](http://react.dev)
- [Semantic UI](https://semantic-ui.com)
- [Open Trivia Database API](https://opentdb.com/api_config.php)

## Development

To get a local copy of the code, clone it using git:

```
git clone https://github.com/SafdarJamal/quiz-app.git
cd quiz-app
```

Install dependencies:

```
npm install
```

Now, you can start a local web server by running:

```
npm start
```

And then open http://localhost:3000 to view it in the browser.

#### One-click install & launch (Windows)

- **Install QuizApp.exe** – checks for Node.js (offers to install the LTS via `winget` if missing), installs dependencies, and can create a desktop shortcut.
- **Launch QuizApp.exe** – starts the app and opens it in your browser (runs setup first if needed; if the app is already running it just opens the browser). Close the window to stop it.
- **Uninstall QuizApp.exe** – removes the desktop shortcut, `node_modules` and the `build` folder. Your project files and quizzes are kept, and Node.js stays installed. Stop the app first.

The exes are thin wrappers around `scripts/install.ps1`, `scripts/uninstall.ps1` and `scripts/launch.ps1`, and must stay in the project folder. To rebuild them after editing `scripts/exe/Wrapper.cs`, run:

```
powershell -ExecutionPolicy Bypass -File scripts\build-exe.ps1
```

#### Available Scripts

In this project, you can run the following scripts:

| Script        | Description                                                             |
| ------------- | ----------------------------------------------------------------------- |
| npm start     | Runs the app in the development mode.                                   |
| npm test      | Launches the test runner in the interactive watch mode.                 |
| npm run build | Builds the app for production to the `build` folder.                    |
| npm run eject | This command will remove the single build dependency from your project. |

## Credits

QuizApp is built and maintained by [Safdar Jamal](https://safdarjamal.github.io).

## License

Code released under the [MIT license](https://github.com/SafdarJamal/quiz-app/blob/master/LICENSE).
