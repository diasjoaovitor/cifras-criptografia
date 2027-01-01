const OFFSET = 3

const shiftSentence = (sentence, offset) =>
  [...onlyLetters(sentence)]
    .map((letter) => shiftLetter(letter, offset))
    .join('')

const encrypt = (sentence) => shiftSentence(sentence, OFFSET)

const decrypt = (sentence) => shiftSentence(sentence, -OFFSET)

setupCipherForm({ encrypt, decrypt })
