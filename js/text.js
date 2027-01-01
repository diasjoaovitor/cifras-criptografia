const ALPHABET_SIZE = 26
const FIRST_LETTER_CODE = 'A'.charCodeAt(0)

// Deixa apenas letras maiúsculas sem acento e números
const normalizeText = (text) =>
  text
    .toUpperCase()
    .normalize('NFD')
    .replace(/[^A-Z0-9]/g, '')

const onlyLetters = (text) => normalizeText(text).replace(/[0-9]/g, '')

const getLetterPosition = (letter) => letter.charCodeAt(0) - FIRST_LETTER_CODE

// O segundo resto mantém a posição no alfabeto quando o deslocamento é negativo
const shiftLetter = (letter, offset) => {
  const position = (getLetterPosition(letter) + offset) % ALPHABET_SIZE

  return String.fromCharCode(
    ((position + ALPHABET_SIZE) % ALPHABET_SIZE) + FIRST_LETTER_CODE
  )
}
