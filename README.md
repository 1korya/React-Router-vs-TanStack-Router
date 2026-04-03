# ⚡ React Router vs TanStack Router

Сравнительная реализация маршрутизации в React-приложении интернет-магазина двумя библиотеками.

## 📁 Структура репозитория

```
/
├── project-react-router/       # Навигация через React Router v6
└── project-tanstack-router/    # Навигация через TanStack Router v1
```

---

## 🗂️ Страницы

| Путь        | Страница              |
|-------------|-----------------------|
| `/`         | Home — Главная        |
| `/about`    | About — О компании    |
| `/products` | Products — Товары     |
| `/contacts` | Contacts — Контакты   |
| `/profile`  | Profile — Кабинет     |

---

## 🚀 Запуск проектов

### project-react-router

```bash
cd project-react-router
npm install
npm run dev
```

Открыть: http://localhost:5173

### project-tanstack-router

```bash
cd project-tanstack-router
npm install
npm run dev
```

Открыть: http://localhost:5173

---

## 🛠️ Стек

| Технология | Назначение |
|------------|------------|
| React 18 | UI-фреймворк |
| Vite | Сборщик |
| Material UI (MUI) | Компоненты интерфейса |
| react-router-dom v6 | Маршрутизация (проект 1) |
| @tanstack/react-router v1 | Маршрутизация (проект 2) |
| Framer Motion | Анимации (проект 2) |

---

## 🔄 Сравнительный анализ

### Простота настройки

**React Router** проще в начале: достаточно обернуть приложение в `<BrowserRouter>` и объявить `<Routes>/<Route>` прямо в JSX — всё интуитивно и похоже на HTML.

**TanStack Router** требует больше кода для старта: нужно явно создавать объекты маршрутов (`createRoute`, `createRootRoute`), собирать дерево (`addChildren`) и передавать `router` в `<RouterProvider>`. Порог входа выше.

**Умничка: React Router** ✅

---

### Удобство использования

**React Router** удобен для большинства задач: `useNavigate`, `useParams`, `<Link>`, `<NavLink>` — всё знакомо и хорошо задокументировано.

**TanStack Router** предоставляет мощные встроенные возможности: типобезопасные `search params`, встроенные `loaders`, `pendingComponent`, `errorComponent` прямо в объекте маршрута — без дополнительных обёрток. Для больших приложений это удобнее.

**Умничка для крупных проектов: TanStack Router** ✅

---

### Качество TypeScript-поддержки

**React Router** имеет базовую поддержку TypeScript: типы есть, но параметры маршрутов (`useParams`) возвращают `string | undefined` без вывода конкретных ключей из пути — нужно типизировать вручную.

**TanStack Router** — лидер в этой категории. Все маршруты, параметры (`params`), поисковые параметры (`search`) и loader-данные полностью типизированы и выводятся автоматически.

**Умничка: TanStack Router** ✅ (значительное превосходство)

---

### Вывод

Для **учебных проектов и небольших SPA** — **React Router**: проще, быстрее настраивается, огромное сообщество.

Для **production-приложений среднего и крупного размера** на TypeScript — **TanStack Router**: строгая типизация устраняет целый класс runtime-ошибок, встроенные loaders упрощают архитектуру. Начальная сложность настройки оправдывается уже на третьей-четвёртой странице.

---

## 🔗 Полезные ссылки

- [Документация React Router](https://reactrouter.com/en/main)
- [Документация TanStack Router](https://tanstack.com/router/latest)
- [Документация MUI](https://mui.com/)
- [Документация Framer Motion](https://www.framer.com/motion/)
```

---
