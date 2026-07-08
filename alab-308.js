// =============================================================================================
// =============================================================================================

//                                         PART 1

// =============================================================================================
// =============================================================================================

// The initial sample numbers
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;
const isSum50 = (n1 + n2 + n3 + n4) == 50;
const isTwoOdd = (n1 % 2) + (n2 % 2) + (n3 % 2) + (n4 % 2) >= 2;
const isOver25 = n1 > 25 || n2 > 25 || n3 > 25 || n4 > 25;
const isUnique = n1 != n2 && n1 != n3 && n1 != n4 && n2 != n3 && n2 != n4 && n3 != n4;

// ============================== Part 1 additions ======================================

// A number is divisible by 5 if dividing it leaves no remainder
// Modulus operator gives us that remainder (%)
const isDivisibleBy5 = n1 % 5 === 0 && n2 % 5 === 0 && n3 % 5 ===0 && n4 % 5 === 0;

// Comparison: is n1 greater than n4?
const isFirstLargerThanLast = n1 > n4;

// It wants second - first, then * third, then % fourth
const arithmeticChain = ((n1 - n2) * n3) % n4;

// ALL numbers are 25 or less.
// By checking the condition we actually WANT instead of the one we don't, we avoid needing to negate it later.
const isWithin25 = n1 <= 25 && n2 <= 25 && n3 <= 25 && n4 <= 25;

// Important: had to move the `const isValid` line DOWN below all four checks.
const isValid = isSum50 && isTwoOdd && isWithin25 && isUnique;


console.log(`The four numbers are valid according to the provided criteria: ${isValid}.`);
console.log(`All numbers are divisible by 5: ${isDivisibleBy5}.`);
console.log(`The first number (${n1}) is larger than the last (${n4}): ${isFirstLargerThanLast}.`);
console.log(`Result of the arithmetic chain ((n2 - n1) * n3) % n4: ${arithmeticChain}.`);

