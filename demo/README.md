# Demo Wallet Wise

`npm run demo:build` dari `landing-page/` membaca `../WalletWise/src` dan `../WalletWise/public`. Vite membuat versi web di `public/demo/` tanpa mengubah proyek Android. Jalankan ulang setelah mengubah UI aplikasi atau adapter di folder ini. Sertakan hasil `public/demo/` saat menerbitkan repo landing page agar `npm run build` tetap bisa dijalankan tanpa repo Android.

`InteractivePhone.tsx` menampilkan hasil build dalam iframe same-origin dan meneruskan nama APK dari `src/constants.ts`. `data.ts` menyiapkan data contoh serta memisahkan penyimpanan dengan awalan `walletwise-demo-v1:`. `offers.tsx` menangani ajakan mengunduh aplikasi. Setelah memperbarui komponen asli, cek kembali tombol foto, pengingat, widget, ekspor PDF, dan scan di demo.
