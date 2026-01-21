import type { IQuestion } from "../models/question";

// data/quizQuestions.js - Вопросы теста
export const questions: Partial<IQuestion>[] = [
  {
    id: 1,
    text: "Какой стиль у вашей свадьбы?",
    answers: [
      {
        text: "Классическая и торжественная",
        points: { ball_grown: 2, long_sleeve: 1 },
      },
      { text: "Романтичная и нежная", points: { off_shoulder: 2, a_line: 1 } },
      { text: "Современная и минималистичная", points: { sheath: 2, slit: 1 } },
      { text: "Бохо или винтажная", points: { corset: 2, asymmetric: 1 } },
    ],
  },
  {
    id: 2,
    text: "Где будет проходить церемония?",
    answers: [
      {
        text: "Ресторан или банкетный зал",
        points: { ball_grown: 1, long_sleeve: 1 },
      },
      {
        text: "Природа или загородная локация",
        points: { a_line: 1, off_shoulder: 1 },
      },
      { text: "Пляж или летняя терраса", points: { short: 2, slit: 1 } },
      {
        text: "Церковь или историческое здание",
        points: { ball_grown: 1, long_sleeve: 2 },
      },
    ],
  },
  {
    id: 3,
    text: "В какое время года состоится свадьба?",
    answers: [
      { text: "Весна", points: { a_line: 1, off_shoulder: 1 } },
      { text: "Лето", points: { short: 1, slit: 1 } },
      { text: "Осень", points: { long_sleeve: 1, sheath: 1 } },
      { text: "Зима", points: { long_sleeve: 2, ball_grown: 1 } },
    ],
  },
  {
    id: 4,
    text: "Какой у вас тип фигуры?",
    answers: [
      { text: "Песочные часы", points: { mermaid: 2, sheath: 1 } },
      { text: "Прямоугольник", points: { a_line: 2, ball_grown: 1 } },
      { text: "Груша", points: { a_line: 2, off_shoulder: 1 } },
      { text: "Яблоко", points: { a_line: 2, empire: 1 } },
      { text: "Треугольник", points: { ball_grown: 2, a_line: 1 } },
    ],
  },
  {
    id: 5,
    text: "Какой силуэт вам больше нравится?",
    answers: [
      { text: "Облегающий", points: { mermaid: 2, sheath: 1 } },
      { text: "Расклешенный", points: { a_line: 2, ball_grown: 1 } },
      { text: "Прямой", points: { sheath: 2, column: 1 } },
      { text: "Пышный", points: { ball_grown: 2, a_line: 1 } },
    ],
  },
  {
    id: 6,
    text: "Насколько пышной должна быть юбка?",
    answers: [
      { text: "Совсем не пышная", points: { sheath: 2, column: 1 } },
      { text: "Слегка расклешенная", points: { a_line: 2, trumpet: 1 } },
      { text: "Умеренно пышная", points: { ball_grown: 1, a_line: 2 } },
      { text: "Очень пышная", points: { ball_grown: 2, a_line: 1 } },
    ],
  },
  {
    id: 7,
    text: "Какой вырез вам комфортнее?",
    answers: [
      {
        text: "Лодочка или высокий ворот",
        points: { long_sleeve: 1, ball_grown: 1 },
      },
      { text: "Сердечко или квадратный", points: { ball_grown: 1, a_line: 1 } },
      { text: "V-образный", points: { mermaid: 1, sheath: 1 } },
      { text: "Без бретелей", points: { mermaid: 1, ball_grown: 1 } },
      { text: "Асимметричный", points: { asymmetric: 2, off_shoulder: 1 } },
    ],
  },
  {
    id: 8,
    text: "Какие рукава вы предпочитаете?",
    answers: [
      { text: "Без рукавов", points: { mermaid: 1, ball_grown: 1 } },
      { text: "Тонкие бретели", points: { a_line: 1, sheath: 1 } },
      { text: "Короткие рукава", points: { off_shoulder: 1, a_line: 1 } },
      { text: "Рукава 3/4", points: { long_sleeve: 1, vintage: 1 } },
      { text: "Длинные рукава", points: { long_sleeve: 2, corset: 1 } },
    ],
  },
  {
    id: 9,
    text: "Какой должна быть спина платья?",
    answers: [
      { text: "Закрытая", points: { long_sleeve: 1, sheath: 1 } },
      { text: "С небольшим вырезом", points: { a_line: 1, ball_grown: 1 } },
      { text: "С глубоким вырезом", points: { mermaid: 1, corset: 1 } },
      { text: "С шнуровкой", points: { corset: 2, vintage: 1 } },
      { text: "Ажурная или кружевная", points: { off_shoulder: 1, corset: 1 } },
    ],
  },
  {
    id: 10,
    text: "Какой длины шлейф вы хотите?",
    answers: [
      { text: "Без шлейфа", points: { short: 2, sheath: 1 } },
      { text: "Короткий шлейф", points: { a_line: 1, off_shoulder: 1 } },
      { text: "Средней длины", points: { ball_grown: 1, mermaid: 1 } },
      {
        text: "Длинный драматичный шлейф",
        points: { ball_grown: 2, mermaid: 1 },
      },
    ],
  },
  {
    id: 11,
    text: "Какая ткань вам нравится больше?",
    answers: [
      { text: "Атлас или сатин", points: { ball_grown: 1, sheath: 1 } },
      { text: "Кружево или гипюр", points: { corset: 1, off_shoulder: 1 } },
      { text: "Шифон или шелк", points: { a_line: 1, sheath: 1 } },
      { text: "Тюль или органза", points: { ball_grown: 2, a_line: 1 } },
      { text: "Парча или жаккард", points: { ball_grown: 1, long_sleeve: 1 } },
    ],
  },
  {
    id: 12,
    text: "Сколько декоративных элементов должно быть на платье?",
    answers: [
      { text: "Минимум, только крой", points: { sheath: 2, minimal: 2 } },
      {
        text: "Немного кружева или вышивки",
        points: { a_line: 1, off_shoulder: 1 },
      },
      {
        text: "Умеренное количество декора",
        points: { ball_grown: 1, mermaid: 1 },
      },
      {
        text: "Много декора: вышивка, стразы, жемчуг",
        points: { ball_grown: 2, corset: 1 },
      },
    ],
  },
  {
    id: 13,
    text: "Какой оттенок белого вам ближе?",
    answers: [
      { text: "Чистый белый", points: { ball_grown: 1, sheath: 1 } },
      { text: "Слоновая кость или шампань", points: { vintage: 2, corset: 1 } },
      {
        text: "Розовый или персиковый подтон",
        points: { off_shoulder: 1, a_line: 1 },
      },
      { text: "Хочу цветные акценты", points: { asymmetric: 2, unique: 2 } },
    ],
  },
  {
    id: 14,
    text: "Какие особые детали важны для вас?",
    answers: [
      { text: "Разрез на юбке", points: { slit: 2, mermaid: 1 } },
      { text: "Драпировка или банты", points: { a_line: 1, ball_grown: 1 } },
      {
        text: "Съемные элементы (пелерина, рукава)",
        points: { convertible: 2, versatile: 2 },
      },
      { text: "Корсет", points: { corset: 2, vintage: 1 } },
      { text: "Ничего из перечисленного", points: { sheath: 1, minimal: 1 } },
    ],
  },
  {
    id: 15,
    text: "Что для вас важнее всего в свадебном платье?",
    answers: [
      { text: "Комфорт и удобство", points: { a_line: 2, sheath: 1 } },
      {
        text: "Впечатляющий внешний вид",
        points: { ball_grown: 2, mermaid: 1 },
      },
      { text: "Подчеркивание фигуры", points: { mermaid: 2, sheath: 1 } },
      { text: "Элегантность и строгость", points: { sheath: 2, column: 1 } },
      {
        text: "Романтичность и нежность",
        points: { off_shoulder: 2, a_line: 1 },
      },
      { text: "Сексуальность и драма", points: { slit: 2, mermaid: 1 } },
      { text: "Уникальность и стиль", points: { asymmetric: 2, unique: 1 } },
      { text: "Винтажный шарм", points: { corset: 2, vintage: 1 } },
      { text: "Практичность", points: { short: 2, convertible: 1 } },
      { text: "Традиционность", points: { long_sleeve: 2, ball_grown: 1 } },
    ],
  },
];
