export type TextStats = {
  characters: number
  charactersNoSpaces: number
  words: number
  lines: number
}

const passportMap: Record<string, string> = {
  А: 'A',
  Б: 'B',
  В: 'V',
  Г: 'G',
  Д: 'D',
  Е: 'E',
  Ё: 'E',
  Ж: 'ZH',
  З: 'Z',
  И: 'I',
  Й: 'I',
  К: 'K',
  Л: 'L',
  М: 'M',
  Н: 'N',
  О: 'O',
  П: 'P',
  Р: 'R',
  С: 'S',
  Т: 'T',
  У: 'U',
  Ф: 'F',
  Х: 'KH',
  Ц: 'TC',
  Ч: 'CH',
  Ш: 'SH',
  Щ: 'SHCH',
  Ъ: '',
  Ы: 'Y',
  Ь: '',
  Э: 'E',
  Ю: 'IU',
  Я: 'IA',
}

const reverseMapEntries = [
  ['SHCH', 'Щ'],
  ['ZH', 'Ж'],
  ['KH', 'Х'],
  ['TC', 'Ц'],
  ['CH', 'Ч'],
  ['SH', 'Ш'],
  ['IU', 'Ю'],
  ['IA', 'Я'],
  ['A', 'А'],
  ['B', 'Б'],
  ['V', 'В'],
  ['G', 'Г'],
  ['D', 'Д'],
  ['E', 'Е'],
  ['Z', 'З'],
  ['I', 'И'],
  ['K', 'К'],
  ['L', 'Л'],
  ['M', 'М'],
  ['N', 'Н'],
  ['O', 'О'],
  ['P', 'П'],
  ['R', 'Р'],
  ['S', 'С'],
  ['T', 'Т'],
  ['U', 'У'],
  ['F', 'Ф'],
  ['Y', 'Ы'],
] as const

export const toUpperCase = (text: string): string => text.toUpperCase()

export const toLowerCase = (text: string): string => text.toLowerCase()

export const toTitleCase = (text: string): string =>
  text.replace(
    /[^\s\-–—]+/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
  )

export const removeExtraSpaces = (text: string): string =>
  text
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim()

export const cyrillicToLatin = (text: string): string =>
  Array.from(text)
    .map((char) => {
      const upperChar = char.toUpperCase()
      const mapped = passportMap[upperChar]
      if (mapped === undefined) {
        return char
      }
      return char === upperChar ? mapped : mapped.toLowerCase()
    })
    .join('')

const applySourceCase = (chunk: string, cyrillic: string): string => {
  if (chunk === chunk.toUpperCase()) {
    return cyrillic
  }
  if (chunk === chunk.toLowerCase()) {
    return cyrillic.toLowerCase()
  }
  return cyrillic.charAt(0) + cyrillic.slice(1).toLowerCase()
}

export const latinToCyrillic = (text: string): string => {
  let result = ''
  let index = 0

  while (index < text.length) {
    let matched = false

    for (const [latin, cyrillic] of reverseMapEntries) {
      const segment = text.slice(index, index + latin.length)
      if (segment.toUpperCase() === latin) {
        result += applySourceCase(segment, cyrillic)
        index += latin.length
        matched = true
        break
      }
    }

    if (!matched) {
      result += text[index]
      index += 1
    }
  }

  return result
}

export const getTextStats = (text: string): TextStats => {
  const characters = text.length
  const charactersNoSpaces = text.replace(/\s/g, '').length
  const words = (text.trim().match(/[^\s]+/g) ?? []).length
  const lines = text.length === 0 ? 0 : text.split(/\r?\n/).length

  return { characters, charactersNoSpaces, words, lines }
}
