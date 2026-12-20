import {runFull } from './ex1_1.js'
import {runFull as runFull2 } from './ex1_2.js';
import { doSteps, reader as reader_2_1 } from './ex2_1.js';
import { doRearrangedTrip } from './ex2_2.js';
import { countSquares, readMapString } from './ex3_1.js';
import { getRotatedSquareCount } from './ex3_2.js';
import { doList, getInstructionCount } from './ex4_1.js'
import { removeNewLines } from './ex4_2.js';
import { getKeySetTotal } from './ex5_1.js';
import { doSet } from './ex5_2.js';


await (async () => {
    console.log('Exercise 1.1:');
    console.log(await runFull("./data/ex1_1_actual.txt"));
})();


await (async () => {
    console.log('Exercise 1.2:');
    console.log(await runFull2("./data/ex1_1_actual.txt"));
})();

await (async () => {
  console.log('Exercise 2.1:');
  const data = await reader_2_1("./data/ex2_1_data.txt");
  let pos = doSteps(data);
  console.log(pos);
  console.log('Exercie 2.2:');
  pos = doRearrangedTrip(data);
  console.log(pos);

})();

await (async () => {
  console.log('Exercise 3.1:');
  const data = await reader_2_1("./data/ex3_1_data.txt");
  const map = readMapString(data);
  console.log(countSquares(map));
  console.log('Exercise 3.2:');
  console.log(getRotatedSquareCount(map));

})();

await (async () => {
  console.log('Exercise 4.1:');
  const data = await reader_2_1("./data/ex4_1_data.txt");
  
  console.log(doList(data));

  console.log('Exercise 4.2:');
  console.log(getInstructionCount(removeNewLines(data)));

})();

await (async () => {
  console.log('Exercise 5.1:');
  const data = await reader_2_1("./data/ex5_1_data.txt");
  
  console.log(getKeySetTotal(data));

  console.log('Exercise 5.2:');

  console.log(doSet(data, 9999));
   

})(); 