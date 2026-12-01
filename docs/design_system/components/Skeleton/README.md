Initial-load skeleton matching the final layout (tiles, history rows, charts).

```jsx
<Skeleton width={120} height={24} />
<SkeletonRows rows={3} />
```
- `SkeletonRows rows` also takes one columns array per row, so a loading table can mirror its real columns: `<SkeletonRows rows={[[16, 110, '1fr', 52], [16, 110, '1fr', 52]]} />`.
