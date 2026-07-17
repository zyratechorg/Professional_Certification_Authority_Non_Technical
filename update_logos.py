import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

# The old logo might be slightly different in indentation.
# Best is to replace the content of <a ... class="logo" ...> ... </a>
# Wait, auth pages might use class="auth-logo". Let's check.

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace navbar and footer logos
    # It looks like:
    # <a href="index.html" class="logo"...>
    #    <svg ...> ... </svg>
    #    PCA
    # </a>
    
    # Let's use regex to find `<a ... class="logo"...>...</a>` and replace its inner content.
    # Note: re.sub with DOTALL
    
    def replacer(match):
        start_tag = match.group(1)
        # return the same start tag but with new inner HTML
        return f'{start_tag}\n                <img src="assets/images/logo.svg" alt="PCA Logo" height="32">\n            </a>'
        
    new_content = re.sub(r'(<a[^>]*class="logo"[^>]*>).*?</a>', replacer, content, flags=re.DOTALL)
    
    # For auth pages
    # <div class="auth-logo"...>
    #    <svg ...> ... </svg>
    #    PCA
    # </div>
    def auth_replacer(match):
        start_tag = match.group(1)
        return f'{start_tag}\n                    <img src="assets/images/logo.svg" alt="PCA Logo" height="40" style="margin: 0 auto;">\n                </div>'
        
    new_content = re.sub(r'(<div[^>]*class="auth-logo"[^>]*>).*?</div>', auth_replacer, new_content, flags=re.DOTALL)
    
    # Update favicon
    # <link rel="icon" ...>
    favicon_tag = '<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">'
    new_content = re.sub(r'<link[^>]*rel="icon"[^>]*>', favicon_tag, new_content)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")
