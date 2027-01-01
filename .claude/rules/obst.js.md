---
paths:
  - "obst.js"
---
# obst.js

## Area
Obstacle types, names, shapes and variants (index = kind, `v` = variant, 3rd entry = size factor: Bone ×3, Clover ×3), capsule hitbox per variant measured from the picture (obst-art.js) on first use of a kind (PCA axis, 1st–99th percentile length and width, ratios of r); 14 kinds slow to 60 % and hide (`COVER`), 4 slow to 45 % (`PUDDLE`), 32 are solid; `softAt` also counts a thrown stick

## Symbols
`OBST_NAME`, `obstArt`, `obstVar`, `obstPic`, `drawObst`, `COVER`, `PUDDLE`, `softOf`, `solids`, `softAt`, `capOf`
