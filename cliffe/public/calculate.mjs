const operators = {'+':1, '-':1, '*':2, '/':2};

export function calculate(input, lang) {
  const expression = input.normalize('NFKC').trim().toLowerCase()
    .replace(/^(?:what is|what's|how much is|calculate|compute|evaluate|hesabu|kokotoa|ni kiasi gani cha)\s+/u, '')
    .replace(/[?=]\s*$/u, '')
    .replace(/−/gu, '-')
    .replace(/[×✕]/gu, '*')
    .replace(/÷/gu, '/')
    .replace(/%\s+(?:of|ya)\s+/gu, '% * ')
    .replace(/\b(?:multiplied by|times|mara)\b/gu, '*')
    .replace(/\b(?:divided by|gawanya kwa)\b/gu, '/')
    .replace(/\b(?:plus|jumlisha)\b/gu, '+')
    .replace(/\b(?:minus|toa)\b/gu, '-')
    .trim();

  if (expression.length > 200 || !/^[0-9.()+*/\s%-]+$/u.test(expression)) return null;

  const percent = expression.match(/^((?:\d+(?:\.\d+)?|\.\d+))\s*%\s*\*\s*((?:\d+(?:\.\d+)?|\.\d+))$/u);
  const tokens = expression.match(/\d+(?:\.\d*)?|\.\d+|[^\s]/gu) ?? [];
  let position = 0;
  let operations = 0;
  let undefinedResult = false;

  function readValue() {
    const token = tokens[position++];
    if (token === '(') {
      const value = readExpression(1);
      if (tokens[position++] !== ')') throw new SyntaxError('Expected closing bracket');
      return value;
    }
    if (token === '-' || token === '+') return (token === '-' ? -1 : 1) * readValue();
    if (!token || !/^(?:\d+(?:\.\d*)?|\.\d+)$/u.test(token)) throw new SyntaxError('Expected a number');
    return Number(token);
  }

  function readExpression(precedence) {
    let left = readValue();
    while ((operators[tokens[position]] ?? 0) >= precedence) {
      const operator = tokens[position++];
      const right = readExpression(operators[operator] + 1);
      operations++;
      if (operator === '+') left += right;
      else if (operator === '-') left -= right;
      else if (operator === '*') left *= right;
      else {
        if (right === 0) undefinedResult = true;
        left /= right;
      }
    }
    return left;
  }

  let value;
  try {
    value = percent ? (Number(percent[1]) / 100) * Number(percent[2]) : readExpression(1);
    if (!percent && (!operations || position !== tokens.length)) return null;
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }

  if (undefinedResult) return lang === 'sw' ? 'Kugawanya kwa sifuri hakufafanuliki.' : 'Division by zero is undefined.';
  if (!Number.isFinite(value)) return lang === 'sw' ? 'Jibu liko nje ya kiwango cha kikokotoo.' : 'The result exceeds the calculator’s range.';
  return String(Number(value.toPrecision(15)));
}
