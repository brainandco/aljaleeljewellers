# Contact form setup (Web3Forms)

The contact form sends messages to **info@aljaleeljewellers.com** using [Web3Forms](https://web3forms.com). Follow these steps once:

## 1. Get your Web3Forms Access Key

1. Go to **https://web3forms.com** and sign up (free).
2. Enter your email: **info@aljaleeljewellers.com**.
3. Check that inbox and click the verification link from Web3Forms.
4. After verification, you’ll see your **Access Key** on the dashboard. Copy it.

## 2. Add the Access Key to your project

1. In the project root (`aljaleeljewlery`), create a file named **`.env.local`** (or copy from `.env.example`).
2. Add this line (replace with your actual access key):

   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_actual_access_key_here
   ```

3. Save the file. **Do not** commit `.env.local` (it’s usually in `.gitignore`).

## 3. Rebuild and deploy

- Run **`npm run build`** so the key is baked into the static export.
- Upload the new **`out`** folder to HosterPK as before.

After this, when someone submits the contact form, the message will be sent to **info@aljaleeljewellers.com** via Web3Forms.
