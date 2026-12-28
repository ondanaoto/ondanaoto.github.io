import tseslint from "typescript-eslint";

const noComments = {
  meta: {
    type: "problem",
    messages: { noComments: "Comments are not allowed." },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const tripleSlashReference =
            comment.type === "Line" && /^\/\s*<reference\s/.test(comment.value);
          if (tripleSlashReference) continue;
          context.report({ loc: comment.loc, messageId: "noComments" });
        }
      },
    };
  },
};

export default [
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: { parser: tseslint.parser },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "off",
    },
    plugins: { local: { rules: { "no-comments": noComments } } },
    rules: { "local/no-comments": "error" },
  },
];
