import os

# Root of your project (change "." if you’re not at the root)
project_root = "."
output_file = "project_combined.txt"

# Folders & files to include (skip node_modules/.next)
include_dirs = ["app", "components", "hooks", "lib", "types", "styles"]
include_files = [
    "package.json", "tsconfig.json", "next.config.mjs", "postcss.config.mjs",
    "components.json", "package-lock.json", "pnpm-lock.yaml"
]

file_list = []

# Collect source files
for root, dirs, files in os.walk(project_root):
    # Skip unnecessary dirs
    if any(skip in root for skip in [".next", "node_modules", ".git"]):
        continue

    for file in files:
        rel_path = os.path.relpath(os.path.join(root, file), project_root)

        # Include only files inside allowed dirs or explicitly listed
        if any(rel_path.startswith(d + os.sep) for d in include_dirs) or file in include_files:
            file_list.append(rel_path)

# Merge into one file
with open(output_file, "w", encoding="utf-8") as outfile:
    for file in sorted(file_list):
        outfile.write(f"*{file}*\n")
        outfile.write("/*\n")
        try:
            with open(os.path.join(project_root, file), "r", encoding="utf-8") as infile:
                outfile.write(infile.read())
        except Exception as e:
            outfile.write(f"[Could not read file: {e}]")
        outfile.write("\n*/\n")
        outfile.write("-----\n")

print(f"✅ Combined file saved as {output_file}")
 