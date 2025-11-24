const processData = ({ name, score }) => {
  if (typeof name !== 'string') throw new Error('Name must be a string');
  if (typeof score !== 'number') throw new Error('Score must be a number');
  return { name, score, status: score >= 50 ? 'pass' : 'fail' };
};

module.exports = { processData };