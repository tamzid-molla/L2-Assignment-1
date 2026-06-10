# Reusable Logic with TypeScript Generics

## Introduction
Writing code that works for multiple data types without sacrificing type safety is a hallmark of a professional developer.

TypeScript Generics allow us to create **"templates"** for functions and classes, making our code:

- DRY (Don't Repeat Yourself)
- Flexible
- Type-safe

---

# Why Generics Matter
Without generics, you might find yourself:

- Creating multiple versions of the same function for different types
- Repeating identical logic
- Resorting to `any`, which weakens type safety

Generics solve this by allowing the caller to define the type at the moment the function is used.

---

# Code Example
Imagine a function that wraps any value in an object for a standardized response.

```typescript
function wrapInResponse<T>(data: T) {
  return {
    status: "success",
    payload: data,
  };
}

const numResponse = wrapInResponse<number>(100);
// payload is number

const strResponse = wrapInResponse<string>("Hello");
// payload is string
```

---

# What's Happening Here?
The `<T>` is a **generic type parameter**.

It acts like a placeholder for a type that will be provided later.

When calling the function:

```typescript
wrapInResponse<number>(100);
```

TypeScript replaces `T` with `number`.

And here:

```typescript
wrapInResponse<string>("Hello");
```

`T` becomes `string`.

This allows the same function to work safely with multiple data types.

---

# Benefits of Generics
Using generics gives you:

- Reusable logic
- Strong type safety
- Cleaner code
- Better autocomplete and IntelliSense
- Fewer bugs at runtime

---

# Conclusion
Generics turn specific logic into abstract, reusable tools.

They ensure that while your logic remains the same, your types stay strictly enforced — no matter what data structures you pass through them.