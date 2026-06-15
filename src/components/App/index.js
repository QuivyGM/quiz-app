import React, { useState } from 'react';

import Layout from '../Layout';
import Loader from '../Loader';
import Main from '../Main';
import Quiz from '../Quiz';
import Result from '../Result';

import { recordQuizScoreHistory, shuffle } from '../../utils';

const DEFAULT_QUIZ_ORDER_SETTINGS = {
  shuffleQuestions: true,
  shuffleOptions: true,
};

const applyQuizOrderSettings = (data, orderSettings) => {
  const orderedData = orderSettings.shuffleQuestions ? shuffle(data) : data;

  return orderedData.map(element => ({
    ...element,
    options: orderSettings.shuffleOptions
      ? shuffle(element.options)
      : element.options,
  }));
};

const App = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(null);
  const [data, setData] = useState(null);
  const [originalData, setOriginalData] = useState(null);
  const [countdownTime, setCountdownTime] = useState(null);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [quizOrderSettings, setQuizOrderSettings] = useState(
    DEFAULT_QUIZ_ORDER_SETTINGS
  );

  const startQuiz = (data, countdownTime, orderSettings) => {
    setLoading(true);
    setLoadingMessage({
      title: 'Loading your quiz...',
      message: "It won't be long!",
    });
    const nextOrderSettings = orderSettings || DEFAULT_QUIZ_ORDER_SETTINGS;

    setCountdownTime(countdownTime);
    setOriginalData(data);
    setQuizOrderSettings(nextOrderSettings);

    setTimeout(() => {
      setData(data);
      setIsQuizStarted(true);
      setLoading(false);
    }, 1000);
  };

  const endQuiz = resultData => {
    setLoading(true);
    setLoadingMessage({
      title: 'Fetching your results...',
      message: 'Just a moment!',
    });
    recordQuizScoreHistory(resultData.questionsAndAnswers, quizOrderSettings);

    setTimeout(() => {
      setIsQuizStarted(false);
      setIsQuizCompleted(true);
      setResultData(resultData);
      setLoading(false);
    }, 2000);
  };

  const replayWrongQuiz = () => {
    const wrongQuestions = (resultData?.questionsAndAnswers ?? [])
      .filter(q => q.point !== 1)
      .map(q => ({
        question: q.question,
        correct_answer: q.correct_answer,
        options: q.options,
        customCategory: q.customCategory,
        promptTable: q.promptTable,
      }));

    setLoading(true);
    setLoadingMessage({
      title: 'Loading your wrong answers...',
      message: "Let's get them right this time!",
    });

    const replayData = applyQuizOrderSettings(wrongQuestions, quizOrderSettings);
    setData(replayData);

    setTimeout(() => {
      setIsQuizStarted(true);
      setIsQuizCompleted(false);
      setResultData(null);
      setLoading(false);
    }, 1000);
  };

  const replayQuiz = () => {
    setLoading(true);
    setLoadingMessage({
      title: 'Getting ready for round two.',
      message: "It won't take long!",
    });

    const replayData = applyQuizOrderSettings(
      originalData || data,
      quizOrderSettings
    );

    setData(replayData);

    setTimeout(() => {
      setIsQuizStarted(true);
      setIsQuizCompleted(false);
      setResultData(null);
      setLoading(false);
    }, 1000);
  };

  const resetQuiz = () => {
    setLoading(true);
    setLoadingMessage({
      title: 'Loading the home screen.',
      message: 'Thank you for playing!',
    });

    setTimeout(() => {
      setData(null);
      setOriginalData(null);
      setCountdownTime(null);
      setIsQuizStarted(false);
      setIsQuizCompleted(false);
      setResultData(null);
      setLoading(false);
    }, 1000);
  };

  const goHome = () => {
    if (!isQuizStarted && !isQuizCompleted) return;

    resetQuiz();
  };

  const getActiveView = () => {
    if (loading) return 'loading';
    if (isQuizStarted) return 'quiz';
    if (isQuizCompleted) return 'result';

    return 'home';
  };

  return (
    <Layout goHome={goHome}>
      <div key={getActiveView()} className="app-screen-dropdown">
        {loading && <Loader {...loadingMessage} />}
        {!loading && !isQuizStarted && !isQuizCompleted && (
          <Main startQuiz={startQuiz} />
        )}
        {!loading && isQuizStarted && (
          <Quiz data={data} countdownTime={countdownTime} endQuiz={endQuiz} />
        )}
        {!loading && isQuizCompleted && (
          <Result
            {...resultData}
            replayQuiz={replayQuiz}
            replayWrongQuiz={replayWrongQuiz}
            resetQuiz={resetQuiz}
          />
        )}
      </div>
    </Layout>
  );
};

export default App;
