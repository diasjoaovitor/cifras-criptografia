# Cifras de Criptografia

Páginas que criptografam e descriptografam textos com três cifras clássicas.

**[Acesse o site](https://diasjoaovitor.github.io/cifras-criptografia/)**

<p align="center">
  <img src=".github/screenshot.png" alt="Página da Cifra de Vigenère com uma sentença criptografada" width="700">
</p>

## Cifras

| Cifra                                            | Como funciona                                                              | Exemplo                            |
| ------------------------------------------------ | -------------------------------------------------------------------------- | ---------------------------------- |
| [Cerca de Ferrovia](cerca-de-ferrovia/script.js) | Transposição: alterna as letras entre duas linhas e junta uma após a outra | `ATACAR` → `AAATCR`                |
| [César](cifra-de-cesar/script.js)                | Substituição: avança cada letra três posições no alfabeto                  | `ATACAR` → `DWDFDU`                |
| [Vigenère](cifra-vigenere/script.js)             | Substituição: avança cada letra de acordo com as letras de uma chave       | `ATACAR` → `CAAXET`, chave `CHAVE` |

Antes de aplicar a cifra, o texto é convertido para letras maiúsculas, sem acentos, espaços ou pontuação. Os números são mantidos apenas na Cerca de Ferrovia, porque as outras duas só trabalham com letras.

Essas cifras têm valor didático e não devem ser usadas para proteger informações.

## Tecnologias

- HTML
- CSS
- JavaScript

## Como rodar o projeto

Não é preciso instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/diasjoaovitor/cifras-criptografia.git
```

## Estrutura

```text
├── index.html           # Página inicial, com os links das cifras
├── css/style.css        # Estilos e cores de cada cifra
├── js/text.js           # Tratamento do texto e deslocamento das letras
├── js/form.js           # Comportamento do formulário
├── cerca-de-ferrovia/   # Página e algoritmo de cada cifra
├── cifra-de-cesar/
└── cifra-vigenere/
```
