# Domain rules

- `apps/catalog` must not import from `apps/orders` or vice versa.
- Cross-app coupling goes through `packages/contracts` (types) and
  `packages/shared` (utilities).
- Modifying `packages/contracts` requires a separate review track.
