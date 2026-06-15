import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
  Container,
  Segment,
  Item,
  Dropdown,
  Divider,
  Button,
  Checkbox,
  Input,
  Message,
} from 'semantic-ui-react';

import mindImg from '../../images/mind.svg';

import {
  CUSTOM_CATEGORIES,
  OPEN_TRIVIA_CATEGORIES,
  NUM_OF_QUESTIONS,
  DIFFICULTY,
  QUESTIONS_TYPE,
} from '../../constants';
import {
  getQuizScoreSummary,
  resetQuizScoreHistory,
  shuffle,
} from '../../utils';
import CUSTOM_QUIZZES from '../../data/customQuizzes';

import Offline from '../Offline';

const QUIZ_SETTINGS_STORAGE_KEY = 'quizAppSettings';

const DEFAULT_COUNTDOWN_TIME = {
  hours: 0,
  minutes: 120,
  seconds: 0,
};

const categoryPromptStyle = {
  paddingTop: 16,
};

const categorySelectionStyle = {
  border: '1px solid rgba(92, 79, 74, 0.24)',
  borderRadius: 4,
  maxHeight: 220,
  overflowY: 'auto',
  padding: 14,
  scrollbarGutter: 'stable',
};

const categoryPanelBaseStyle = {
  overflow: 'hidden',
  transition: 'max-height 260ms ease, opacity 220ms ease, margin-top 260ms ease',
};

const sourcePanelBaseStyle = {
  overflow: 'hidden',
  transition: 'max-height 320ms ease, opacity 240ms ease',
};

const categoryCheckboxStyle = {
  display: 'block',
  marginBottom: 0,
};

const categoryRowStyle = {
  alignItems: 'center',
  display: 'flex',
  gap: 12,
  justifyContent: 'space-between',
  marginBottom: 10,
};

const categoryNameStyle = {
  flex: '1 1 auto',
  minWidth: 0,
};

const categoryScoreHeaderStyle = {
  ...categoryRowStyle,
  color: 'rgba(92, 79, 74, 0.78)',
  fontSize: 12,
  fontWeight: 'bold',
};

const categoryScoreStyle = {
  color: 'rgba(92, 79, 74, 0.78)',
  display: 'grid',
  flexShrink: 0,
  fontSize: 12,
  gap: 8,
  gridTemplateColumns: '36px 36px 36px',
  textAlign: 'right',
};

const categoryScoreHeaderColumnsStyle = {
  ...categoryScoreStyle,
  fontWeight: 'bold',
};

const categoryScoreValueStyle = {
  flexShrink: 0,
  whiteSpace: 'nowrap',
};

const shuffleOptionsStyle = {
  alignItems: 'center',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px 28px',
  justifyContent: 'space-between',
  marginBottom: 14,
  marginTop: 14,
};

const shuffleToggleGroupStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px 28px',
};

const resetScoresButtonStyle = {
  boxShadow: 'none',
  color: 'rgba(92, 79, 74, 0.58)',
  opacity: 0.68,
};

const timerPanelStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  alignItems: 'center',
};

const CUSTOM_CATEGORY_OPTIONS = CUSTOM_CATEGORIES.filter(
  category => category.value !== 'customAny'
);

const getCustomQuestionCount = category => {
  if (category === 'customAny') {
    return Object.values(CUSTOM_QUIZZES).reduce(
      (total, quiz) => total + quiz.questions.length,
      0
    );
  }

  return CUSTOM_QUIZZES[category]?.questions.length || 0;
};

const getCustomQuestionPool = categories =>
  categories.reduce(
    (questions, category) =>
      questions.concat(
        (CUSTOM_QUIZZES[category]?.questions || []).map(question => ({
          ...question,
          customCategory: category,
        }))
      ),
    []
  );

const getAvailableCustomCategoryValues = () =>
  CUSTOM_CATEGORY_OPTIONS.filter(
    category => getCustomQuestionCount(category.value) > 0
  ).map(category => category.value);

const getAverageCustomQuestionCount = () => {
  const categoryQuestionCounts = CUSTOM_CATEGORY_OPTIONS.map(category =>
    getCustomQuestionCount(category.value)
  ).filter(questionCount => questionCount > 0);

  if (!categoryQuestionCounts.length) {
    return 0;
  }

  return Math.round(
    categoryQuestionCounts.reduce(
      (total, questionCount) => total + questionCount,
      0
    ) / categoryQuestionCounts.length
  );
};

const getRandomCategoryQuestionLimit = count => {
  const categoryQuestionCounts = CUSTOM_CATEGORY_OPTIONS.map(category =>
    getCustomQuestionCount(category.value)
  ).sort((a, b) => b - a);

  return categoryQuestionCounts
    .slice(0, count)
    .reduce((total, questionCount) => total + questionCount, 0);
};

const getRandomCustomCategories = (categories, count, minQuestionCount) => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const randomCategories = shuffle(categories).slice(0, count);

    if (getCustomQuestionPool(randomCategories).length >= minQuestionCount) {
      return randomCategories;
    }
  }

  return [...categories]
    .sort(
      (firstCategory, secondCategory) =>
        getCustomQuestionCount(secondCategory) -
        getCustomQuestionCount(firstCategory)
    )
    .slice(0, count);
};

const getCategoryPanelStyle = (isOpen, maxHeight) => ({
  ...categoryPanelBaseStyle,
  marginTop: isOpen ? 14 : 0,
  maxHeight: isOpen ? maxHeight : 0,
  opacity: isOpen ? 1 : 0,
  pointerEvents: isOpen ? 'auto' : 'none',
});

const getSourcePanelStyle = (isOpen, maxHeight) => ({
  ...sourcePanelBaseStyle,
  maxHeight: isOpen ? maxHeight : 0,
  opacity: isOpen ? 1 : 0,
  pointerEvents: isOpen ? 'auto' : 'none',
});

const getSavedQuizSettings = () => {
  try {
    return JSON.parse(localStorage.getItem(QUIZ_SETTINGS_STORAGE_KEY)) || {};
  } catch (error) {
    return {};
  }
};

const getSavedValue = (settings, key, fallback, isValid = Boolean) =>
  isValid(settings[key]) ? settings[key] : fallback;

const getSavedNumber = (settings, key, fallback) => {
  const value = Number(settings[key]);

  return Number.isFinite(value) ? value : fallback;
};

const applyQuizOrderSettings = (
  questions,
  questionCount,
  shuffleQuestions,
  shuffleOptions
) =>
  (shuffleQuestions ? shuffle(questions) : questions)
    .slice(0, questionCount)
    .map(question => ({
      ...question,
      options: shuffleOptions ? shuffle(question.options) : question.options,
    }));

const getScoreSummaryText = (category, orderSettings) => {
  const summary = getQuizScoreSummary(category, orderSettings);

  if (!summary) {
    return {
      latest: '--',
      average: '--',
      best: '--',
    };
  }

  return {
    latest: `${summary.latest}%`,
    average: `${summary.average}%`,
    best: `${summary.best}%`,
  };
};

const Main = ({ startQuiz }) => {
  const [savedQuizSettings] = useState(getSavedQuizSettings);
  const [quizSource, setQuizSource] = useState(
    getSavedValue(savedQuizSettings, 'quizSource', 'custom', value =>
      ['custom', 'public'].includes(value)
    )
  );
  const [customCategoryMode, setCustomCategoryMode] = useState(
    getSavedValue(savedQuizSettings, 'customCategoryMode', 'all', value =>
      ['all', 'random', 'selected'].includes(value)
    )
  );
  const [randomCategoryCount, setRandomCategoryCount] = useState(
    getSavedNumber(savedQuizSettings, 'randomCategoryCount', 1)
  );
  const [selectedCustomCategories, setSelectedCustomCategories] = useState(
    getSavedValue(
      savedQuizSettings,
      'selectedCustomCategories',
      [],
      Array.isArray
    ).filter(category => CUSTOM_QUIZZES[category])
  );
  const [publicCategory, setPublicCategory] = useState(
    getSavedValue(savedQuizSettings, 'publicCategory', '0', value =>
      OPEN_TRIVIA_CATEGORIES.some(category => category.value === value)
    )
  );
  const [numOfQuestions, setNumOfQuestions] = useState(
    getSavedNumber(
      savedQuizSettings,
      'numOfQuestions',
      getAverageCustomQuestionCount()
    )
  );
  const [difficulty, setDifficulty] = useState(
    getSavedValue(savedQuizSettings, 'difficulty', 'easy', value =>
      DIFFICULTY.some(difficulty => difficulty.value === value)
    )
  );
  const [questionsType, setQuestionsType] = useState(
    getSavedValue(savedQuizSettings, 'questionsType', '0', value =>
      QUESTIONS_TYPE.some(type => type.value === value)
    )
  );
  const [countdownTime, setCountdownTime] = useState(
    getSavedValue(
      savedQuizSettings,
      'countdownTime',
      DEFAULT_COUNTDOWN_TIME,
      value =>
        value &&
        Number.isFinite(Number(value.hours)) &&
        Number.isFinite(Number(value.minutes)) &&
        Number.isFinite(Number(value.seconds))
    )
  );
  const [hasTimer, setHasTimer] = useState(
    getSavedValue(savedQuizSettings, 'hasTimer', true, value =>
      typeof value === 'boolean'
    )
  );
  const [shuffleQuestions, setShuffleQuestions] = useState(
    getSavedValue(savedQuizSettings, 'shuffleQuestions', true, value =>
      typeof value === 'boolean'
    )
  );
  const [shuffleOptions, setShuffleOptions] = useState(
    getSavedValue(savedQuizSettings, 'shuffleOptions', true, value =>
      typeof value === 'boolean'
    )
  );
  const [questionCountPreset, setQuestionCountPreset] = useState(null);
  const [scoreHistoryVersion, setScoreHistoryVersion] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [offline, setOffline] = useState(false);

  const handleTimeChange = (e, { name, value }) => {
    setCountdownTime({ ...countdownTime, [name]: value });
  };

  const isCustomQuiz = quizSource === 'custom';
  const category = publicCategory;
  const customCategoryValues = getAvailableCustomCategoryValues();
  const selectedCategoryQuestionCount = getCustomQuestionPool(
    selectedCustomCategories
  ).length;
  const customQuestionLimit =
    customCategoryMode === 'all'
      ? getCustomQuestionPool(customCategoryValues).length
      : customCategoryMode === 'random'
      ? getRandomCategoryQuestionLimit(randomCategoryCount)
      : selectedCategoryQuestionCount;

  const getMaxQuestionsForMode = mode => {
    if (mode === 'all') return getCustomQuestionPool(customCategoryValues).length;
    if (mode === 'random') return getRandomCategoryQuestionLimit(randomCategoryCount);
    return selectedCategoryQuestionCount;
  };
  const effectiveShuffleQuestions =
    customCategoryMode === 'selected' ? shuffleQuestions : true;
  const effectiveShuffleOptions =
    customCategoryMode === 'selected' ? shuffleOptions : true;
  const hasCustomCategorySelection =
    customCategoryMode !== 'selected' || selectedCustomCategories.length > 0;
  const hasRandomCategoryCount =
    customCategoryMode !== 'random' ||
    (randomCategoryCount > 0 && randomCategoryCount <= customCategoryValues.length);

  let allFieldsSelected = false;
  if (
    (isCustomQuiz
      ? hasCustomCategorySelection &&
        hasRandomCategoryCount &&
        numOfQuestions > 0
      : category && numOfQuestions && difficulty && questionsType) &&
    (!hasTimer ||
      countdownTime.hours ||
      countdownTime.minutes ||
      countdownTime.seconds)
  ) {
    allFieldsSelected = true;
  }

  useEffect(() => {
    if (customCategoryMode === 'selected' && questionCountPreset === 'max') {
      setNumOfQuestions(selectedCategoryQuestionCount);
    }
  }, [selectedCustomCategories]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      localStorage.setItem(
        QUIZ_SETTINGS_STORAGE_KEY,
        JSON.stringify({
          quizSource,
          customCategoryMode,
          randomCategoryCount,
          selectedCustomCategories,
          publicCategory,
          numOfQuestions,
          difficulty,
          questionsType,
          countdownTime,
          hasTimer,
          shuffleQuestions,
          shuffleOptions,
        })
      );
    } catch (error) {
      // Storage can be unavailable in private browsing or restricted contexts.
    }
  }, [
    quizSource,
    customCategoryMode,
    randomCategoryCount,
    selectedCustomCategories,
    publicCategory,
    numOfQuestions,
    difficulty,
    questionsType,
    countdownTime,
    hasTimer,
    shuffleQuestions,
    shuffleOptions,
  ]);

  const fetchData = () => {
    setProcessing(true);

    if (error) setError(null);

    if (isCustomQuiz) {
      const customCategories =
        customCategoryMode === 'all'
          ? customCategoryValues
          : customCategoryMode === 'random'
          ? getRandomCustomCategories(
              customCategoryValues,
              randomCategoryCount,
              numOfQuestions
            )
          : selectedCustomCategories;
      const customQuestionPool = getCustomQuestionPool(customCategories);

      if (!customQuestionPool.length) {
        setProcessing(false);
        setError({
          message:
            'No custom quizzes with questions are available yet. Add questions in src/data before playing.',
        });

        return;
      }

      const clampedNumOfQuestions = Math.min(
        numOfQuestions,
        customQuestionPool.length
      );
      if (clampedNumOfQuestions !== numOfQuestions) {
        setNumOfQuestions(clampedNumOfQuestions);
      }

      setTimeout(() => {
        const selectedQuestions = applyQuizOrderSettings(
          customQuestionPool,
          clampedNumOfQuestions,
          effectiveShuffleQuestions,
          effectiveShuffleOptions
        );

        setProcessing(false);
        startQuiz(
          selectedQuestions,
          hasTimer
            ? countdownTime.hours + countdownTime.minutes + countdownTime.seconds
            : null,
          {
            shuffleQuestions: effectiveShuffleQuestions,
            shuffleOptions: effectiveShuffleOptions,
          }
        );
      }, 1000);

      return;
    }

    const API = `https://opentdb.com/api.php?amount=${numOfQuestions}&category=${category}&difficulty=${difficulty}&type=${questionsType}`;

    fetch(API)
      .then(respone => respone.json())
      .then(data =>
        setTimeout(() => {
          const { response_code, results } = data;

          if (response_code === 1) {
            const message = (
              <p>
                The API doesn't have enough questions for your query. (Ex.
                Asking for 50 Questions in a Category that only has 20.)
                <br />
                <br />
                Please change the <strong>No. of Questions</strong>,{' '}
                <strong>Difficulty Level</strong>, or{' '}
                <strong>Type of Questions</strong>.
              </p>
            );

            setProcessing(false);
            setError({ message });

            return;
          }

          const questions = results.map(element => ({
            ...element,
            options: [
              element.correct_answer,
              ...element.incorrect_answers,
            ],
          }));
          const selectedQuestions = applyQuizOrderSettings(
            questions,
            questions.length,
            true,
            true
          );

          setProcessing(false);
          startQuiz(
            selectedQuestions,
            hasTimer
              ? countdownTime.hours + countdownTime.minutes + countdownTime.seconds
              : null,
            { shuffleQuestions: true, shuffleOptions: true }
          );
        }, 1000)
      )
      .catch(error =>
        setTimeout(() => {
          if (!navigator.onLine) {
            setOffline(true);
          } else {
            setProcessing(false);
            setError(error);
          }
        }, 1000)
      );
  };

  if (offline) return <Offline />;

  return (
    <Container>
      <Segment>
        <Item.Group divided>
          <Item>
            <Item.Image src={mindImg} />
            <Item.Content>
              <Item.Header>
                <h1>The Ultimate Quizzer</h1>
              </Item.Header>
              {error && (
                <Message error onDismiss={() => setError(null)}>
                  <Message.Header>Error!</Message.Header>
                  {error.message}
                </Message>
              )}
              <Divider />
              <Item.Meta>
                <Button.Group fluid widths="2">
                  <Button
                    type="button"
                    content="My Custom Quizzes"
                    icon="book"
                    labelPosition="left"
                    active={quizSource === 'custom'}
                    onClick={() => {
                      setQuizSource('custom');
                      setNumOfQuestions(getAverageCustomQuestionCount());
                      setError(null);
                    }}
                    disabled={processing}
                  />
                  <Button
                    type="button"
                    content="Public Trivia"
                    icon="world"
                    labelPosition="left"
                    active={quizSource === 'public'}
                    onClick={() => {
                      setQuizSource('public');
                      setNumOfQuestions(5);
                      setError(null);
                    }}
                    disabled={processing}
                  />
                </Button.Group>
                <br />
                <div style={getSourcePanelStyle(isCustomQuiz, 520)}>
                    <p style={categoryPromptStyle}>Question source</p>
                    <Button.Group fluid widths="3">
                      <Button
                        type="button"
                        content="All categories"
                        active={customCategoryMode === 'all'}
                        onClick={() => {
                          setCustomCategoryMode('all');
                          if (questionCountPreset === 'max') {
                            setNumOfQuestions(getCustomQuestionPool(customCategoryValues).length);
                          } else {
                            setNumOfQuestions(getAverageCustomQuestionCount());
                          }
                        }}
                        disabled={processing}
                      />
                      <Button
                        type="button"
                        content="Random categories"
                        active={customCategoryMode === 'random'}
                        onClick={() => {
                          const questionLimit =
                            getRandomCategoryQuestionLimit(randomCategoryCount);

                          setCustomCategoryMode('random');
                          if (questionCountPreset === 'max') {
                            setNumOfQuestions(questionLimit);
                          } else if (questionCountPreset === 'avg') {
                            setNumOfQuestions(getAverageCustomQuestionCount());
                          } else {
                            setNumOfQuestions(currentNumOfQuestions =>
                              Math.min(currentNumOfQuestions || 1, questionLimit)
                            );
                          }
                        }}
                        disabled={processing}
                      />
                      <Button
                        type="button"
                        content="Choose categories"
                        active={customCategoryMode === 'selected'}
                        onClick={() => {
                          setCustomCategoryMode('selected');
                          if (questionCountPreset === 'max') {
                            setNumOfQuestions(selectedCategoryQuestionCount);
                          } else if (questionCountPreset === 'avg') {
                            setNumOfQuestions(getAverageCustomQuestionCount());
                          } else {
                            setNumOfQuestions(currentNumOfQuestions =>
                              selectedCategoryQuestionCount
                                ? Math.min(
                                    currentNumOfQuestions || 1,
                                    selectedCategoryQuestionCount
                                  )
                                : currentNumOfQuestions
                            );
                          }
                        }}
                        disabled={processing}
                      />
                    </Button.Group>
                    <div
                      style={getCategoryPanelStyle(
                        customCategoryMode === 'random',
                        95
                      )}
                    >
                      <p>How many random categories?</p>
                      <Input
                        fluid
                        type="number"
                        name="randomCategoryCount"
                        min="1"
                        max={customCategoryValues.length}
                        value={randomCategoryCount}
                        onChange={(e, { value }) => {
                          const nextRandomCategoryCount = Number(value);
                          const questionLimit = getRandomCategoryQuestionLimit(
                            nextRandomCategoryCount
                          );

                          setRandomCategoryCount(nextRandomCategoryCount);
                          if (questionCountPreset === 'max') {
                            setNumOfQuestions(questionLimit || 0);
                          } else if (questionCountPreset === 'avg') {
                            setNumOfQuestions(getAverageCustomQuestionCount());
                          } else {
                            setNumOfQuestions(currentNumOfQuestions =>
                              questionLimit
                                ? Math.min(
                                    currentNumOfQuestions || 1,
                                    questionLimit
                                  )
                                : currentNumOfQuestions
                            );
                          }
                        }}
                        disabled={processing || customCategoryMode !== 'random'}
                      />
                    </div>
                    <div
                      style={getCategoryPanelStyle(
                        customCategoryMode === 'selected',
                        325
                      )}
                    >
                      <div style={shuffleOptionsStyle}>
                        <div style={shuffleToggleGroupStyle}>
                          <Checkbox
                            toggle
                            label="Shuffle questions"
                            checked={shuffleQuestions}
                            onChange={() =>
                              setShuffleQuestions(
                                currentShuffleQuestions =>
                                  !currentShuffleQuestions
                              )
                            }
                            disabled={
                              processing ||
                              customCategoryMode !== 'selected'
                            }
                          />
                          <Checkbox
                            toggle
                            label="Shuffle choices"
                            checked={shuffleOptions}
                            onChange={() =>
                              setShuffleOptions(
                                currentShuffleOptions =>
                                  !currentShuffleOptions
                              )
                            }
                            disabled={
                              processing ||
                              customCategoryMode !== 'selected'
                            }
                          />
                        </div>
                        <Button
                          type="button"
                          size="mini"
                          basic
                          icon="trash"
                          aria-label="Reset scores"
                          style={resetScoresButtonStyle}
                          onClick={() => {
                            resetQuizScoreHistory({
                              shuffleQuestions,
                              shuffleOptions,
                            });
                            setScoreHistoryVersion(
                              currentVersion => currentVersion + 1
                            );
                          }}
                          disabled={
                            processing ||
                            customCategoryMode !== 'selected'
                          }
                        />
                      </div>
                      <div
                        key={scoreHistoryVersion}
                        style={categorySelectionStyle}
                      >
                        <div style={categoryScoreHeaderStyle}>
                          <span style={categoryNameStyle}>Name</span>
                          <span style={categoryScoreHeaderColumnsStyle}>
                            <span style={categoryScoreValueStyle}>Last</span>
                            <span style={categoryScoreValueStyle}>Avg</span>
                            <span style={categoryScoreValueStyle}>Top</span>
                          </span>
                        </div>
                        {CUSTOM_CATEGORY_OPTIONS.map(category => {
                          const scoreSummary = getScoreSummaryText(category.value, {
                            shuffleQuestions,
                            shuffleOptions,
                          });

                          return (
                            <div key={category.value} style={categoryRowStyle}>
                              <Checkbox
                                label={category.text}
                                checked={selectedCustomCategories.includes(
                                  category.value
                                )}
                                onChange={() => {
                                  setSelectedCustomCategories(
                                    currentCategories =>
                                      currentCategories.includes(category.value)
                                        ? currentCategories.filter(
                                            currentCategory =>
                                              currentCategory !== category.value
                                          )
                                        : currentCategories.concat(category.value)
                                  );
                                }}
                                disabled={
                                  processing ||
                                  customCategoryMode !== 'selected'
                                }
                                style={categoryCheckboxStyle}
                              />
                              <span style={categoryScoreStyle}>
                                <span style={categoryScoreValueStyle}>
                                  {scoreSummary.latest}
                                </span>
                                <span style={categoryScoreValueStyle}>
                                  {scoreSummary.average}
                                </span>
                                <span style={categoryScoreValueStyle}>
                                  {scoreSummary.best}
                                </span>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <small>
                        {selectedCustomCategories.length} categories selected
                        - {selectedCategoryQuestionCount} questions available
                      </small>
                    </div>
                </div>
                <div style={getSourcePanelStyle(!isCustomQuiz, 105)}>
                    <p style={categoryPromptStyle}>Which quiz category?</p>
                    <Dropdown
                      fluid
                      selection
                      name="category"
                      options={OPEN_TRIVIA_CATEGORIES}
                      value={category}
                      onChange={(e, { value }) => setPublicCategory(value)}
                      disabled={processing}
                    />
                </div>
                <br />
                <div style={{ ...categoryPromptStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>How many questions do you want in your quiz?</span>
                  {isCustomQuiz && (
                    <Button
                      type="button"
                      size="mini"
                      style={{
                        flexShrink: 0,
                        marginLeft: 10,
                        background: questionCountPreset ? '#767676' : '#E8E8E8',
                        color: questionCountPreset ? '#fff' : 'rgba(0,0,0,0.35)',
                        boxShadow: 'none',
                      }}
                      onClick={() => {
                        if (questionCountPreset === null) {
                          const max = getMaxQuestionsForMode(customCategoryMode);
                          setQuestionCountPreset('max');
                          setNumOfQuestions(max);
                        } else if (questionCountPreset === 'max') {
                          setQuestionCountPreset('avg');
                          setNumOfQuestions(getAverageCustomQuestionCount());
                        } else {
                          setQuestionCountPreset(null);
                        }
                      }}
                      disabled={processing}
                    >
                      {questionCountPreset === 'avg' ? 'Avg' : 'Max'}
                    </Button>
                  )}
                </div>
                {isCustomQuiz ? (
                  <Input
                    fluid
                    type="number"
                    name="numOfQ"
                    min="1"
                    max={customQuestionLimit}
                    placeholder="Enter No. of Questions"
                    value={numOfQuestions}
                    onChange={(e, { value }) => {
                      setNumOfQuestions(Number(value));
                      setQuestionCountPreset(null);
                    }}
                    onBlur={() => {
                      if (customQuestionLimit && numOfQuestions > customQuestionLimit) {
                        setNumOfQuestions(customQuestionLimit);
                      }
                    }}
                    disabled={processing}
                  />
                ) : (
                  <Dropdown
                    fluid
                    selection
                    name="numOfQ"
                    placeholder="Select No. of Questions"
                    header="Select No. of Questions"
                    options={NUM_OF_QUESTIONS}
                    value={numOfQuestions}
                    onChange={(e, { value }) => setNumOfQuestions(value)}
                    disabled={processing}
                  />
                )}
                {!isCustomQuiz && (
                  <>
                    <br />
                    <p>How difficult do you want your quiz to be?</p>
                    <Dropdown
                      fluid
                      selection
                      name="difficulty"
                      placeholder="Select Difficulty Level"
                      header="Select Difficulty Level"
                      options={DIFFICULTY}
                      value={difficulty}
                      onChange={(e, { value }) => setDifficulty(value)}
                      disabled={processing}
                    />
                    <br />
                    <p>Which type of questions do you want in your quiz?</p>
                    <Dropdown
                      fluid
                      selection
                      name="type"
                      placeholder="Select Questions Type"
                      header="Select Questions Type"
                      options={QUESTIONS_TYPE}
                      value={questionsType}
                      onChange={(e, { value }) => setQuestionsType(value)}
                      disabled={processing}
                    />
                  </>
                )}
                <br />
                <p>Please select the countdown time for your quiz.</p>
                <Checkbox
                  toggle
                  label="No timer"
                  checked={!hasTimer}
                  onChange={() => setHasTimer(currentHasTimer => !currentHasTimer)}
                  disabled={processing}
                />
                <div style={getCategoryPanelStyle(hasTimer, 95)}>
                  <div style={timerPanelStyle}>
                    <Input
                      type="number"
                      name="hours"
                      label="h"
                      labelPosition="right"
                      min="0"
                      max="99"
                      value={countdownTime.hours / 3600}
                      onChange={(e, { value }) =>
                        setCountdownTime({
                          ...countdownTime,
                          hours: Number(value) * 3600,
                        })
                      }
                      disabled={processing}
                    />
                    <Input
                      type="number"
                      name="minutes"
                      label="m"
                      labelPosition="right"
                      min="0"
                      max="59"
                      value={countdownTime.minutes / 60}
                      onChange={(e, { value }) =>
                        setCountdownTime({
                          ...countdownTime,
                          minutes: Number(value) * 60,
                        })
                      }
                      disabled={processing}
                    />
                    <Input
                      type="number"
                      name="seconds"
                      label="s"
                      labelPosition="right"
                      min="0"
                      max="59"
                      value={countdownTime.seconds}
                      onChange={(e, { value }) =>
                        setCountdownTime({
                          ...countdownTime,
                          seconds: Number(value),
                        })
                      }
                      disabled={processing}
                    />
                  </div>
                </div>
              </Item.Meta>
              <Divider />
              <Item.Extra>
                <Button
                  primary
                  size="big"
                  icon="play"
                  labelPosition="left"
                  content={processing ? 'Processing...' : 'Play Now'}
                  onClick={fetchData}
                  disabled={!allFieldsSelected || processing}
                />
              </Item.Extra>
            </Item.Content>
          </Item>
        </Item.Group>
      </Segment>
      <br />
    </Container>
  );
};

Main.propTypes = {
  startQuiz: PropTypes.func.isRequired,
};

export default Main;
