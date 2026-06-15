import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Icon, Table } from 'semantic-ui-react';

import { getLetter } from '../../utils';

const QNA = ({ questionsAndAnswers }) => {
  const [expandedRows, setExpandedRows] = useState({});

  const getAnswerLetter = (answer, options = []) => {
    const answerIndex = options.findIndex(option => option === answer);

    return answerIndex === -1 ? answer : getLetter(answerIndex).replace('.', '');
  };

  const getAnswerWithLetter = (answer, options = []) => {
    const answerIndex = options.findIndex(option => option === answer);

    return answerIndex === -1 ? answer : `${getLetter(answerIndex)} ${answer}`;
  };

  const toggleRow = index => {
    setExpandedRows({
      ...expandedRows,
      [index]: !expandedRows[index],
    });
  };

  return (
    <>
      <Table celled striped selectable size="large">
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell collapsing textAlign="center">
              No.
            </Table.HeaderCell>
            <Table.HeaderCell textAlign="center">Questions</Table.HeaderCell>
            <Table.HeaderCell collapsing textAlign="center">
              Your Answers
            </Table.HeaderCell>
            <Table.HeaderCell textAlign="center">
              Correct Answers
            </Table.HeaderCell>
            <Table.HeaderCell collapsing textAlign="center">
              Points
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {questionsAndAnswers.map((item, i) => {
            const isCorrect = item.point === 1;
            const isExpanded = expandedRows[i];
            const hasOptions = Boolean(item.options?.length);

            return (
              <Table.Row
                key={i + 1}
                positive={isCorrect}
                negative={!isCorrect}
                onClick={() => hasOptions && toggleRow(i)}
                style={{ cursor: hasOptions ? 'pointer' : 'default', verticalAlign: 'top' }}
              >
                <Table.Cell collapsing textAlign="center">
                  {hasOptions && (
                    <Icon
                      name={isExpanded ? 'angle down' : 'angle right'}
                      style={{ marginRight: '0.25em' }}
                    />
                  )}
                  {i + 1}
                </Table.Cell>
                <Table.Cell>
                  <p style={{ marginBottom: 0 }}>
                    <strong>{item.question}</strong>
                  </p>
                  {hasOptions && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateRows: isExpanded ? '1fr' : '0fr',
                        marginTop: isExpanded ? '1em' : 0,
                        transition:
                          'grid-template-rows 220ms ease, margin-top 220ms ease',
                      }}
                    >
                      <div
                        style={{
                          minHeight: 0,
                          opacity: isExpanded ? 1 : 0,
                          overflow: 'hidden',
                          transition: 'opacity 180ms ease',
                        }}
                      >
                        {item.options.map((option, optionIndex) => (
                          <p
                            key={option}
                            style={{
                              margin: '0 0 0.1em 1.75em',
                              textDecoration:
                                option === item.correct_answer
                                  ? 'underline'
                                  : 'none',
                              fontWeight:
                                option === item.correct_answer
                                  ? 'bold'
                                  : 'normal',
                            }}
                          >
                            {`${getLetter(optionIndex)} ${option}`}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </Table.Cell>
                <Table.Cell collapsing textAlign="center">
                  {getAnswerLetter(item.user_answer, item.options)}
                </Table.Cell>
                <Table.Cell>
                  {getAnswerWithLetter(item.correct_answer, item.options)}
                </Table.Cell>
                <Table.Cell collapsing textAlign="center">
                  {item.point}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table>
    </>
  );
};

QNA.propTypes = {
  questionsAndAnswers: PropTypes.array.isRequired,
};

export default QNA;
