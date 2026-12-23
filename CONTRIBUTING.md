# Code composition

Use the [BYU CS 111 composition guide](https://cs111.byu.edu/archives/fa22/articles/composition/)
as the project's standard for readable, maintainable code.

- Give functions one clear responsibility. Reuse shared logic rather than copying
  it, and remove obsolete implementations.
- Choose names that communicate purpose. Prefer `snake_case` for Python
  functions and variables and `PascalCase` for classes. Keep conventional
  mathematical names and loop indices when their meaning is clear.
- Indent Python and JavaScript with four spaces. Aim for lines of 80 characters
  or fewer; make deliberate exceptions for literals, markup, and URLs where
  wrapping would obscure the meaning or change output.
- Use direct boolean conditions, straightforward control flow, and simple
  comprehensions. Name complex expressions when the name improves clarity.
- Document purpose and non-obvious decisions, not the mechanics of each line.
- Apply language-specific syntax correctly. Preserve JavaScript's established
  `camelCase`, semicolons, and browser API contracts.

Keep activity content, narration, offline behavior, and the rendered interface
stable during style-only refactors. Do not rename serialized keys or external
APIs for style alone.

Before submitting a change, run the automated Python suite:

```sh
cd backend
python -m unittest discover -s tests -v
```

See the README for the optional Chromium browser checks.
