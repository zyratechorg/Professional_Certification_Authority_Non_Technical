import os
import glob

html_files = glob.glob('*.html')
favicon_tag = "    <link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238B5CF6' stroke-width='2'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/></svg>\" type=\"image/svg+xml\">\n"

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if 'rel="icon"' not in content and '</head>' in content:
        content = content.replace('</head>', favicon_tag + '</head>')
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Added favicon to {os.path.basename(file)}')
