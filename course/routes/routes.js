// Пользователи
router.get('/users', getUsers); // Получить список пользователей
router.get('/users/:id', getUser); // Получить пользователя по ID
router.post('/users', createUser); // Создать нового пользователя
router.put('/users/:id', updateUser); // Обновить пользователя
router.delete('/users/:id', deleteUser); // Удалить пользователя

// Роли
router.get('/roles', getRoles); // Получить список ролей
router.get('/roles/:id', getRole); // Получить роль по ID

// Курсы
router.get('/courses', getCourses); // Получить список курсов
router.get('/courses/:id', getCourse); // Получить курс по ID
router.post('/courses', createCourse); // Создать новый курс
router.put('/courses/:id', updateCourse); // Обновить курс
router.delete('/courses/:id', deleteCourse); // Удалить курс

// Записи на курсы
router.post('/enrollments', createEnrollment); // Записаться на курс
router.get('/enrollments/:userId', getUserEnrollments); // Получить записи пользователя
router.delete('/enrollments/:id', deleteEnrollment); // Отменить запись

// Материалы курса
router.get('/courses/:courseId/materials', getCourseMaterials); // Получить материалы курса
router.post('/courses/:courseId/materials', createMaterial); // Добавить материал
router.put('/courses/:courseId/materials/:materialId', updateMaterial); // Обновить материал
router.delete('/courses/:courseId/materials/:materialId', deleteMaterial); // Удалить материал

// Аутентификация
router.post('/auth/login', login); // Вход в систему
router.post('/auth/register', register); // Регистрация
router.post('/auth/refresh', refreshToken); // Обновление токена
router.post('/auth/logout', logout); // Выход из системы
