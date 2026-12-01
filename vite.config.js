
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(projectRoot, 'index.html'),
                product: resolve(projectRoot, 'product.html'),
                checkout: resolve(projectRoot, 'checkout.html'),
                receipt: resolve(projectRoot, 'receipt.html'),
                account: resolve(projectRoot, 'account.html'),
                login: resolve(projectRoot, 'login.html'),
                register: resolve(projectRoot, 'register.html')
            }
        }
    }
});
