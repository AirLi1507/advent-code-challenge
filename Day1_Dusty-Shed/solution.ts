import Bun from "bun";

let arr: number[]
let count: { num: number, count: number }[] = []

Bun.file("./input").text()
  .then((d: string) => {
    arr = d.trim().split("\n").map(el => parseInt(el)).sort()
    let i: number = 0
    count[0] = { num: arr[0], count: 0 }
    while (arr.length > 0) {
      if (count[i].num === arr[0]) {
        arr = arr.slice(1)
        count[i].count += 1
      } else {
        i += 1
        count.push({ num: arr[0], count: 0 })
      }
    }
    count.sort((a, b) => a.count - b.count)
  })
  .finally(() => {
    console.log(`Most appeared: ${count.slice(0, 3).map(el => el.num)}`)
    console.log(`Least appeared: ${count.slice(-3).map(el => el.num)}`)
    let mostProduct: number = 1
    let leastProduct: number = 1
    for (const el of count.slice(0, 3)) mostProduct *= parseInt(el.num)
    for (const el of count.slice(-3)) leastProduct *= parseInt(el.num)
    console.log(`Product of the 3 most appeared numbers: ${mostProduct}`)
    console.log(`Product of the 3 least appeared numbers: ${leastProduct}`)
  })
