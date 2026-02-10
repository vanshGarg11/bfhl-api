export const fibonacci = (n) => {
  if (!Number.isInteger(n) || n <= 0) return [];
  const res = [0, 1];
  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return res.slice(0, n);
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++)
    if (num % i === 0) return false;
  return true;
};

export const filterPrimes = (arr) => arr.filter(isPrime);

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

export const calculateLCM = (arr) => arr.reduce((a, b) => lcm(a, b));
export const calculateHCF = (arr) => arr.reduce((a, b) => gcd(a, b));
