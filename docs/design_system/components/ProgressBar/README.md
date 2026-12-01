A determinate progress bar for work with a known size, such as importing a history file.

```jsx
<ProgressBar value={9} max={16} label="Import progress" />
```

- Same track as the PhaseStep bars (`--progress-h`, `--surface-3`), filled with `--primary` unless `color` says otherwise.
- Pair it with text that says the same in words ("Checking 9 of 16 results…").
- A test in progress uses PhaseStep / PhaseIndicator, not this.
