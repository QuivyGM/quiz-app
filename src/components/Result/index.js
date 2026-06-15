import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Container, Menu } from 'semantic-ui-react';

import ShareButton from '../ShareButton';
import Stats from './Stats';
import QNA from './QNA';

const resultViewportStyle = {
  overflow: 'hidden',
};

const getResultTrackStyle = activeTab => ({
  display: 'grid',
  gridTemplateColumns: '100% 100%',
  transform: activeTab === 'Stats' ? 'translateX(0)' : 'translateX(-100%)',
  transition: 'transform 320ms ease',
});

const resultPanelStyle = {
  minWidth: 0,
};

const resultActionsStyle = {
  marginTop: 20,
};

const Result = ({
  totalQuestions,
  correctAnswers,
  timeTaken,
  questionsAndAnswers,
  replayQuiz,
  replayWrongQuiz,
  resetQuiz,
}) => {
  const [activeTab, setActiveTab] = useState('Stats');
  const allCorrect = correctAnswers === totalQuestions;

  const handleTabClick = (e, { name }) => {
    setActiveTab(name);
  };

  return (
    <Container>
      <Menu fluid widths={2}>
        <Menu.Item
          name="Stats"
          active={activeTab === 'Stats'}
          onClick={handleTabClick}
        />
        <Menu.Item
          name="QNA"
          active={activeTab === 'QNA'}
          onClick={handleTabClick}
        />
      </Menu>
      <div style={resultViewportStyle}>
        <div style={getResultTrackStyle(activeTab)}>
          <div style={resultPanelStyle}>
            <Stats
              totalQuestions={totalQuestions}
              correctAnswers={correctAnswers}
              timeTaken={timeTaken}
            />
          </div>
          <div style={resultPanelStyle}>
            <QNA questionsAndAnswers={questionsAndAnswers} />
          </div>
        </div>
      </div>
      <div style={resultActionsStyle}>
        <Button
          color="teal"
          content="Back to Home"
          onClick={resetQuiz}
          size="big"
          icon="home"
          labelPosition="left"
          style={{ marginRight: 15, marginBottom: 8 }}
        />
        <Button
          primary
          content="Play Again"
          onClick={replayQuiz}
          size="big"
          icon="redo"
          labelPosition="left"
          style={{ marginRight: 15, marginBottom: 8 }}
        />
        <Button
          basic={allCorrect}
          color={allCorrect ? undefined : 'orange'}
          content="Retry Wrong"
          onClick={allCorrect ? undefined : replayWrongQuiz}
          size="big"
          icon="repeat"
          labelPosition="left"
          disabled={allCorrect}
          style={{ marginBottom: 8 }}
        />
        <ShareButton />
      </div>
      <br />
    </Container>
  );
};

Result.propTypes = {
  totalQuestions: PropTypes.number.isRequired,
  correctAnswers: PropTypes.number.isRequired,
  timeTaken: PropTypes.number,
  questionsAndAnswers: PropTypes.array.isRequired,
  replayQuiz: PropTypes.func.isRequired,
  replayWrongQuiz: PropTypes.func.isRequired,
  resetQuiz: PropTypes.func.isRequired,
};

export default Result;
