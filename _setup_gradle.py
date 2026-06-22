import urllib.request
import zipfile
import os
import sys

url = 'https://services.gradle.org/distributions/gradle-8.11.1-bin.zip'
home = os.path.expanduser('~')
hash_dir = 'bpt9gzteqjrbo1mjrsomdt32c'
dest_dir = os.path.join(home, '.gradle', 'wrapper', 'dists', 'gradle-8.11.1-bin', hash_dir)
zip_path = os.path.join(dest_dir, 'gradle-8.11.1-bin.zip')
ok_path = os.path.join(dest_dir, 'gradle-8.11.1-bin.zip.ok')

if os.path.exists(ok_path):
    print('[OK] Already installed')
    sys.exit(0)

os.makedirs(dest_dir, exist_ok=True)

print(f'[INFO] Downloading to {dest_dir}')

def reporthook(block_num, block_size, total_size):
    downloaded = block_num * block_size
    if total_size > 0:
        percent = downloaded / total_size * 100
        mb = downloaded / (1024 * 1024)
        print(f'  {percent:.1f}% ({mb:.1f} MB)', end='\r', flush=True)

try:
    urllib.request.urlretrieve(url, zip_path, reporthook=reporthook)
    print()
    size = os.path.getsize(zip_path) / (1024 * 1024)
    print(f'[OK] Downloaded {size:.1f} MB')
except Exception as e:
    print(f'[ERROR] Download failed: {e}')
    sys.exit(1)

print('[INFO] Extracting...')
try:
    with zipfile.ZipFile(zip_path, 'r') as z:
        z.extractall(dest_dir)
    with open(ok_path, 'w') as f:
        pass
    print('[OK] Gradle installed successfully')
except Exception as e:
    print(f'[ERROR] Extract failed: {e}')
    sys.exit(1)
