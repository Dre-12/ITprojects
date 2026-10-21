import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )

# 1. Группируем одновременно по 'course' и 'level' и считаем метрики
level_report = df.groupby(["course", "level"]).agg(
    records=("student_id", "size"),          # количество записей
    mean_score=("average_score", "mean"),    # средний average_score
    mean_hours=("hours_spent", "mean")       # среднее hours_spent
).reset_index()

# 2. Фильтруем: оставляем только группы, где не меньше 5 записей 
mask = level_report["records"] >= 5
filtered_report = level_report[mask]

# 3. Находим 5 комбинаций course + level с самым высоким средним баллом 
top_5_combinations = filtered_report.sort_values("mean_score", ascending=False).head(5)

# Выводим результат
print("--- ТОП-5 комбинаций course + level с самым высоким средним баллом ---")
print(top_5_combinations)
