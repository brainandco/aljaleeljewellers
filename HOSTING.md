# Hosting AlJaleel Jewellers on aljaleeljewellers.com (HosterPK)

## 1. Build the static site (already done)

The site is configured for **static export**. To regenerate the `out` folder:

```bash
cd aljaleeljewlery
npm run build
```

The build creates the **`out`** folder in the project root with all static files.

---

## 2. What to upload

Upload the **entire contents** of the **`out`** folder to your web root on HosterPK.

**Location of the folder on your PC:**
```
d:\AljaleelJewlls\aljaleeljewlery\out\
```

**Contents to upload (all of these):**
- `index.html` (homepage)
- `404.html` and `_not-found/` (error page)
- `collections/` (all category and product pages)
- `_next/` (JavaScript, CSS, fonts – **do not skip**)
- `images/` (if present – your Necklace images from `public/images`)
- `favicon.ico` and any other files in `out`

So: upload **everything inside** `out`, so that `index.html` and `_next` are in the **document root** of your domain (e.g. `public_html`).

---

## 3. HosterPK steps

1. **Log in** to HosterPK (cPanel or their file manager).
2. **Open** the folder for your domain (e.g. `public_html` for aljaleeljewellers.com).
3. **Upload** the contents of the `out` folder into that folder:
   - Either zip the **contents** of `out` (not the `out` folder itself), upload the zip, and extract on the server,  
   - Or upload all files and folders from `out` one by one.
4. **Result:** Your domain root should contain:
   - `index.html`
   - `_next/`
   - `collections/`
   - etc.
5. **Point the domain** aljaleeljewellers.com to this hosting account (via HosterPK’s domain / DNS settings if not already done).

---

## 4. Important

- **Do not** upload only `index.html`. The site needs the `_next` folder (JS/CSS) and the `collections` folder (all pages).
- **Trailing slashes:** The site uses URLs like `/collections/necklaces/`. The export uses `trailingSlash: true`, so each page is `index.html` inside a folder. Most hosts (Apache/cPanel) serve that by default; no extra config is needed.
- **Necklace images:** Your `public/images/Necklace/` folder is copied into `out/images/Necklace/` during build. Ensure that folder is uploaded so necklace images load.

---

## 5. After upload

- Open **https://aljaleeljewellers.com** (or **http://** if SSL is not set yet).
- Check: Home, Collections (Bangles, Rings, Earrings, Necklaces, Full Sets), and a few product pages.
- If you see a blank page, check the browser console (F12) for failed requests and confirm `_next` was uploaded correctly.

---

## 6. Re-deploying after changes

1. Make your code/content changes.
2. Run `npm run build` again.
3. Re-upload the **contents** of the new `out` folder (overwrite existing files on the server).

Your static site is now ready for aljaleeljewellers.com on HosterPK.
