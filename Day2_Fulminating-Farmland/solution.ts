const waypoints: string = "roygbv"
let instruction: number[] = []

const distanceFromTo = (current: number, destination: number): number => 6 - (6 - destination + current) % 6

Bun.file("./input").text()
  // Parse the input
  .then((d: string): void => {
    instruction = d.trim().split("").map((i: string) => waypoints.indexOf(i))
    if (instruction.length < 0) throw new Error("Error loading the puzzle input. Make sure you have the input within the same directory.")
  })
  // Error handling
  .catch((r: Error): void => {
    console.error(r.message)
    process.exit(66)
  })
  .finally((): void => {
    // Solution Q1
    console.log(`Instruction: ${instruction}`)

    let current: number = 0
    let distance: number = 0

    for (let i: number = 0; i < instruction.length; i++) {
      distance += distanceFromTo(current, instruction[i])
      current = instruction[i]
    }

    console.log(`Shortest distance: ${distance}`)

    // Solution Q2

    current = 0
    distance = 0

    let sorted: number[] = instruction.toSorted((a, b) => (b || 6) - (a || 6))

    for (let i: number = 0; i < sorted.length; i++) {
      distance += distanceFromTo(current, sorted[i])
      current = sorted[i]
    }

    console.log(`Longest distance: ${distance}`)
  })
