import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import PropTypes from 'prop-types';
import {
  Container,
  Segment,
  Item,
  Divider,
  Button,
  Icon,
  Message,
  Menu,
  Header,
  Table,
} from 'semantic-ui-react';
import he from 'he';

import Countdown from '../Countdown';
import { getLetter } from '../../utils';

const PromptTable = ({ table }) => (
  <Table celled compact textAlign="center" unstackable>
    <Table.Header>
      <Table.Row>
        {table.headers.map(header => (
          <Table.HeaderCell key={header}>{he.decode(header)}</Table.HeaderCell>
        ))}
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {table.rows.map(row => (
        <Table.Row key={row.join('|')}>
          {row.map(cell => (
            <Table.Cell key={cell}>{he.decode(cell)}</Table.Cell>
          ))}
        </Table.Row>
      ))}
    </Table.Body>
  </Table>
);

const getQuestionPanelStyle = height => ({
  height: height ? `${height}px` : 'auto',
  overflow: 'hidden',
  transition: 'height 260ms ease',
});

const Quiz = ({ data, countdownTime, endQuiz }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [userSlectedAns, setUserSlectedAns] = useState(null);
  const [questionsAndAnswers, setQuestionsAndAnswers] = useState([]);
  const [timeTaken, setTimeTaken] = useState(null);
  const [questionPanelHeight, setQuestionPanelHeight] = useState(null);
  const [sliderStyle, setSliderStyle] = useState(null);
  const questionPanelRef = useRef(null);
  const menuWrapperRef = useRef(null);

  useEffect(() => {
    if (questionIndex > 0) window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [questionIndex]);

  useEffect(() => {
    if (!questionPanelRef.current) return;

    setQuestionPanelHeight(questionPanelRef.current.scrollHeight);
  }, [questionIndex]);

  useEffect(() => {
    if (!userSlectedAns || !menuWrapperRef.current) {
      setSliderStyle(null);
      return;
    }
    const selectedIndex = data[questionIndex].options.findIndex(
      opt => he.decode(opt) === userSlectedAns
    );
    if (selectedIndex === -1) return;
    const menuEl = menuWrapperRef.current.querySelector('.ui.vertical.menu');
    if (!menuEl) return;
    const items = menuEl.querySelectorAll('.item');
    const item = items[selectedIndex];
    if (!item) return;
    const wrapperRect = menuWrapperRef.current.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    setSliderStyle({
      top: itemRect.top - wrapperRect.top,
      height: itemRect.height,
    });
  }, [userSlectedAns, data, questionIndex]);

  const handleNext = useCallback(() => {
    if (!userSlectedAns) return;

    let point = 0;
    if (userSlectedAns === he.decode(data[questionIndex].correct_answer)) {
      point = 1;
    }

    const qna = questionsAndAnswers;
    qna.push({
      question: he.decode(data[questionIndex].question),
      user_answer: userSlectedAns,
      correct_answer: he.decode(data[questionIndex].correct_answer),
      options: data[questionIndex].options.map(option => he.decode(option)),
      point,
      customCategory: data[questionIndex].customCategory,
      promptTable: data[questionIndex].promptTable,
    });

    if (questionIndex === data.length - 1) {
      return endQuiz({
        totalQuestions: data.length,
        correctAnswers: correctAnswers + point,
        timeTaken,
        questionsAndAnswers: qna,
      });
    }

    setCorrectAnswers(correctAnswers + point);
    setQuestionIndex(questionIndex + 1);
    setUserSlectedAns(null);
    setQuestionsAndAnswers(qna);
  }, [
    correctAnswers,
    data,
    endQuiz,
    questionIndex,
    questionsAndAnswers,
    timeTaken,
    userSlectedAns,
  ]);

  const handleAnswerSelection = useCallback(
    answer => {
      if (answer === userSlectedAns) {
        handleNext();
        return;
      }

      setUserSlectedAns(answer);
    },
    [handleNext, userSlectedAns]
  );

  const handleItemClick = (e, { name }) => {
    handleAnswerSelection(name);
  };

  useEffect(() => {
    const isEditableTarget = target =>
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target?.isContentEditable;

    const handleKeyDown = event => {
      if (isEditableTarget(event.target)) return;

      if (event.key === 'Enter') {
        event.preventDefault();
        handleNext();
        return;
      }

      const options = data[questionIndex].options;

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const currentIndex = options.findIndex(
          opt => he.decode(opt) === userSlectedAns
        );
        let nextIndex;
        if (currentIndex === -1) {
          nextIndex = event.key === 'ArrowDown' ? 0 : options.length - 1;
        } else {
          nextIndex =
            event.key === 'ArrowDown'
              ? Math.min(currentIndex + 1, options.length - 1)
              : Math.max(currentIndex - 1, 0);
        }
        setUserSlectedAns(he.decode(options[nextIndex]));
        return;
      }

      const optionIndex = Number(event.key) - 1;

      if (
        Number.isInteger(optionIndex) &&
        optionIndex >= 0 &&
        optionIndex < options.length
      ) {
        event.preventDefault();
        handleAnswerSelection(he.decode(options[optionIndex]));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data, handleAnswerSelection, handleNext, questionIndex, userSlectedAns]);

  const timeOver = timeTaken => {
    return endQuiz({
      totalQuestions: data.length,
      correctAnswers,
      timeTaken,
      questionsAndAnswers,
    });
  };

  return (
    <Item.Header>
      <Container>
        <Segment>
          <Item.Group divided>
            <Item>
              <Item.Content>
                <Item.Extra>
                  <Header as="h1" block floated="left">
                    <Icon name="info circle" />
                    <Header.Content>
                      {`Question No.${questionIndex + 1} of ${data.length}`}
                    </Header.Content>
                  </Header>
                  {countdownTime !== null && (
                    <Countdown
                      countdownTime={countdownTime}
                      timeOver={timeOver}
                      setTimeTaken={setTimeTaken}
                    />
                  )}
                </Item.Extra>
                <br />
                <div style={getQuestionPanelStyle(questionPanelHeight)}>
                  <div
                    key={questionIndex}
                    ref={questionPanelRef}
                    className="quiz-question-swipe"
                  >
                    <Item.Meta>
                      <Message size="huge" floating>
                        <b>{`Q. ${he.decode(data[questionIndex].question)}`}</b>
                      </Message>
                      {data[questionIndex].promptTable && (
                        <PromptTable table={data[questionIndex].promptTable} />
                      )}
                      <br />
                      <Item.Description>
                        <h3>Please choose one of the following answers:</h3>
                      </Item.Description>
                      <Divider />
                      <div className="quiz-menu-wrapper" ref={menuWrapperRef}>
                        {sliderStyle && (
                          <div className="quiz-selection-slider" style={sliderStyle} />
                        )}
                        <Menu vertical fluid size="massive">
                          {data[questionIndex].options.map((option, i) => {
                            const letter = getLetter(i);
                            const decodedOption = he.decode(option);
                            const isSelected = userSlectedAns === decodedOption;

                            return (
                              <Menu.Item
                                key={decodedOption}
                                name={decodedOption}
                                active={isSelected}
                                onClick={handleItemClick}
                              >
                                <b style={{ marginRight: '8px' }}>{letter}</b>
                                {decodedOption}
                              </Menu.Item>
                            );
                          })}
                        </Menu>
                      </div>
                    </Item.Meta>
                  </div>
                </div>
                <Divider />
                <Item.Extra>
                  <Button
                    primary
                    content="Next"
                    onClick={handleNext}
                    floated="right"
                    size="big"
                    icon="right chevron"
                    labelPosition="right"
                    disabled={!userSlectedAns}
                  />
                </Item.Extra>
              </Item.Content>
            </Item>
          </Item.Group>
        </Segment>
        <br />
      </Container>
    </Item.Header>
  );
};

PromptTable.propTypes = {
  table: PropTypes.shape({
    headers: PropTypes.arrayOf(PropTypes.string).isRequired,
    rows: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
  }).isRequired,
};

Quiz.propTypes = {
  data: PropTypes.array.isRequired,
  countdownTime: PropTypes.number,
  endQuiz: PropTypes.func.isRequired,
};

export default Quiz;
