import type { ToolId } from "./integrations";

/*
 * Illustrative automation scenarios: what RTP can build, not descriptions of
 * completed client projects.
 */
export type Scenario = {
  id: string;
  title: string;
  from: ToolId[];
  to: ToolId[];
  steps: string[];
  result: string;
};

export const scenarios: Scenario[] = [
  {
    id: "leads",
    title: "Від заявки до продажу",
    from: ["instagram", "site", "telegram"],
    to: ["hubspot", "telegram"],
    steps: ["Нова заявка", "Перевірка дублів і контактів", "Картка в CRM", "Призначення менеджера", "Сповіщення в Telegram"],
    result: "Жодна заявка не губиться, а менеджер бачить її з усім контекстом.",
  },
  {
    id: "orders",
    title: "Від замовлення до доставки",
    from: ["shopify", "prom", "woocommerce"],
    to: ["novaposhta", "sheets"],
    steps: ["Нове замовлення", "Підтвердження оплати", "Оновлення залишків", "Створення ТТН", "Номер відправлення клієнту"],
    result: "Замовлення проходить від оплати до відправлення без ручного копіювання.",
  },
  {
    id: "documents",
    title: "Від документа до звіту",
    from: ["gmail", "drive"],
    to: ["sheets", "telegram"],
    steps: ["Документ на пошті", "AI розпізнає дані", "Перевірка за правилами", "Запис у таблицю чи облік", "Готовий звіт"],
    result: "Рахунки й накладні перетворюються на структуровані дані та звіти.",
  },
  {
    id: "team",
    title: "Від повідомлення до виконаного завдання",
    from: ["telegram", "slack"],
    to: ["trello", "calendar"],
    steps: ["Повідомлення в чаті", "AI виділяє задачу", "Відповідальний і строк", "Нагадування", "Статус «виконано»"],
    result: "Домовленості з чатів стають задачами, які не забуваються.",
  },
];
