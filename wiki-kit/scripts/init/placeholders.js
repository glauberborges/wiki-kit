const PLACEHOLDER_KEYS = {
    PROJECT: "project",
    ORG: "org",
    REPO: "repo",
    LOCALE: "locale",
    SEARCH_LANG: "searchLang",
    TAGLINE: "tagline",
    TAGLINE_LONG: "taglineLong",
    DOCS_DIR: "docsDir",
    DOCS_PATH: "docsPath",
};
const PLACEHOLDER_FLAGS = {
    project: "--project",
    org: "--org",
    repo: "--repo",
    locale: "--locale",
    searchLang: "--search-lang",
    tagline: "--tagline",
    taglineLong: "--tagline-long",
    docsDir: "--docs-dir",
    docsPath: "--docs-dir",
};
export function substitutePlaceholders(content, answers) {
    return content.replace(/\{\{(\w+)\}\}/g, (match, name) => {
        const key = PLACEHOLDER_KEYS[name];
        // Unknown {{...}} tokens aren't one of ours — leave them untouched rather
        // than guess; the only 3 template files that use placeholders are grep-verified
        // (design.md) to use only these names.
        if (!key)
            return match;
        const value = answers[key];
        if (value === undefined) {
            throw new Error(`init: missing answer for {{${name}}} — pass ${PLACEHOLDER_FLAGS[key]} or answer it at the interactive prompt.`);
        }
        return value;
    });
}
