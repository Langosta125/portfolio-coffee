export const initialTodos = [
  { id: 1, text: "Перевірити зерно еспресо на кавомолці", done: true, minutes: 10 },
  { id: 2, text: "Зробити замовлення вівсяного та мигдального молока", done: true, minutes: 20 },
  { id: 3, text: "Провести декальцинацію кавомашини та очищення груп", done: false, minutes: 45 },
  { id: 4, text: "Підготувати сезонне меню пряного лате до відкриття", done: false, minutes: 35 },
  { id: 5, text: "Поповнити запас стаканчиків і кришок на барі", done: false, minutes: 15 },
  { id: 6, text: "Протерти вітрину десертів та перевірити цінники", done: false, minutes: 12 }
];

export const FILTERS = [
  { id: "all", label: "Усі" },
  { id: "active", label: "Активні" },
  { id: "done", label: "Виконані" }
];