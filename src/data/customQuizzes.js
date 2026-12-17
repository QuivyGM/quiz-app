const quizContext = require.context(
  './',
  true,
  /^\.\/(?!customQuizzes\.js$)(?!.*\.test\.js$).+\.js$/
);

const getQuizKey = path =>
  path
    .replace(/^\.\//, '')
    .replace(/\.js$/, '')
    .split('/')
    .map(part => part.replace(/^\d+/, ''))
    .join('-')
    .replace(/^[A-Z]/, firstLetter => firstLetter.toLowerCase());

const CUSTOM_QUIZZES = quizContext
  .keys()
  .sort()
  .reduce((quizzes, path) => {
    const quiz = quizContext(path).default;

    if (quiz?.title && Array.isArray(quiz.questions)) {
      quizzes[getQuizKey(path)] = quiz;
    }

    return quizzes;
  }, {});

export default CUSTOM_QUIZZES;
