import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )

students = df[["student_id", "student_name", "grade", "class_letter", "city"]]

# Оставляем ровно одну строку на каждого ученика 
students = students.drop_duplicates(subset=["student_id"])

# Выбираем столбцы, относящиеся к записям о курсах
enrollments = df[[
    "student_id", "course", "level", "status", 
    "average_score", "hours_spent", "attempts"
]]

# Добавляем данные ученика к каждой записи enrollments с помощью left join 
# Объединяем по общему ключу "student_id"
merged_data = enrollments.merge(students, how="left", on="student_id")

# Проверяем, что число строк после объединения не изменилось 
rows_before = enrollments.shape[0]
rows_after = merged_data.shape[0]

print("Число строк в enrollments до объединения: {rows_before}")
print("Число строк в merged_data после объединения: {rows_after}")

if rows_before == rows_after:
    print("[Успешно]: Число строк совпадает, объединение выполнено корректно!")
else:
    print("[Внимание]: Число строк изменилось! Проверьте таблицу students на дубликаты.")