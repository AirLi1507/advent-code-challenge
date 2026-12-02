import Bun from "bun";

let arr: string[]
let found: { num: string, count: number }[] = []

Bun.file("./input").text()
  .then((d: string) => {
    arr = d.trim().split("\n").sort()
    let i: number = 0
    found[0] = { num: arr[0] ?? "", count: 0 }
    while (arr.length > 0) {
      if (found[i].num === arr[0]) {
        arr = arr.slice(1)
        found[i].count += 1
      } else {
        i += 1
        found.push({ num: arr[0], count: 0 })
      }
    }
    found.sort((a, b) => a.count - b.count)
  })
  .finally(() => {
    console.log("Most appeared:")
    console.log(found.slice(0, 3))
    console.log("Least appeared:")
    console.log(found.slice(-3))
  })
