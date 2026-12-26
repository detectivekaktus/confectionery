import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'web',
    compatibilityDate: '2026-10-06',
    assets: {
      notFoundHandling: "single-page-application"
    },
    env: {
      // Declare bindings here with `import { bindings, defineConfig } from 'cf/config'`.
      // No options are needed for local development:
      // MY_KV: bindings.kv(),
      // MY_DB: bindings.d1(),
      // MY_BUCKET: bindings.r2(),
      // MY_VAR: bindings.text('my-variable'),
    }
  }
})
