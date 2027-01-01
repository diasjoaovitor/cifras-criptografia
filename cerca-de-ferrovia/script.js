const encrypt = (sentence) => {
  const characters = [...normalizeText(sentence)]
  const firstRail = characters.filter((_, index) => index % 2 === 0)
  const secondRail = characters.filter((_, index) => index % 2 !== 0)

  return [...firstRail, ...secondRail].join('')
}

const decrypt = (sentence) => {
  const characters = [...normalizeText(sentence)]
  const middle = Math.ceil(characters.length / 2)
  const firstRail = characters.slice(0, middle)
  const secondRail = characters.slice(middle)

  return firstRail
    .map((character, index) => character + (secondRail[index] ?? ''))
    .join('')
}

setupCipherForm({ encrypt, decrypt })
