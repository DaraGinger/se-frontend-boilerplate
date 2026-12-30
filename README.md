# Лабораторна робота №8–9. Full-stack інтеграція

## Функціонал

Веб-застосунок для обліку будівельних робіт, підключений до REST API на Express + TypeORM + PostgreSQL. Для трьох сутностей реалізовано повний CRUD: список, створення, редагування та видалення.

| Сутність | Сторінки | API |
|---|---|---|
| Види робіт | `/work-types`, `/work-types/new`, `/work-types/$workTypeId` | `/work-types` |
| Працівники | `/workers`, `/workers/new`, `/workers/$workerId` | `/workers` |
| Виконані роботи | `/completed-works`, `/completed-works/new`, `/completed-works/$completedWorkId` | `/completed-works` |


## Запуск

1. У папці бекенду: запустити Docker Desktop, потім `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db_postgres` і `npm run dev`.
2. Отримати JWT запитом `POST http://localhost:4000/v1/auth/login` від імені адміністратора.
3. У корені фронтенду створити `.env.local` з рядком `VITE_API_AUTH_TOKEN="<токен без слова Bearer>"`. Адреса API (`VITE_API_BASE_URL`) вже задана в `.env`.
4. `pnpm install`, потім `pnpm dev`.

## Ключові фрагменти коду

### Клієнт Axios — `src/lib/axios.ts`

```ts
const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

const token = import.meta.env.VITE_API_AUTH_TOKEN;
if (token) {
	apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		console.error("API Error:", error.response?.data || error.message);
		return Promise.reject(error);
	}
);
```

### Хуки TanStack Query — `src/features/workers/api.ts`

```ts
export const useWorkers = (): UseQueryResult<Array<Worker>> =>
	useQuery({ queryKey: queryKeys.workers, queryFn: getWorkers });

export const useCreateWorker = (): UseMutationResult<
	Worker,
	Error,
	WorkerInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: createWorker,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/workers" });
		},
	});
};
```

### Zod-схема — `src/features/workers/schema.ts`

```ts
export const workerSchema = z
	.object({
		lastName: z
			.string()
			.trim()
			.min(1, "Вкажіть прізвище")
			.max(50, "Не більше 50 символів"),
		firstName: z
			.string()
			.trim()
			.min(1, "Вкажіть ім’я")
			.max(50, "Не більше 50 символів"),
		middleName: z.string().trim().max(50, "Не більше 50 символів"),
		phoneNumber: z
			.string()
			.trim()
			.regex(/^(\+?[0-9\s\-()]{7,20})?$/, "7–20 цифр, на початку можна +"),
		position: z.enum(POSITIONS, { error: "Оберіть посаду" }),
		paymentType: z.enum(PAYMENT_TYPES, { error: "Оберіть тип оплати" }),
		rate: z
			.number({ error: "Вкажіть ставку" })
			.min(0, "Ставка не може бути від’ємною"),
		hireDate: z.string().min(1, "Вкажіть дату прийняття"),
		terminationDate: z.string(),
	})
	.refine(
		(data) => !data.terminationDate || data.terminationDate >= data.hireDate,
		{
			message: "Дата звільнення не може бути раніше дати прийняття",
			path: ["terminationDate"],
		}
	);
```

## Скріншоти

### Список працівників
![Список працівників](docs/screenshots/workers-list.png)

### Список видів робіт
![Список видів робіт](docs/screenshots/work-types-list.png)

### Список виконаних робіт
![Список виконаних робіт](docs/screenshots/completed-works-list.png)

### Індикатор завантаження
![Індикатор завантаження](docs/screenshots/loading.png)

### Помилки валідації Zod
![Помилки валідації](docs/screenshots/validation-errors.png)

### HTTP-запити у DevTools
![Вкладка Network](docs/screenshots/network.png)

## Особливості реалізації та проблеми

- Бекенд повертає дані у форматі `{ message, data }`, тому функції запитів читають `response.data.data`.
- Для оновлення використовується `PATCH`, а не `PUT`, відповідно до маршрутів бекенду.
- Сутності вкладені одна в одну, тому після будь-якої зміни інвалідується кеш усіх трьох списків.
- Списки названо `*.index.tsx`, щоб вони не ставали обгорткою для сторінок створення та редагування.
- Zod-схеми повторюють правила валідації бекенду.
- Створювати, змінювати та видаляти записи може лише адміністратор.git add README.md  
- Токен живе обмежений час (типово 15 хвилин); після цього треба отримати новий і перезапустити `pnpm dev`.
- Якщо Docker не запущений, бекенд не підключається до бази, а логін повертає `RepositoryNotFoundError`.

