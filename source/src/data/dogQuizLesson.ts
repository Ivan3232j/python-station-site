import type { PythonLesson } from "./pythonCurriculum";

const solution = `import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk
import random

window = tk.Tk()
window.config(bg="#2B2B3D")

four_dog = []
buttons = []

breeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]
breeds = list(breeds)


def skjdf():
    global four_dog, breed

    data = requests.get("https://dog.ceo/api/breeds/image/random").json()
    picture = requests.get(data["message"])

    breed = data["message"].split("/")[4].split("-")[0]

    breeds_copy = breeds.copy()
    breeds_copy.remove(breed)

    four_dog = random.sample(breeds_copy, 3)
    four_dog.append(breed)
    random.shuffle(four_dog)

    for i in range(4):
        buttons[i].config(
            text=four_dog[i],
            command=lambda answer=four_dog[i]: check_answer(answer)
        )

    image = Image.open(BytesIO(picture.content))
    image.thumbnail((400, 400))

    photo = ImageTk.PhotoImage(image)
    dog_label.config(image=photo, text="")
    dog_label.image = photo


def check_answer(answer):
    if answer == breed:
        dog_label.config(text="Правильный ответ!", image="")
    else:
        dog_label.config(
            text="Неправильный ответ. Попробуйте снова.",
            image=""
        )


dog_label = tk.Label(window, bg="#0F0F0F", fg="white")
dog_label.pack(padx=20, pady=20)

button = tk.Button(
    window,
    text="Показать случайную собаку",
    command=skjdf
)
button.pack(padx=20, pady=20)

for i in range(4):
    button = tk.Button(window)
    button.pack(padx=20, pady=20)
    buttons.append(button)

skjdf()

window.mainloop()`;

export const DOG_QUIZ_LESSON: PythonLesson = {
  id: "tkinter_dog_quiz", moduleId: "module_tkinter",
  title: "13. Угадай породу: викторина с собаками", icon: "AppWindow",
  shortDesc: "Покажи собаку и собери четыре случайных варианта ответа",
  theory: {
    story: {
      letter: "ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК\n\nСобачья лента понравилась команде! А смогут ли сотрудники угадать породу по фотографии? Сделайте викторину с четырьмя вариантами ответа.",
      task: "Показать фотографию собаки, предложить четыре породы и проверить ответ.",
      quotes: [
        { speaker: "Алёна, продюсер", text: "В каждом раунде — одна собака и четыре варианта." },
        { speaker: "Макс, техлид", text: "Правильная порода есть в адресе фотографии. Найдём её с помощью split." },
        { speaker: "Ева, QA-инженер", text: "Проверь правильный и неправильный ответ, а потом начни новый раунд." },
      ],
    },
    summary: "В прошлом уроке мы загружали фотографию собаки. Теперь превратим ленту в викторину. API возвращает адрес картинки, например https://images.dog.ceo/breeds/hound-afghan/photo.jpg. В пятой части адреса записана порода: hound-afghan. Разделим её по дефису и возьмём hound — название из общего списка пород.\n\nПолучим список пород от API. Из его копии уберём правильную породу, выберем три других через random.sample и добавим правильную. Затем перемешаем список. Четыре кнопки создаются в цикле. Каждой передаётся свой вариант через lambda. При нажатии check_answer сравнивает ответ с правильным.\n\nВ программе класса функция нового раунда называется skjdf; можешь переименовать её, если заменишь имя во всех местах. В тренажёре сайт использует учебные примеры API. Для настоящих собак запусти программу в VS Code с установленными requests и Pillow и подключением к интернету.",
    keyRule: "Убери правильный ответ из копии списка, выбери три других, добавь правильный и перемешай четыре варианта.",
    sections: [
      { heading: "Получаем список пород", text: "В ответе message — словарь пород. list(breeds) превращает его ключи в список.", codeExample: { title: "Список пород", code: `import requests\nbreeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]\nbreeds = list(breeds)\nprint(breeds)`, explanation: "На сайте вернётся короткий учебный список; настоящий API возвращает больше пород." } },
      { heading: "Узнаём правильный ответ", text: "В адресе после /breeds/ стоит название породы. После дефиса может быть указана разновидность.", codeExample: { title: "Делим адрес", code: `url = "https://images.dog.ceo/breeds/hound-afghan/photo.jpg"\nbreed = url.split("/")[4].split("-")[0]\nprint(breed)`, explanation: "Сначала получаем hound-afghan, затем берём часть до дефиса: hound." } },
      { heading: "Готовим четыре варианта", text: "Работаем с копией: исходный список понадобится в следующих раундах.", codeExample: { title: "Три других и один правильный", code: `import random\nbreeds = ["husky", "pug", "shiba", "pembroke", "samoyed"]\nbreed = "husky"\nbreeds_copy = breeds.copy()\nbreeds_copy.remove(breed)\nfour_dog = random.sample(breeds_copy, 3)\nfour_dog.append(breed)\nrandom.shuffle(four_dog)\nprint(four_dog)`, explanation: "sample выбирает три разных элемента, append добавляет ответ, shuffle меняет порядок." } },
      { heading: "Каждой кнопке свой ответ", text: "Создаём кнопки и сохраняем их в списке buttons. В новом раунде меняем текст и команду каждой кнопки.", codeExample: { title: "Команда для кнопки", code: `for i in range(4):\n    buttons[i].config(\n        text=four_dog[i],\n        command=lambda answer=four_dog[i]: check_answer(answer)\n    )`, explanation: "answer=four_dog[i] запоминает вариант для конкретной кнопки; check_answer вызывается при нажатии." } },
    ],
    steps: [
      { code: `import requests\nbreeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]\nbreeds = list(breeds)`, output: "Список названий пород", explanation: "Шаг 1. Получи список пород до начала игры." },
      { code: `import requests\ndata = requests.get("https://dog.ceo/api/breeds/image/random").json()\npicture = requests.get(data["message"])\nbreed = data["message"].split("/")[4].split("-")[0]`, output: "Адрес фотографии и правильная порода", explanation: "Шаг 2. Получи картинку и извлеки породу из адреса." },
      { code: `import random\nbreeds = ["husky", "pug", "shiba", "pembroke", "samoyed"]\nbreed = "husky"\nbreeds_copy = breeds.copy()\nbreeds_copy.remove(breed)\nfour_dog = random.sample(breeds_copy, 3)\nfour_dog.append(breed)\nrandom.shuffle(four_dog)`, output: "Четыре разных варианта в случайном порядке", explanation: "Шаг 3. Подготовь ответы. Не изменяй исходный список пород." },
      { code: `import tkinter as tk\nwindow = tk.Tk()\nfour_dog = ["husky", "pug", "shiba", "pembroke"]\nbuttons = []\ndef check_answer(answer):\n    print(answer)\nfor i in range(4):\n    button = tk.Button(window)\n    button.pack()\n    buttons.append(button)\nfor i in range(4):\n    buttons[i].config(text=four_dog[i],\n        command=lambda answer=four_dog[i]: check_answer(answer))\nwindow.mainloop()`, output: "У каждой кнопки свой текст и свой ответ", explanation: "Шаг 4. Обнови кнопки. Создать и добавить их в buttons нужно до первого вызова skjdf()." },
      { code: `import tkinter as tk\nwindow = tk.Tk()\nbreed = "husky"\ndog_label = tk.Label(window)\ndog_label.pack()\ndef check_answer(answer):\n    if answer == breed:\n        dog_label.config(text="Правильный ответ!", image="")\n    else:\n        dog_label.config(text="Неправильный ответ. Попробуйте снова.", image="")\ncheck_answer("husky")\nwindow.mainloop()`, output: "Сообщение о правильном или неправильном ответе", explanation: "Шаг 5. Выведи текст вместо фото. Нажми кнопку новой собаки, чтобы начать следующий раунд." },
    ],
    mistakes: [
      { wrongCode: `breeds_copy = breeds\nbreeds_copy.remove(breed)`, error: "Порода исчезла и из исходного списка", fixedCode: `breeds_copy = breeds.copy()\nbreeds_copy.remove(breed)`, explanation: "copy() создаёт отдельный список, который можно изменять." },
      { wrongCode: `command=lambda: check_answer(four_dog[i])`, error: "Кнопки могут передавать один и тот же вариант", fixedCode: `command=lambda answer=four_dog[i]: check_answer(answer)`, explanation: "Значение сохраняется в параметре при создании команды." },
    ],
    quiz: [
      { code: `random.sample(breeds_copy, 3)`, options: ["Выбирает три разных элемента", "Добавляет три породы", "Сортирует список", "Удаляет три элемента"], correct: 0, explanation: "sample возвращает три элемента, не меняя исходный список." },
      { code: `four_dog.append(breed)\nrandom.shuffle(four_dog)`, options: ["Удалить ответ", "Добавить правильный ответ и перемешать", "Скачать фотографию", "Создать окно"], correct: 1, explanation: "После добавления правильного ответа перемешиваем варианты." },
    ],
    cheatsheet: ["list(dictionary) — список ключей словаря", "text.split('/') — разделить строку", "items.copy() — создать копию списка", "random.sample(items, 3) — выбрать три разных элемента", "random.shuffle(items) — перемешать список", "lambda answer=value: check_answer(answer) — передать ответ кнопки"],
  },
  exercise: {
    task: "Собери викторину «Угадай породу»:\n1. Получи список пород и случайное фото из Dog CEO.\n2. Найди правильную породу в адресе фотографии.\n3. Подготовь три другие породы и перемешай четыре варианта.\n4. Покажи варианты на четырёх кнопках.\n5. Проверь правильный и неправильный ответ.\n6. Кнопка новой собаки начинает следующий раунд.",
    requirements: ["Получить список пород и фотографию", "Извлечь правильную породу из адреса", "Выбрать три другие породы и перемешать ответы", "Создать четыре кнопки с разными ответами", "Проверить ответ и запустить новый раунд"],
    starterCode: `import tkinter as tk\nfrom io import BytesIO\nimport requests\nfrom PIL import Image, ImageTk\nimport random\n\nwindow = tk.Tk()\nwindow.config(bg="#2B2B3D")\nfour_dog = []\nbuttons = []\nbreeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]\nbreeds = list(breeds)\n\ndef skjdf():\n    global four_dog, breed\n    # Получи фото, подготовь варианты и обнови кнопки\n    pass\n\ndef check_answer(answer):\n    # Сравни answer с breed и покажи результат\n    pass\n\ndog_label = tk.Label(window, bg="#0F0F0F", fg="white")\ndog_label.pack(padx=20, pady=20)\ntk.Button(window, text="Показать случайную собаку", command=skjdf).pack()\nfor i in range(4):\n    button = tk.Button(window)\n    button.pack(pady=5)\n    buttons.append(button)\n\nskjdf()\nwindow.mainloop()`,
    hint: "Скопируй breeds, удали breed из копии, выбери три породы через random.sample, добавь breed и перемешай. Затем настрой buttons[i] и покажи фото.",
    solution,
    tests: [{ inputs: [], expected: "OK_DOG_QUIZ" }],
    testCode: `
assert len(buttons) == 4, "Создай четыре кнопки ответа"
assert len(four_dog) == 4, "Подготовь четыре варианта"
assert len(set(four_dog)) == 4, "Варианты не должны повторяться"
assert breed in four_dog, "Добавь правильную породу"
assert dog_label.cget("image").startswith("https://images.dog.ceo/breeds/"), "Покажи фото собаки"
correct_index = four_dog.index(breed)
wrong_index = (correct_index + 1) % 4
buttons[wrong_index].invoke()
assert "Неправильн" in dog_label.cget("text"), "Проверь сообщение при ошибке"
buttons[correct_index].invoke()
assert "Правильн" in dog_label.cget("text"), "Проверь сообщение при правильном ответе"
skjdf()
assert len(set(four_dog)) == 4 and breed in four_dog, "Новый раунд должен снова предложить четыре варианта"
assert dog_label.cget("image").startswith("https://images.dog.ceo/breeds/"), "В новом раунде снова покажи фото"
print("OK_DOG_QUIZ")`,
    validate: (_code, output) => output.includes("OK_DOG_QUIZ") ? { passed: true, message: "Готово! Викторина показывает собаку, проверяет ответы и начинает новый раунд. 🐶" } : { passed: false, message: "Проверь фото, четыре варианта, кнопки и новый раунд." },
  },
};
