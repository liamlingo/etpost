# etpost

`etpost` is an early-stage open-source toolkit for article and content publishing workflow automation.

The project starts with a small Markdown readiness checker and will grow toward repeatable publishing workflows for maintainers, writers, and small teams.

## Why etpost?

Publishing content across platforms usually involves repeated manual checks: frontmatter, titles, body content, metadata, release notes, and platform-specific formatting. `etpost` aims to make those checks scriptable, reviewable, and easy to run in CI.

## Current Features

- Check whether a Markdown article has YAML frontmatter.
- Validate that required publishing metadata exists.
- Detect empty article bodies.
- Provide a small CLI that can be used locally or in automation.

## Install

```bash
npm install
```

From GitHub Packages:

```bash
npm install @liamlingo/etpost --registry=https://npm.pkg.github.com
```

## Usage

```bash
npm run check -- path/to/article.md
```

Or after linking the package locally:

```bash
npm link
etpost check path/to/article.md
```

Example output:

```text
Ready to publish: article.md
```

## Development

```bash
npm test
```

## Roadmap

See [ROADMAP.md](ROADMAP.md).

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Security

Please report security issues through the process in [SECURITY.md](SECURITY.md).

## License

MIT
