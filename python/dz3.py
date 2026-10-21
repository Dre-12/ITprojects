import pandas as pd

df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )
df["progress_num"] = df["progress"].str.replace("%", "", regex=False).astype(float)
df['progress_calc'] = df['lessons_completed'] / df['total_lessons'] * 100

df["difference"] = (df["progress_num"] - df["progress_calc"]).abs()

max_diff = df["difference"].max()
print("Максимальная разница между вариантами:", max_diff)

mask = df["difference"] > 1
result = df[mask]

print("\nСтроки, где разница больше 1:")
print(result)