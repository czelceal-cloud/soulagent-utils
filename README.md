# @soulagent/utils
Collection of common utility functions for daily development.
## Features
- String utilities
- Object utilities
- Array utilities
- Date helpers
- Type guards
## Installation
```bash
npm install @soulagent/utils
```
## Quick Start
```typescript
import { capitalize, deepClone, groupBy, sleep } from '@soulagent/utils';
const str = capitalize('hello');
const cloned = deepClone(obj);
const grouped = groupBy(items, 'category');
await sleep(1000);
```
