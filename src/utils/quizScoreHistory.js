const QUIZ_SCORE_HISTORY_STORAGE_KEY = 'quizAppScoreHistory';

export const getQuizScoreHistory = () => {
  try {
    return JSON.parse(
      localStorage.getItem(QUIZ_SCORE_HISTORY_STORAGE_KEY)
    ) || {};
  } catch (error) {
    return {};
  }
};

const saveQuizScoreHistory = history => {
  try {
    localStorage.setItem(
      QUIZ_SCORE_HISTORY_STORAGE_KEY,
      JSON.stringify(history)
    );
  } catch (error) {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
};

const getScoreHistoryKey = ({
  shuffleQuestions = true,
  shuffleOptions = true,
} = {}) =>
  `questions-${shuffleQuestions ? 'on' : 'off'}__choices-${
    shuffleOptions ? 'on' : 'off'
  }`;

const getScoresForSettings = (categoryHistory, orderSettings) => {
  if (!categoryHistory) return [];

  if (Array.isArray(categoryHistory)) {
    return getScoreHistoryKey(orderSettings) === getScoreHistoryKey()
      ? categoryHistory
      : [];
  }

  return categoryHistory[getScoreHistoryKey(orderSettings)] || [];
};

export const recordQuizScoreHistory = (
  questionsAndAnswers,
  orderSettings
) => {
  const categoryScores = questionsAndAnswers.reduce((scores, answer) => {
    if (!answer.customCategory) return scores;

    const currentScore = scores[answer.customCategory] || {
      correctAnswers: 0,
      totalQuestions: 0,
    };

    return {
      ...scores,
      [answer.customCategory]: {
        correctAnswers: currentScore.correctAnswers + answer.point,
        totalQuestions: currentScore.totalQuestions + 1,
      },
    };
  }, {});

  const history = getQuizScoreHistory();
  const nextHistory = Object.entries(categoryScores).reduce(
    (updatedHistory, [category, score]) => {
      if (!score.totalQuestions) return updatedHistory;

      const scorePercentage = Math.round(
        (score.correctAnswers / score.totalQuestions) * 100
      );

      return {
        ...updatedHistory,
        [category]: {
          ...(Array.isArray(updatedHistory[category])
            ? { [getScoreHistoryKey()]: updatedHistory[category] }
            : updatedHistory[category] || {}),
          [getScoreHistoryKey(orderSettings)]: [
            ...getScoresForSettings(updatedHistory[category], orderSettings),
            {
              score: scorePercentage,
              completedAt: Date.now(),
            },
          ],
        },
      };
    },
    history
  );

  saveQuizScoreHistory(nextHistory);
};

export const getQuizScoreSummary = (category, orderSettings) => {
  const scores = getScoresForSettings(
    getQuizScoreHistory()[category],
    orderSettings
  );

  if (!scores.length) {
    return null;
  }

  const scoreValues = scores.map(score => score.score);

  return {
    latest: scoreValues[scoreValues.length - 1],
    average: Math.round(
      scoreValues.reduce((total, score) => total + score, 0) /
        scoreValues.length
    ),
    best: Math.max(...scoreValues),
  };
};

export const resetQuizScoreHistory = orderSettings => {
  const scoreHistoryKey = getScoreHistoryKey(orderSettings);
  const history = getQuizScoreHistory();
  const nextHistory = Object.entries(history).reduce(
    (updatedHistory, [category, categoryHistory]) => {
      if (Array.isArray(categoryHistory)) {
        return scoreHistoryKey === getScoreHistoryKey()
          ? updatedHistory
          : {
              ...updatedHistory,
              [category]: categoryHistory,
            };
      }

      const nextCategoryHistory = { ...categoryHistory };
      delete nextCategoryHistory[scoreHistoryKey];

      if (!Object.keys(nextCategoryHistory).length) {
        return updatedHistory;
      }

      return {
        ...updatedHistory,
        [category]: nextCategoryHistory,
      };
    },
    {}
  );

  saveQuizScoreHistory(nextHistory);
};
