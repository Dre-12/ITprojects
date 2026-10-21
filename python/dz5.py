# df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
#     index_col="enrollment_id"
#    )
import pandas as pd
df = pd.read_csv(r"E:\IT projects\python\school_progress.csv",
     index_col="enrollment_id"
    )
clean = df.copy()

clean["comment_clean"] = (
    clean["comment"]
    .fillna("нет комментария")
    .str.strip()
    .str.lower()
)
clean[["email_login", "email_domain"]] = (
    clean["email"]
    .str.split("@", n=1, expand=True)
)
clean["has_robotics_club"] = clean["clubs"].str.contains(
    "робототехника",
    case=False,
    na=False
)
new_columns = ["comment_clean", "email_login", "email_domain", "has_robotics_club"]
print(clean[new_columns].head())