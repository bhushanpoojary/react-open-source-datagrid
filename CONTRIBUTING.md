# Contributing to React DataGrid

First off, thank you for considering contributing to React DataGrid! It's people like you that make the open-source community such an amazing place.

## 🛠 Development Setup

1. **Fork and Clone** the repo:
   ```bash
   git clone https://github.com/bhushanpoojary/react-open-source-datagrid.git
   cd react-open-source-datagrid
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Dev Server (Storybook/Playground)**:
   ```bash
   npm run dev
   ```

## 🐛 Found a Bug?

- Ensure the bug was not already reported by searching on GitHub under [Issues](https://github.com/bhushanpoojary/react-open-source-datagrid/issues).

- If you're unable to find an open issue addressing the problem, [open a new one](https://github.com/bhushanpoojary/react-open-source-datagrid/issues/new). Be sure to include a **title and clear description**, as well as a **code sample** or an **executable test case** demonstrating the expected behavior that is not occurring.

## 💡 Feature Requests

- Open a new issue with the label `enhancement`.

- Explain why this feature would be useful to most users.

## 🔧 Pull Requests

1. Fork the repo and create your branch from `main`.

2. If you've added code that should be tested, add tests.

3. If you've changed APIs, update the documentation.

4. Ensure the test suite passes:
   ```bash
   npm test
   ```

5. Make sure your code lints:
   ```bash
   npm run lint
   ```

6. Issue that pull request!

## 📝 Code Style

- We use **TypeScript** for type safety
- Follow the existing code style and conventions
- Use **ESLint** to maintain code quality
- Write meaningful commit messages

## 🧪 Testing

- Add tests for new features
- Update tests when modifying existing features
- Run the full test suite before submitting a PR
- Run `npm run test:types` to build and check package declarations with Node16, NodeNext, and bundler resolution

If a release fails before npm publication after its version tag has been pushed,
run the Release workflow manually on `main` with the existing tag as its `tag`
input. This publishes that tagged version without creating another version bump.

## 📖 Documentation

- Update the README.md if you change functionality
- Add JSDoc comments for new functions and components
- Update relevant documentation files in the `/docs` folder

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## 📜 License

By contributing, you agree that your contributions will be licensed under its MIT License.

## 🎯 Good First Issues

Looking to contribute but not sure where to start? Check out issues labeled [`good first issue`](https://github.com/bhushanpoojary/react-open-source-datagrid/labels/good%20first%20issue).

## 💬 Questions?

Feel free to open an issue with your question or reach out to the maintainers.

---

Thank you for contributing to React DataGrid! 🚀
