import React, { useState } from 'react';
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
  COUNTDOWN_TIME,
} from '../../constants';
import { shuffle } from '../../utils';
import CUSTOM_QUIZZES from '../../data/customQuizzes';

import Offline from '../Offline';

const categoryPromptStyle = {
  paddingTop: 16,
};

const categorySelectionStyle = {
  border: '1px solid rgba(34, 36, 38, 0.15)',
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

const categoryCheckboxStyle = {
  display: 'block',
  marginBottom: 10,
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
      questions.concat(CUSTOM_QUIZZES[category]?.questions || []),
    []
  );

const getAvailableCustomCategoryValues = () =>
  CUSTOM_CATEGORY_OPTIONS.filter(
    category => getCustomQuestionCount(category.value) > 0
  ).map(category => category.value);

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

const Main = ({ startQuiz }) => {
  const [quizSource, setQuizSource] = useState('custom');
  const [customCategoryMode, setCustomCategoryMode] = useState('all');
  const [randomCategoryCount, setRandomCategoryCount] = useState(1);
  const [selectedCustomCategories, setSelectedCustomCategories] = useState([]);
  const [publicCategory, setPublicCategory] = useState('0');
  const [numOfQuestions, setNumOfQuestions] = useState(
    getCustomQuestionCount('customAny')
  );
  const [difficulty, setDifficulty] = useState('easy');
  const [questionsType, setQuestionsType] = useState('0');
  const [countdownTime, setCountdownTime] = useState({
    hours: 0,
    minutes: 120,
    seconds: 0,
  });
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
      ? getCustomQuestionCount('customAny')
      : customCategoryMode === 'random'
      ? getRandomCategoryQuestionLimit(randomCategoryCount)
      : selectedCategoryQuestionCount;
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
        numOfQuestions > 0 &&
        numOfQuestions <= customQuestionLimit
      : category && numOfQuestions && difficulty && questionsType) &&
    (countdownTime.hours || countdownTime.minutes || countdownTime.seconds)
  ) {
    allFieldsSelected = true;
  }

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

      if (numOfQuestions > customQuestionPool.length) {
        setProcessing(false);
        setError({
          message: `Only ${customQuestionPool.length} questions are available for this category selection.`,
        });

        return;
      }

      setTimeout(() => {
        const selectedQuestions = shuffle(customQuestionPool)
          .slice(0, numOfQuestions)
          .map(question => ({
            ...question,
            options: shuffle(question.options),
          }));

        setProcessing(false);
        startQuiz(
          selectedQuestions,
          countdownTime.hours + countdownTime.minutes + countdownTime.seconds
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

          results.forEach(element => {
            element.options = shuffle([
              element.correct_answer,
              ...element.incorrect_answers,
            ]);
          });

          setProcessing(false);
          startQuiz(
            results,
            countdownTime.hours + countdownTime.minutes + countdownTime.seconds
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
                      setNumOfQuestions(getCustomQuestionCount('customAny'));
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
                {isCustomQuiz ? (
                  <>
                    <p style={categoryPromptStyle}>Question source</p>
                    <Button.Group fluid widths="3">
                      <Button
                        type="button"
                        content="All categories"
                        active={customCategoryMode === 'all'}
                        onClick={() => {
                          setCustomCategoryMode('all');
                          setNumOfQuestions(getCustomQuestionCount('customAny'));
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
                          setNumOfQuestions(currentNumOfQuestions =>
                            Math.min(currentNumOfQuestions || 1, questionLimit)
                          );
                        }}
                        disabled={processing}
                      />
                      <Button
                        type="button"
                        content="Choose categories"
                        active={customCategoryMode === 'selected'}
                        onClick={() => {
                          setCustomCategoryMode('selected');
                          setNumOfQuestions(currentNumOfQuestions =>
                            selectedCategoryQuestionCount
                              ? Math.min(
                                  currentNumOfQuestions || 1,
                                  selectedCategoryQuestionCount
                                )
                              : currentNumOfQuestions
                          );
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
                          setNumOfQuestions(currentNumOfQuestions =>
                            questionLimit
                              ? Math.min(
                                  currentNumOfQuestions || 1,
                                  questionLimit
                                )
                              : currentNumOfQuestions
                          );
                        }}
                        disabled={processing || customCategoryMode !== 'random'}
                      />
                    </div>
                    <div
                      style={getCategoryPanelStyle(
                        customCategoryMode === 'selected',
                        255
                      )}
                    >
                      <div style={categorySelectionStyle}>
                        {CUSTOM_CATEGORY_OPTIONS.map(category => (
                          <Checkbox
                            key={category.value}
                            label={category.text}
                            checked={selectedCustomCategories.includes(
                              category.value
                            )}
                            onChange={() => {
                              setSelectedCustomCategories(currentCategories =>
                                currentCategories.includes(category.value)
                                  ? currentCategories.filter(
                                      currentCategory =>
                                        currentCategory !== category.value
                                    )
                                  : currentCategories.concat(category.value)
                              );
                            }}
                            disabled={
                              processing || customCategoryMode !== 'selected'
                            }
                            style={categoryCheckboxStyle}
                          />
                        ))}
                        <small>
                          {selectedCustomCategories.length} categories selected
                          - {selectedCategoryQuestionCount} questions available
                        </small>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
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
                  </>
                )}
                <br />
                <p style={categoryPromptStyle}>
                  How many questions do you want in your quiz?
                </p>
                {isCustomQuiz ? (
                  <Input
                    fluid
                    type="number"
                    name="numOfQ"
                    min="1"
                    max={customQuestionLimit}
                    placeholder="Enter No. of Questions"
                    value={numOfQuestions}
                    onChange={(e, { value }) =>
                      setNumOfQuestions(Number(value))
                    }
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
                <Dropdown
                  search
                  selection
                  name="hours"
                  placeholder="Select Hours"
                  header="Select Hours"
                  options={COUNTDOWN_TIME.hours}
                  value={countdownTime.hours}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
                <Dropdown
                  search
                  selection
                  name="minutes"
                  placeholder="Select Minutes"
                  header="Select Minutes"
                  options={COUNTDOWN_TIME.minutes}
                  value={countdownTime.minutes}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
                <Dropdown
                  search
                  selection
                  name="seconds"
                  placeholder="Select Seconds"
                  header="Select Seconds"
                  options={COUNTDOWN_TIME.seconds}
                  value={countdownTime.seconds}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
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
