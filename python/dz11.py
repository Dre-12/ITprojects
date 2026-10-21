import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )

df["start_date"] = pd.to_datetime(df["start_date"])
df["end_date"] = pd.to_datetime(df["end_date"])

# Создаем новые признаки с помощью атрибута .dt
df["start_month"] = df["start_date"].dt.month         # номер месяца
df["start_weekday"] = df["start_date"].dt.dayofweek   # 0=понедельник ... 6=воскресенье

# Считаем разницу двух дат и извлекаем количество дней через .dt.days
duration = df["end_date"] - df["start_date"]
df["course_duration_days"] = duration.dt.days

monthly_scores = df.groupby("start_month")["average_score"].mean().reset_index()
print("--- Средний балл по месяцам начала обучения ---")
print(monthly_scores)
print("\n")

# Фильтруем по статусу "completed" (или вашему аналогу завершенного курса)
completed_mask = df["status"] == "completed"
mean_completed_duration = df[completed_mask]["course_duration_days"].mean()

print("Средняя продолжительность завершённых курсов: {mean_completed_duration:.1f} дней")
