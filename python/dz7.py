import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )

# 1. Создаем отчет course_report с помощью groupby() и agg()
course_report = df.groupby("course").agg(
    records=("student_id", "size"),  # общее число записей по шпаргалке
    students=("student_id", "nunique"),  # число уникальных учеников
    mean_score=("average_score", "mean"),  # средний average_score
    mean_hours=("hours_spent", "mean"),  # средний hours_spent
    mean_attempts=("attempts", "mean"),  # среднее attempts
)

# 2. Сортируем отчёт по mean_score по убыванию
course_report = course_report.sort_values("mean_score", ascending=False)

# 3. Выводим 3 курса с наибольшим средним баллом
print("--- 3 курса с наибольшим средним баллом ---")
print(course_report.head(3))
print("\n")

# 4. Отдельно считаем количество записей каждого status внутри каждого курса
status_report = df.groupby(["course", "status"]).size()

print("--- Количество записей каждого status внутри каждого курса ---")
print(status_report)