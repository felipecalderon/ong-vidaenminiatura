# Verify the public regulations atlas

The atlas at `/regulaciones` shows all profiles from the existing regulations database. It is read-only; creating or editing profiles still requires administrator access. No database schema changes or migrations are required for the atlas.

## Check the explorer

1. In a signed-out window, open **Educación → Atlas de regulaciones** and verify that existing countries are listed.
2. Follow a material or species link and verify that opening a result and returning preserves the filters. Check both mobile and desktop, using keyboard navigation as well.
3. Save a profile in **Administración → Regulaciones** and check that the changes appear in the public atlas. Notes on material and product rules are part of the public text.
4. Check that missing information is not presented as a prohibition and that an unknown country URL shows the not-found view.

The focused filter tests can be run with `pnpm exec tsx --test src/features/regulaciones/services/explorar-atlas.test.ts`.
