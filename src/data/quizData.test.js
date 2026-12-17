import week09 from './cloudsw-week09';
import week10 from './cloudsw-week10';
import week11 from './cloudsw-week11';
import week12 from './cloudsw-week12';
import week13 from './cloudsw-week13';
import week14 from './cloudsw-week14';

const QUIZZES = { week09, week10, week11, week12, week13, week14 };

describe.each(Object.entries(QUIZZES))('custom quiz %s', (name, quiz) => {
  it('has a title and at least one question', () => {
    expect(typeof quiz.title).toBe('string');
    expect(quiz.questions.length).toBeGreaterThan(0);
  });

  it('has valid questions on valid input', () => {
    quiz.questions.forEach(q => {
      expect(typeof q.question).toBe('string');
      expect(q.options.length).toBe(4);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options).toContain(q.correct_answer);
    });
  });

  it('has unique question text', () => {
    const texts = quiz.questions.map(q => q.question);
    expect(new Set(texts).size).toBe(texts.length);
  });
});
