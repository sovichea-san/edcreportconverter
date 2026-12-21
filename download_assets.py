import os
import urllib.request
import re
import ssl

# Setup SSL context to avoid certificate errors during downloads
try:
    _create_unverified_https_context = ssl._create_unverified_context
except AttributeError:
    pass
else:
    ssl._create_default_https_context = _create_unverified_https_context

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LIBS_DIR = os.path.join(BASE_DIR, "libs")
FONTS_DIR = os.path.join(BASE_DIR, "fonts")

# Create directories if they do not exist
os.makedirs(LIBS_DIR, exist_ok=True)
os.makedirs(os.path.join(LIBS_DIR, "font-awesome", "css"), exist_ok=True)
os.makedirs(os.path.join(LIBS_DIR, "font-awesome", "webfonts"), exist_ok=True)
os.makedirs(FONTS_DIR, exist_ok=True)

# List of standalone JS/CSS libraries to download
LIBRARIES = {
    "tailwind.min.js": "https://cdn.tailwindcss.com",
    "pdf.min.js": "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js",
    "pdf.worker.min.js": "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js",
    "papaparse.min.js": "https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.3.2/papaparse.min.js",
    "xlsx.full.min.js": "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
    "exceljs.min.js": "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.3.0/exceljs.min.js",
    "FileSaver.min.js": "https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js",
    "xlsx.bundle.js": "https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js"
}

FONTAWESOME_FILES = {
    "libs/font-awesome/css/all.min.css": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
    "libs/font-awesome/webfonts/fa-solid-900.woff2": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2",
    "libs/font-awesome/webfonts/fa-solid-900.ttf": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.ttf",
    "libs/font-awesome/webfonts/fa-regular-400.woff2": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.woff2",
    "libs/font-awesome/webfonts/fa-regular-400.ttf": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.ttf",
    "libs/font-awesome/webfonts/fa-brands-400.woff2": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.woff2",
    "libs/font-awesome/webfonts/fa-brands-400.ttf": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.ttf"
}

def download_file(url, dest_path):
    print(f"Downloading {url} -> {dest_path}...")
    headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'}
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req) as response:
        with open(dest_path, 'wb') as out_file:
            out_file.write(response.read())

def download_google_fonts():
    google_fonts_url = "https://fonts.googleapis.com/css2?family=Hanuman:wght@400;700&family=Kantumruy+Pro:ital,wght@0,300..700;1,300..700&family=Khmer+OS+Battambang:wght@400;700&family=Siemreap&display=swap"
    print(f"Fetching Google Fonts stylesheet from {google_fonts_url}...")
    
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'}
    req = urllib.request.Request(google_fonts_url, headers=headers)
    
    with urllib.request.urlopen(req) as response:
        css_content = response.read().decode('utf-8')
    
    # Find all font URLs in the CSS
    urls = re.findall(r'url\((https://fonts\.gstatic\.com/.*?)\)', css_content)
    
    url_mapping = {}
    for index, font_url in enumerate(set(urls)):
        # Determine file extension and name
        ext = "woff2" if "woff2" in font_url else "ttf"
        font_filename = f"font_{index}.{ext}"
        local_font_path = os.path.join(FONTS_DIR, font_filename)
        
        try:
            download_file(font_url, local_font_path)
            url_mapping[font_url] = f"./fonts/{font_filename}"
        except Exception as e:
            print(f"Failed to download font {font_url}: {e}")
            
    # Replace URLs in CSS with local paths
    local_css_content = css_content
    for remote_url, local_path in url_mapping.items():
        local_css_content = local_css_content.replace(remote_url, local_path)
        
    # Save the updated stylesheet locally
    local_css_path = os.path.join(BASE_DIR, "fonts.css")
    with open(local_css_path, "w", encoding="utf-8") as f:
        f.write(local_css_content)
    print(f"Google Fonts local stylesheet saved as {local_css_path}")

def main():
    # 1. Download libraries
    for name, url in LIBRARIES.items():
        dest = os.path.join(LIBS_DIR, name)
        try:
            download_file(url, dest)
        except Exception as e:
            print(f"Error downloading {name}: {e}")
            
    # 2. Download FontAwesome files
    for relative_path, url in FONTAWESOME_FILES.items():
        dest = os.path.join(BASE_DIR, relative_path)
        try:
            download_file(url, dest)
        except Exception as e:
            print(f"Error downloading FontAwesome file {relative_path}: {e}")
            
    # 3. Download Google Fonts
    try:
        download_google_fonts()
    except Exception as e:
        print(f"Error downloading Google Fonts: {e}")

    print("\nAll assets downloaded successfully! You can now run the app offline.")

if __name__ == "__main__":
    main()
