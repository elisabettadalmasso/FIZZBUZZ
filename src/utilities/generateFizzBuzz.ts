export function generateFizzBuzz(): string[] {
  let results : string[] = []
  for (let i = 1; i<= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
     results = [...results, 'FizzBuzz']
    } else if (i % 3 === 0) {
      results = [...results, 'Fizz' ]
    } else if ( i % 5 === 0) {
      results = [...results, 'Buzz']
    } else {
      results = [...results, String(i)]
    }
  }
  return results
}