// Хедер
// В хедере находятся две кнопки.

// Структура страницы
const header = document.createElement('header');
const main = document.createElement('main');
const footer = document.createElement('footer');

// Разметка приложения

// Вставка элементов на страницу
// header.insertAdjacentHTML("afterbegin", "<h1>Memory Game</h1>");
// header.insertAdjacentHTML("beforeend", "<button id='newGame' class='button left-button'>Новая игра</button>");
// header.insertAdjacentHTML("beforeend", "<button id='leadersTable' class='button left-button'>Таблица лидеров</button>");
// main.insertAdjacentHTML("beforeend", "<span>Число ходов</span>");
// main.insertAdjacentHTML("beforeend", "<span>Число найденных пар</span>");
// main.insertAdjacentHTML("afterbegin", "<span>Звук</span>");
// main.insertAdjacentHTML("afterbegin", "<span>Таймер</span>");
// main.insertAdjacentHTML("afterbegin", "<div id=gameField></div>");
// или

// Создание элементов: заголовка 1 в header
const h1 = document.createElement('h1');
h1.className = 'title';
h1.textContent = 'Memory Game';

// Создание элементов в хедере: кнопок «Новая игра» и «Таблица лидеров»
const btnNewGame = document.createElement('button');
btnNewGame.id = 'newGame';
btnNewGame.className = 'button left-button';
btnNewGame.textContent = 'Новая игра';

const btnleadersTable = document.createElement('button');
btnleadersTable.id = 'leadersTable';
btnleadersTable.className = 'button right-button';
btnleadersTable.textContent = 'Таблица лидеров';

// Создание элементов в main: таблица "Игровое поле" 

//TODO циклы массивы forEach c div

const gameField = document.createElement('div');
gameField.id = 'gameField';

const card = [
  { id: "cat", symbol: "🐱" },
  { id: "dog", symbol: "🐶" },
  { id: "fox", symbol: "🦊" },
  { id: "bear", symbol: "🐻" },
  { id: "panda", symbol: "🐼" },
  { id: "frog", symbol: "🐸" },
  { id: "owl", symbol: "🦉" },
  { id: "lion", symbol: "🦁" },
];


gameField.append(card);


// main.append(...cards.map((card) => {
//   const cardElement = document.createElement('div');
//   cardElement.id = card.id;
//   cardElement.symbol = card.symbol;
//   return cardElement;
// }));  

// cards.append( cards.forEach((card) => {
//   card.className = 'card';
//   card.id = 'card';
//   main.append(card);
// }));  




// const tableGameField = document.createElement('table');
// tableGameField.id = 'gameField';
// main.append(tableGameField);

// // tbody
// const tbody = document.createElement('tbody');
// tableGameField.append(tbody);




  // const tr1 = document.createElement('tr');
  //   const tr2 = document.createElement('tr');
  //     const tr3 = document.createElement('tr');
  //       const tr4 = document.createElement('tr');
  // tbody.append(tr1, tr2, tr3, tr4);
  // const td1 = document.createElement('td');
  //   const td2 = document.createElement('td');
  //     const td3 = document.createElement('td');
  //       const td4 = document.createElement('td');
  //         const td5 = document.createElement('td');
  //           const td6 = document.createElement('td');
  //             const td7 = document.createElement('td');
  //               const td8 = document.createElement('td');
  //                 const td9 = document.createElement('td');
  //                   const td10 = document.createElement('td');
  //                     const td11 = document.createElement('td');
  //                       const td12 = document.createElement('td');
  //                         const td13 = document.createElement('td');
  //                           const td14 = document.createElement('td');
  //                             const td15 = document.createElement('td');
  //                               const td16 = document.createElement('td');

  // tr1.append(td1, td2, td3, td4);
  // tr2.append(td5, td6, td7, td8);
  // tr3.append(td9, td10, td11, td12);
  // tr4.append(td13, td14, td15, td16);



// Создание элементов в main: счетчик ходов и счетчик найденных пар
const counterOfMoves = document.createElement('div');
const counterFoundPairs = document.createElement('div');
counterOfMoves.id = 'numberOfMoves';
counterFoundPairs.id = 'foundPairs';
counterOfMoves.textContent = 'Число ходов';
counterFoundPairs.textContent = 'Число найденных пар';


// Вставка элементов на страницу
header.append(h1, btnNewGame, btnleadersTable);
main.append(gameField, counterFoundPairs, counterOfMoves);





// main.insertAdjacentHTML("beforeend", "<span>Число найденных пар</span>");
// main.insertAdjacentHTML("afterbegin", "<span>Звук</span>");
// main.insertAdjacentHTML("afterbegin", "<span>Таймер</span>");
// main.insertAdjacentHTML("afterbegin", "<div id=gameField></div>");

// Вставка элементов на страницу
document.body.append(header, main, footer);

//TODO - проверитьв консоли порядок расположения элементов



// Эти методы могут вставлять несколько узлов и текстовых фрагментов за один вызов.
// node.before(...nodes or strings) –- вставляет узлы или строки до node,
// node.after(...nodes or strings) –- вставляет узлы или строки после node,
//  div.before('<p>Привет</p>', document.createElement('hr'));
// node.append(...nodes or strings) – добавляет узлы или строки в конец node,
// node.prepend(...nodes or strings) – вставляет узлы или строки в начало node,
// elem.insertAdjacentHTML('where', html)
  // "beforebegin" – вставить html непосредственно перед elem,
  // "afterbegin" – вставить html в начало elem,
  // "beforeend" – вставить html в конец elem,
  // "afterend" – вставить html непосредственно после elem.
