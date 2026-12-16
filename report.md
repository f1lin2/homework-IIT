# Отчет по практической работе №7 (Git)

## Шаг 1. Установка Git
Установлен Git для Windows с сайта gitforwindows.org.
Проверка: git --version показала версию 2.xx.x.
Настроены user.name и user.email.

## Шаг 2. Создание локального репозитория
Создана папка D:\homework_iit.
Выполнена команда git init — создан репозиторий (.git).
git status показал: On branch main, No commits yet.

## Шаг 4. Первый коммит
Выполнены команды:
git add report.md
git commit -m "Шаг 1-3: установка Git, создание репозитория и файла отчета"
Создан первый коммит (root-commit) в ветке main.

## Шаг 5. Ветка отчета
Создана ветка report-branch командой:
git checkout -b report-branch
В ветке report-branch отчёт дополнен описанием шагов 4-5 и закоммичен.

## Шаг 6. Слияние ветки
Выполнены команды:
git checkout main
git merge report-branch
Слияние прошло в режиме fast-forward: изменения из report-branch
попали в основную ветку main.
