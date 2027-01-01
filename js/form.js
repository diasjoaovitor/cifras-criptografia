// Liga o formulário da página às funções da cifra
const setupCipherForm = ({ encrypt, decrypt }) => {
  const form = document.querySelector('#cipher-form')
  const { sentence, key, result } = form.elements

  const validateKey = () => {
    const isValid = onlyLetters(key.value) !== ''

    key.setCustomValidity(isValid ? '' : 'Informe uma chave com letras.')
  }

  if (key) {
    validateKey()
    key.addEventListener('input', validateKey)
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const transform = event.submitter?.value === 'decrypt' ? decrypt : encrypt

    result.value = transform(sentence.value, key?.value)
  })
}
