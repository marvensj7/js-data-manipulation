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
const isDivisibleBy5 = n1 % 5 === 0 && n2 % 5 === 0 && n3 % 5 === 0 && n4 % 5 === 0;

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

// =============================================================================================
// =============================================================================================

//                                         PART 2

// =============================================================================================
// =============================================================================================

const tripDistance = 1500; // miles
const fuelBudget = 175; // dollars
const fuelCostPerGallon = 3; // dollars 

// Fuel efficiency at each speed (miles per gallon)
const mpgAt55 = 30;
const mpgAt60 = 28;
const mpgAt75 = 23;

// --- Scenario: 55 mph ---
const gallonsAt55 = tripDistance / mpgAt55; // 1500 / 30 = 50 gallons
const costAt55 = gallonsAt55 * fuelCostPerGallon // 50 * 3 = $150
const budgetCoversAt55 = costAt55 <= fuelBudget; // 150 <= 175 -> true
const hoursAt55 = tripDistance / 55; // 1500 / 55 ≈ 27.3 hours

console.log(`At 55 mph: ${gallonsAt55} gallons needed, costing $${costAt55}. `);
console.log(`Budget of $${fuelBudget} covers the fuel: ${budgetCoversAt55}`);
console.log(`The trip will take ${hoursAt55.toFixed(1)} hours.`);

// --- Scenario: 60 mph ---
const gallonsAt60 = tripDistance / mpgAt60; // 1500 / 28 = 53.6 gallons
const costAt60 = gallonsAt60 * fuelCostPerGallon // 53.6 * 3 = $160.7
const budgetCoversAt60 = costAt60 <= fuelBudget; // 160.1 <= 175 -> true
const hoursAt60 = tripDistance / 60; // 1500 / 60 = 25 hours

console.log(`At 60 mph: ${gallonsAt60.toFixed(1)} gallons needed, costing $${costAt60.toFixed(1)}. `);
console.log(`Budget of $${fuelBudget} covers the fuel: ${budgetCoversAt60}`);
console.log(`The trip will take ${hoursAt60} hours.`);

// --- Scenario: 75 mph ---
const gallonsAt75 = tripDistance / mpgAt75; // 1500 / 23 = 65.2 gallons
const costAt75 = gallonsAt75 * fuelCostPerGallon // 65.2 * 3 = $195.65
const budgetCoversAt75 = costAt75 <= fuelBudget; // 195.65 <= 175 -> false
const hoursAt75 = tripDistance / 75; // 1500 / 75 = 20 hours

console.log(`At 75 mph: ${gallonsAt75.toFixed(1)} gallons needed, costing $${costAt75.toFixed(1)}. `);
console.log(`Budget of $${fuelBudget} covers the fuel: ${budgetCoversAt75}`);
console.log(`The trip will take ${hoursAt75} hours.`);

// 75 mph blows the budget.
// Overall the best bang for your buck is the 60 mph scenario.
// Going 60 saves about 2.3 hours of driving for only ~$10.71 more compared to 55 mph, and both fit the budget.