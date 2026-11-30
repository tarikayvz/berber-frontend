import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({plugins:[react()],test:{environment:'jsdom',include:['tests/unit/**/*.test.{ts,tsx}'],coverage:{provider:'v8',include:['src/stores/**','src/services/**','src/routes/RequireRole.tsx','src/features/auth/**']}}})
