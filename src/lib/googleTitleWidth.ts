// Largura do título no resultado do Google, em px. A fonte do resultado é Google Sans 22 px, e a largura de
// cada caractere foi medida no próprio resultado em 02/12/2026: um span com a fonte, o tamanho e o peso do h3,
// o caractere repetido 40 vezes e a largura dividida por 40. A soma fica acima do que o navegador desenha,
// nunca abaixo (de 0 a 9 px nos títulos conferidos na tela).
//
// Até 600 px o título apareceu inteiro; acima disso o Google corta com reticências, corta no dois-pontos ou
// troca o título pelo H1. Quem escreve mira 590 px; o build barra acima de 600.
//
// Sem imports: o módulo roda no servidor e nos scripts em tsx. Letra nova de um idioma vai na tabela, medida
// do mesmo jeito (docs/NOVO-IDIOMA.md).

/** A régua de quem escreve, e a do nome do site: o nome só entra quando o conjunto cabe nela. */
export const GOOGLE_TITLE_TARGET_PX = 590;
/** O limite do build (validate:content). */
export const GOOGLE_TITLE_MAX_PX = 600;
/** Caractere fora da tabela: 1 em, a largura de um ideograma ou de um emoji. */
export const UNKNOWN_CHAR_PX = 22;

const CHAR_WIDTHS: Record<string, number> = {
  // medidos nos títulos em português (102)
  "0": 14.19, "1": 8.36, "2": 11.572, "3": 11.77, "4": 13.046, "5": 12.386, "6": 12.254, "7": 11.638, "8": 12.122, "9": 12.254,
  "A": 14.74, "B": 13.332, "C": 15.959, "D": 15.466, "E": 12.122, "F": 11.682, "G": 17.358, "H": 15.356, "I": 5.39, "J": 11.231,
  "K": 13.772, "L": 11.198, "M": 19.052, "N": 15.576, "O": 17.914, "P": 12.672, "Q": 17.914, "R": 12.892, "S": 12.364, "T": 11.836,
  "U": 14.366, "V": 13.882, "W": 20.768, "X": 13.882, "Y": 13.09, "Z": 12.584, "a": 11.575, "b": 13.137, "c": 11.905, "d": 13.137,
  "e": 12.493, "f": 7.909, "g": 13.027, "h": 12.408, "i": 4.972, "j": 5.401, "k": 11.11, "l": 4.642, "m": 19.25, "n": 12.342,
  "o": 13.112, "p": 12.942, "q": 13.049, "r": 8.25, "s": 10.406, "t": 7.945, "u": 12.342, "v": 11.308, "w": 17.094, "x": 10.714,
  "y": 11.352, "z": 10.714, " ": 5.104, ":": 5.236, ";": 5.412, ",": 5.236, ".": 5.236, "!": 5.236, "?": 11.088, "%": 18.216,
  "+": 12.276, "-": 9.702, "/": 6.171, "(": 7.106, ")": 7.106, "'": 3.96, "’": 4.928, "|": 5.214, "•": 8.382, "$": 11.924,
  "&": 13.816, "ª": 10.428, "º": 11.33, "á": 11.575, "à": 11.575, "â": 11.575, "ã": 11.575, "é": 12.493, "ê": 12.493, "í": 4.994,
  "ó": 13.112, "ô": 13.112, "õ": 13.112, "ú": 12.342, "ç": 11.905, "Á": 14.74, "É": 12.122, "Í": 5.39, "Ó": 17.914, "Ú": 14.366,
  "Ç": 15.959, "…": 15.356,
  // faltavam nos títulos de en, es, fr, de e it, e nos títulos em pt com [2026] (15)
  "ù": 12.342, "ü": 12.342, "è": 12.493, "ö": 13.112, "ä": 11.575, "ß": 12.562, "ñ": 12.342, "û": 12.342, "Ö": 17.914, "¿": 11.088,
  "€": 13.992, "[": 6.996, "]": 6.996, "\u00a0": 5.104, "\u202f": 2.552,
  // ainda sem uso em título: letras dos seis idiomas e sinais comuns (67)
  "À": 14.74, "Â": 14.74, "Ã": 14.74, "Ê": 12.122, "Ô": 17.914, "Õ": 17.914, "È": 12.122, "Ì": 5.39, "Ò": 17.914, "Ù": 14.366,
  "Ä": 14.74, "Ü": 14.366, "Ñ": 15.576, "Ë": 12.122, "Î": 6.034, "Ï": 6.034, "Û": 14.366, "Œ": 25.201, "Æ": 21.12, "ẞ": 15.458,
  "ì": 4.994, "ò": 13.112, "î": 5.852, "ï": 5.83, "ë": 12.493, "ÿ": 11.352, "œ": 22.173, "æ": 20.325, "¡": 5.236, "\"": 7.106,
  "#": 14.102, "*": 9.394, "<": 10.934, "=": 12.496, ">": 10.934, "@": 19.448, "\\": 6.171, "^": 10.23, "_": 10.472, "`": 8.734,
  "{": 6.886, "}": 6.886, "~": 11.792, "–": 13.2, "—": 19.8, "‘": 4.928, "“": 9.086, "”": 8.69, "„": 8.646, "«": 12.056,
  "»": 12.056, "‹": 7.656, "›": 7.656, "·": 5.236, "°": 7.128, "®": 11.66, "©": 11.66, "™": 10.978, "×": 12.012, "²": 6.6,
  "³": 7.04, "½": 17.028, "£": 11.55, "№": 23.601, "\u2009": 3.036, "\u2011": 7.326, "\u2010": 7.326,
};

export interface GoogleTitleWidth {
  /** Largura arredondada para inteiro; toda comparação usa este número. */
  px: number;
  /** Caracteres fora da tabela, contados com UNKNOWN_CHAR_PX, sem repetição. */
  unknown: string[];
}

export function measureGoogleTitle(text: string): GoogleTitleWidth {
  let total = 0;
  const unknown = new Set<string>();
  // O NFC junta letra e acento combinante ("e" + U+0301 vale "é"), e o for…of anda por caractere, não por
  // unidade UTF-16: um emoji fora do plano básico conta uma vez só.
  for (const char of text.normalize('NFC')) {
    const width = CHAR_WIDTHS[char];
    if (width === undefined) {
      total += UNKNOWN_CHAR_PX;
      unknown.add(char);
    } else {
      total += width;
    }
  }
  return { px: Math.round(total), unknown: [...unknown] };
}
