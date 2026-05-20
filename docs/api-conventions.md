# API conventions

## Validation errors

All validation errors return:

```ts
type AppError = {
  kind: "validation";
  field: string;
  message: string;
};
```

Use `Result<T, AppError>` (from `packages/shared`) for return values.
