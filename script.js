// Структура страницы
const header = document.createElement('header');
const main = document.createElement('main');
const footer = document.createElement('footer');

// Разметка приложения
// -- Header
// ---- Создание элементов: заголовка 1 в header
const h1 = document.createElement('h1');
h1.className = 'title';
h1.textContent = 'Memory Game';

// ---- Создание элементов в хедере: кнопок «Новая игра» и «Таблица лидеров»
const btnNewGame = document.createElement('button');
btnNewGame.id = 'newGame';
btnNewGame.className = 'button left-button';
btnNewGame.textContent = 'Новая игра';

const btnleadersTable = document.createElement('button');
btnleadersTable.id = 'leadersTable';
btnleadersTable.className = 'button right-button';
btnleadersTable.textContent = 'Таблица лидеров';

// Main
// -- Game Field
// ---- Создание элементов в main: таблица "Игровое поле" 
const gameField = document.createElement('div');
gameField.id = 'gameField';

// ---- Game cards
const symbols = [
  { id: "cat", symbol: "🐱" },
  { id: "dog", symbol: "🐶" },
  { id: "fox", symbol: "🦊" },
  { id: "bear", symbol: "🐻" },
  { id: "panda", symbol: "🐼" },
  { id: "frog", symbol: "🐸" },
  { id: "owl", symbol: "🦉" },
  { id: "lion", symbol: "🦁" },
];

const cards = symbols.concat(...symbols);

gameField.append(...cards.map((card) => {
  const cardElement = document.createElement('div');
  cardElement.id = card.id;
  cardElement.symbol = card.symbol;
  cardElement.textContent = card.symbol;
  return cardElement;
}));  

// ---- Перемешивание карточек

// -- Игровая логика 
// ---- открытие карточек

// ---- Обработка совпадений и несовпадений

// -- Счётчики ходов и пар
// ---- Создание элементов в main: счетчик ходов и счетчик найденных пар
const counterOfMoves = document.createElement('div');
const counterFoundPairs = document.createElement('div');
counterOfMoves.id = 'numberOfMoves';
counterFoundPairs.id = 'foundPairs';
counterOfMoves.textContent = 'Число ходов';
counterFoundPairs.textContent = 'Число найденных пар';

// -- Модальные окна (победа и таблица лидеров)

// -- Таблица лидеров и localStorage

// -- Кнопка «Новая игра» — полный сброс

// -- Доступность и финальная проверка


// Вставка элементов на страницу
header.append(h1, btnNewGame, btnleadersTable);
main.append(gameField, counterFoundPairs, counterOfMoves);
document.body.append(header, main, footer);

// Стили


