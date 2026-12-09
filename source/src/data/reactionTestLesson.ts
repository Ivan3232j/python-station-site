import type { PythonLesson } from "./pythonCurriculum";

const reactionSolution = `import tkinter as tk
import random
import time

window = tk.Tk()
window.geometry("500x400")
window.config(bg="#2B2B3D")
state = "start"
start_time = 0

def ready():
    global state, start_time
    state = "ready"
    window.config(bg="green")
    label.config(text="НАЖИМАЙ!", bg="green")
    start_time = time.time()

def click():
    global state, timer
    if state == "start":
        state = "wait"
        window.config(bg="red")
        label.config(text="Жди зелёного", bg="red")
        button.config(text="Нажать")
        timer = window.after(random.randint(2000, 5000), ready)
    elif state == "ready":
        result = time.time() - start_time
        result = round(result * 1000)
        window.config(bg="#2B2B3D")
        label.config(text=f"Твоя реакция: {result} мс", bg="#2B2B3D")
        button.config(text="Начать заново")
        state = "start"
    elif state == "wait":
        window.after_cancel(timer)
        label.config(text="Слишком рано!")
        button.config(text="Начать заново")
        state = "start"

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")
label.pack(pady=80)
button = tk.Button(window, text="Начать игру", command=click)
button.pack()
window.mainloop()`;

const stepTwoCode = `import tkinter as tk
import random
import time

window = tk.Tk()
state = "start"
start_time = 0

def ready():
    global state, start_time
    state = "ready"
    start_time = time.time()
    window.config(bg="green")
    label.config(text="НАЖИМАЙ!", bg="green")

def click():
    global state, timer
    if state == "start":
        state = "wait"
        window.config(bg="red")
        label.config(text="Жди зелёного", bg="red")
        timer = window.after(random.randint(2000, 5000), ready)

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Начать", command=click)
button.pack()
button.invoke()
window.mainloop()`;

const stepThreeCode = `import tkinter as tk
import time

window = tk.Tk()
start_time = time.time() - 0.25

def click():
    result = round((time.time() - start_time) * 1000)
    label.config(text=f"Твоя реакция: {result} мс")

label = tk.Label(window, text="Нажми кнопку", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Показать результат", command=click)
button.pack()
button.invoke()
window.mainloop()`;

const stepFourCode = `import tkinter as tk

window = tk.Tk()

def ready():
    label.config(text="НАЖИМАЙ!", bg="green")

def click():
    window.after_cancel(timer)
    label.config(text="Слишком рано!")

label = tk.Label(window, text="Жди зелёного", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Нажать", command=click)
button.pack()
timer = window.after(3000, ready)
button.invoke()
window.mainloop()`;

export const REACTION_TEST_LESSON: PythonLesson = {
  id: "tkinter_reaction_test",
  moduleId: "module_tkinter",
  title: "14. Тест реакции: состояния, фальстарт и таймер",
  icon: "MousePointerClick",
  shortDesc: "Подожди случайный сигнал, не нажми раньше времени и измерь реакцию в миллисекундах",
  theory: {
    story: {
      letter:
        "ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК\n\nВикторина с собаками готова! Теперь проверим, кто быстрее всех реагирует. Кнопка должна сначала сказать ждать, потом случайно загореться зелёным, а после нажатия показать результат в миллисекундах. Если нажать раньше — засчитать фальстарт и отменить ожидание.",
      task: "Собрать игру с тремя состояниями: начало, ожидание и сигнал. Учесть фальстарт и дать возможность начать новую попытку.",
      quotes: [
        { speaker: "Алёна, продюсер", text: "Случайная пауза, зелёный сигнал и честный результат в миллисекундах." },
        { speaker: "Макс, техлид", text: "Таймер after возвращает номер. Сохрани его, пока не знаешь, будет ли фальстарт." },
        { speaker: "Ева, QA-инженер", text: "Нажали на красном? Отмени таймер, иначе он всё равно включит зелёный." },
      ],
    },
    summary:
      "У игры три состояния: start — можно начать; wait — ждём зелёный сигнал; ready — измеряем время реакции. Переменная state хранит, что происходит сейчас. Кнопка делает разное в зависимости от этого значения.\n\nПосле старта окно становится красным. window.after(random.randint(2000, 5000), ready) назначает вызов ready через случайные 2–5 секунд и возвращает идентификатор таймера. Мы сохраняем его в timer.\n\nЕсли нажать во время ожидания, это фальстарт. Вызов window.after_cancel(timer) отменяет запланированный зелёный сигнал, а игра возвращается в start. Если бы таймер не отменили, сигнал появился бы после фальстарта.\n\nКогда окно стало зелёным, функция ready сохраняет time.time(). После нажатия разность текущего времени и start_time — секунды реакции. Умножаем её на 1000 и округляем, чтобы показать миллисекунды. После результата state снова становится start, поэтому следующая попытка начинается той же кнопкой.",
    keyRule:
      "Сохрани ID из window.after(...), чтобы отменить ожидание через window.after_cancel(timer). Для результата переведи секунды в миллисекунды: round((time.time() - start_time) * 1000).",
    sections: [
      {
        heading: "Состояние определяет действие",
        text: "Сначала кнопка начинает попытку, во время ожидания проверяет фальстарт, а после сигнала показывает результат. Храним текущий этап в одной переменной.",
        codeExample: {
          title: "Три этапа игры",
          code: `state = "start"\n\nif state == "start":\n    print("Начинаем попытку")\nelif state == "wait":\n    print("Проверяем фальстарт")\nelif state == "ready":\n    print("Считаем результат")`,
          explanation: "Проверки идут по порядку; срабатывает только ветка для текущего state.",
        },
      },
      {
        heading: "Назначить случайный сигнал",
        text: "after не блокирует окно. Он планирует функцию ready на будущее и возвращает ID, который пригодится для отмены.",
        codeExample: {
          title: "Подождать от двух до пяти секунд",
          code: `import tkinter as tk\nimport random\n\nwindow = tk.Tk()\ndef ready():\n    label.config(text="Сигнал!")\nlabel = tk.Label(window, text="Ожидание")\nlabel.pack()\ntimer = window.after(random.randint(2000, 5000), ready)\nprint(timer)\nwindow.mainloop()`,
          explanation: "Число задаётся в миллисекундах. В callback передаём имя ready без скобок: функция должна вызваться позже.",
        },
      },
      {
        heading: "Измерить время в миллисекундах",
        text: "time.time() возвращает время в секундах. Запомни его на зелёном сигнале, затем вычти из текущего времени.",
        codeExample: {
          title: "Перевести секунды в мс",
          code: `import time\n\nstart_time = time.time() - 0.25\nresult = round((time.time() - start_time) * 1000)\nprint(result, "мс")`,
          explanation: "В примере разница около четверти секунды, то есть примерно 250 миллисекунд.",
        },
      },
    ],
    steps: [
      {
        code: `import tkinter as tk\n\nwindow = tk.Tk()\nwindow.geometry("500x400")\nwindow.config(bg="#2B2B3D")\nstate = "start"\n\nlabel = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")\nlabel.pack(pady=80)\nbutton = tk.Button(window, text="Начать игру")\nbutton.pack()\nwindow.mainloop()`,
        output: "Тёмное окно с надписью «Проверь реакцию» и кнопкой «Начать игру»",
        explanation: "Шаг 1. Создай окно и начальное состояние. Все три состояния будут переключаться одной кнопкой.",
      },
      {
        code: stepTwoCode,
        output: "После старта окно красное, через случайные 2–5 секунд становится зелёным",
        explanation: "Шаг 2. Запусти таймер и сохрани его ID в timer. Функцию ready передавай без скобок.",
      },
      {
        code: stepThreeCode,
        output: "После зелёного сигнала показывается время реакции в миллисекундах",
        explanation: "Шаг 3. Вычти сохранённое время, умножь секунды на 1000 и округли результат.",
      },
      {
        code: stepFourCode,
        output: "Если нажать на красном фоне, таймер отменяется и появляется «Слишком рано!»",
        explanation: "Шаг 4. after_cancel получает именно ID, который вернул вызов after. Отмени сигнал до возврата в start.",
      },
      {
        code: reactionSolution,
        output: "Одна кнопка начинает игру, принимает результат или завершает попытку при фальстарте",
        explanation: "Шаг 5. Объедини ветки по state. Убедись, что результат и фальстарт возвращают игру в start.",
      },
    ],
    mistakes: [
      {
        wrongCode: `timer = window.after(3000, ready())`,
        error: "Зелёный сигнал включается сразу, а таймер получает None",
        fixedCode: `timer = window.after(3000, ready)`,
        explanation: "Скобки сразу вызывают ready. В after передаём функцию, чтобы Tkinter вызвал её позже.",
      },
      {
        wrongCode: `elif state == "wait":\n    label.config(text="Слишком рано!")\n    state = "start"`,
        error: "Старый таймер всё равно включит зелёный сигнал",
        fixedCode: `elif state == "wait":\n    window.after_cancel(timer)\n    label.config(text="Слишком рано!")\n    state = "start"`,
        explanation: "Смена state сама не отменяет callback. Для отмены нужен ID таймера.",
      },
    ],
    quiz: [
      {
        code: `timer = window.after(3000, ready)\nwindow.after_cancel(timer)`,
        options: ["Отменить запланированный вызов", "Сразу вызвать ready", "Остановить всю программу", "Перевести время в мс"],
        correct: 0,
        explanation: "after_cancel отменяет событие по ID, который ранее вернул after.",
      },
      {
        code: `result = round((time.time() - start_time) * 1000)`,
        options: ["Секунды", "Миллисекунды", "Случайное число", "Номер таймера"],
        correct: 1,
        explanation: "time.time даёт секунды; умножение на 1000 переводит разность в миллисекунды.",
      },
    ],
    cheatsheet: [
      "state = 'start' / 'wait' / 'ready' — этап игры",
      "window.after(ms, callback) — запланировать вызов и получить ID таймера",
      "window.after_cancel(timer) — отменить запланированный callback",
      "time.time() — текущее время в секундах",
      "round((time.time() - start_time) * 1000) — измерить реакцию в мс",
      "global state, timer — менять переменные модуля из функции",
    ],
  },
  exercise: {
    task:
      "Собери игру «Тест реакции» по стартовому каркасу:\n1. При нажатии «Начать игру» покажи красный экран и текст «Жди зелёного».\n2. Запланируй ready через случайные 2–5 секунд и сохрани ID таймера.\n3. На зелёном сигнале сохрани время через time.time().\n4. После нажатия покажи реакцию в миллисекундах и верни игру в начало.\n5. Если нажать на красном, отмени таймер и покажи «Слишком рано!».\n6. Повторная попытка запускается той же кнопкой.",
    requirements: [
      "Использовать состояния start, wait и ready",
      "Назначить случайный таймер window.after(random.randint(2000, 5000), ready)",
      "Сохранять ID таймера и отменять его при фальстарте",
      "Измерять и показывать результат в миллисекундах",
      "После результата и фальстарта возвращать состояние start",
    ],
    starterCode: `import tkinter as tk
import random
import time

window = tk.Tk()
window.geometry("500x400")
window.config(bg="#2B2B3D")
state = "start"
start_time = 0
timer = None

def ready():
    global state, start_time
    # Переключи игру в ready, покажи зелёный сигнал и запомни время
    pass

def click():
    global state, timer
    if state == "start":
        # Покажи ожидание и назначь случайный таймер
        pass
    elif state == "ready":
        # Посчитай реакцию в миллисекундах и сбрось игру
        pass
    elif state == "wait":
        # Отмени timer и сообщи о фальстарте
        pass

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")
label.pack(pady=80)
button = tk.Button(window, text="Начать игру", command=click)
button.pack()
window.mainloop()
`,
    hint: "Сначала допиши ready(). В ветке start присвой timer результату window.after(..., ready). В ветке wait вызови window.after_cancel(timer).",
    solution: reactionSolution,
    tests: [{ inputs: [], expected: "OK_REACTION_TEST" }],
    testCode: `
import tkinter
assert state == "start", "Игра должна начинаться в состоянии start"
click()
assert state == "wait", "Первое нажатие должно запускать ожидание"
saved_timer = timer
click()
assert state == "start", "Фальстарт возвращает игру в start"
assert len(tkinter.AFTER_CANCEL_QUEUE) > 0, "При фальстарте вызови after_cancel"
click()
assert state == "wait", "Можно начать следующую попытку"
window.after_cancel(timer)
ready()
assert state == "ready", "Таймер должен переводить игру в ready"
start_time = time.time() - 0.25
click()
assert state == "start", "После результата игра возвращается в start"
assert "Твоя реакция:" in label.cget("text") and "мс" in label.cget("text"), "Покажи результат в миллисекундах"
assert button.cget("text") == "Начать заново", "Кнопка должна предлагать повтор"
print("OK_REACTION_TEST")
`,
    codeCheck: (cleanCode, rawCode) => {
      if (!/state\s*=\s*["']start["']/.test(rawCode)) return { passed: false, message: "Начни игру в состоянии start." };
      if (!/state\s*=\s*["']wait["']/.test(rawCode)) return { passed: false, message: "Добавь состояние wait для ожидания сигнала." };
      if (!/state\s*=\s*["']ready["']/.test(rawCode)) return { passed: false, message: "Переключай состояние на ready при зелёном сигнале." };
      if (!/window\.after\s*\(/.test(cleanCode)) return { passed: false, message: "Назначь сигнал через window.after()." };
      if (!/window\.after_cancel\s*\(/.test(cleanCode)) return { passed: false, message: "Отмени таймер при фальстарте через after_cancel()." };
      if (!/time\.time\s*\(/.test(cleanCode)) return { passed: false, message: "Измерь время через time.time()." };
      if (!/random\.randint\s*\(/.test(cleanCode)) return { passed: false, message: "Добавь случайную задержку через random.randint()." };
      return null;
    },
    validate: (_code, output) => output.includes("OK_REACTION_TEST")
      ? { passed: true, message: "Ачивка «Молниеносная реакция» получена! Таймер отменяет фальстарт и измеряет результат. ⚡" }
      : { passed: false, message: "Проверь три состояния, отмену таймера и расчёт миллисекунд." },
  },
};
