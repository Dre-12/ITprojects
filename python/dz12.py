import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )
#  Создаем ml_df с указанными столбцами
feature_columns = [
    "grade", "course", "level", "lessons_completed", "total_lessons", 
    "hours_spent", "attempts", "start_month", "start_weekday", "average_score"
]
ml_df = df[feature_columns].copy()

#  Удаляем строки без average_score 
ml_df = ml_df.dropna(subset=["average_score"])

#  Проверяем shape, dtypes и количество пропусков
print("--- ЧЕК-ЛИСТ ПЕРЕД ML ---")
print(f"Размерность таблицы (shape): {ml_df.shape}")
print("\nТипы данных (dtypes):")
print(ml_df.dtypes)
print("\nКоличество пропусков в каждом столбце:")
print(ml_df.isna().sum())
print("\n" + "="*50 + "\n")

# Убеждаемся, что в целевом столбце average_score точно 0 пропусков
assert ml_df["average_score"].isna().sum() == 0, "В столбце average_score всё ещё есть пропуски!"

#  Сохраняем таблицу в ml_df.csv без индекса 
ml_df.to_csv("ml_df.csv", index=False)
print("[Успешно]: Датасет ml_df.csv успешно сохранен!\n")

#  Выводим первые 5 строк итоговой таблицы 
print("--- ПЕРВЫЕ 5 СТРОК ИТОГОВОЙ ТАБЛИЦЫ ---")
print(ml_df.head())