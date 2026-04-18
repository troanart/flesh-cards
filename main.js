"use strict";

const refs = {
  elements: {
    currentQue: document.querySelector("#current"),
    percent: document.querySelector("#percent"),
    total: document.querySelector("#total"),
    question: document.querySelector("#question"),
    answer: document.querySelector("#answer"),
    progress: document.querySelector("#progress"),
    track: document.querySelector("#track"),
    queCard: document.querySelector(".que-card"),
  },
  actions: {
    prev: document.querySelector("#prev"),
    showAnswer: document.querySelector("#showAnswer"),
    next: document.querySelector("#next"),
  },
};

const cards = [
  {
    question: "Что такое HTML?",
    answer: "Язык разметки для создания структуры веб-страниц.",
  },
  {
    question: "Для чего используется CSS?",
    answer: "Для задания стилей и оформления элементов на веб-странице.",
  },
  {
    question: "Что означает аббревиатура JS?",
    answer:
      "JavaScript — язык программирования для интерактивности в браузере.",
  },
  {
    question: "Что такое переменная?",
    answer: "Именованная область памяти для хранения данных.",
  },
  {
    question: "Что такое функция?",
    answer: "Блок кода, который выполняет задачу и может возвращать результат.",
  },
  {
    question: "Что такое массив?",
    answer: "Структура данных для хранения упорядоченного набора элементов.",
  },
  {
    question: "Что значит `console.log()`?",
    answer: "Функция для вывода данных в консоль браузера.",
  },
  {
    question: "Что такое условный оператор?",
    answer: "Конструкция, которая выполняет код в зависимости от условия.",
  },
  {
    question: "Что такое цикл?",
    answer: "Конструкция для повторного выполнения блока кода.",
  },
  {
    question: "Что такое объект в JavaScript?",
    answer: "Коллекция свойств, где значения могут быть любого типа.",
  },
  {
    question: "Что такое DOM?",
    answer: "Объектная модель документа для доступа к элементам веб-страницы.",
  },
  {
    question: "Что такое событие в браузере?",
    answer: "Действие пользователя или системы, на которое можно подписаться.",
  },
];

refs.elements.total.textContent = cards.length;

refs.elements.progress.style.width = "0%";



const showAnswer = () => {
 
    refs.elements.question.classList.toggle("show-answer");
    refs.elements.answer.classList.toggle("show-que");
  
};




refs.actions.showAnswer.addEventListener("click", showAnswer);




