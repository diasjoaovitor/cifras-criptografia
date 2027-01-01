// A chave se repete até cobrir toda a sentença
const shiftSentence = (sentence, key, direction) => {
  const offsets = [...onlyLetters(key)].map(getLetterPosition)

  return [...onlyLetters(sentence)]
    .map((letter, index) =>
      shiftLetter(letter, direction * offsets[index % offsets.length])
    )
    .join('')
}

const encrypt = (sentence, key) => shiftSentence(sentence, key, 1)

const decrypt = (sentence, key) => shiftSentence(sentence, key, -1)

setupCipherForm({ encrypt, decrypt })
