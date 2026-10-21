import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )

# Передаем список столбцов в двойных скобках и вызываем .isna().sum()
print("Количество пропусков в столбцах:")
print(df[["average_score", "clubs", "comment"]].isna().sum())
print("-" * 50)

# Считаем количество строк ДО удаления повторов 
rows_before = df.shape[0]
print("Количество строк до удаления повторов: {rows_before}")

# Находим повторы и оставляем запись с наибольшим average_score 
# Сначала сортируем таблицу по убыванию балла, затем удаляем дубликаты по паре столбцов
clean_data = (
    df
    .sort_values("average_score", ascending=False)
    .drop_duplicates(subset=["student_id", "course"])
)

# Считаем количество строк после удаления повторов
rows_after = clean_data.shape[0]
print("Количество строк после удаления повторов: {rows_after}")

# Сравниваем результат
print("Удалено повторных записей: {rows_before - rows_after}")
