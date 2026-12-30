# Лабораторна робота №8–9. Full-stack інтеграція

## Функціонал

Веб-застосунок для обліку будівельних робіт, підключений до REST API на Express + TypeORM + PostgreSQL. Для трьох сутностей реалізовано повний CRUD: список, створення, редагування та видалення.

| Сутність | Сторінки | API |
|---|---|---|
| Види робіт | `/work-<img width="1917" height="571" alt="Знімок екрана 2026-12-30 030901" src="https://github.com/user-attachments/assets/fe1da45e-3895-4bd8-a2c3-8f9b77aae99d" />`, `/work-types/new`, `/work-types/$workTypeId` | `/work-types` |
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
<img width="1917" height="556" alt="Знімок екрана 2026-12-30 030949" src="https://github.com/user-attachments/assets/78d61e7c-8c93-41e7-beb0-64659cbb28e4" />

### Список видів робіт
<img width="1917" height="571" alt="Знімок екрана 2026-12-30 030901" src="https://github.com/user-attachments/assets/2fbbe30e-116e-4369-9e5e-ac2e11899103" />

### Список виконаних робіт
<img width="1917" height="558" alt="Знімок екрана 2026-12-30 030955" src="https://github.com/user-attachments/assets/4bcb1a96-2d3b-4853-b640-813ba3c25a5c" />

### Індикатор завантаження
<img width="1917" height="547" alt="Знімок екрана 2026-12-30 031111" src="https://github.com/user-attachments/assets/6500684f-101c-437c-98dd-39b5ac006a21" />

### Помилки валідації Zod
<img width="1721" height="907" alt="Знімок екрана 2026-12-30 031231" src="https://github.com/user-attachments/assets/758ee0e8-110f-44df-a816-d30da02b7b23" />

<img width="708" height="447" alt="Знімок екрана 2026-12-30 031247" src="https://github.com/user-attachments/assets/697e522a-478d-412a-b255-47ddb96139ec" />

<img width="527" height="350" alt="Знімок екрана 2026-12-30 031254" src="https://github.com/user-attachments/assets/5002ba1a-6cd8-40c3-9a5b-95fe7e3e7643" />

### HTTP-запити у DevTools
<img width="812" height="401" alt="image" src="https://github.com/user-attachments/assets/feb74577-8699-4f28-a43b-0db1a792eadf" />

<img width="806" height="506" alt="image" src="https://github.com/user-attachments/assets/e5f7e865-e2bc-41b2-be42-18c4c2d22bbf" />

<img width="812" height="362" alt="image" src="https://github.com/user-attachments/assets/b42245e1-7685-4dfb-a2d0-468dee22408c" />

## Особливості реалізації та проблеми

- Бекенд повертає дані у форматі `{ message, data }`, тому функції запитів читають `response.data.data`.
- Для оновлення використовується `PATCH`, а не `PUT`, відповідно до маршрутів бекенду.
- Сутності вкладені одна в одну, тому після будь-якої зміни інвалідується кеш усіх трьох списків.
- Списки названо `*.index.tsx`, щоб вони не ставали обгорткою для сторінок створення та редагування.
- Zod-схеми повторюють правила валідації бекенду.
- Створювати, змінювати та видаляти записи може лише адміністратор.git add README.md  
- Токен живе обмежений час (типово 15 хвилин); після цього треба отримати новий і перезапустити `pnpm dev`.
- Якщо Docker не запущений, бекенд не підключається до бази, а логін повертає `RepositoryNotFoundError`.

