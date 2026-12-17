# JSON Cleanup Sprint: One Program, Perfect Output

Entry for the make.fun bounty `u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88`.

![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Mastomy2/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-entry/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Mastomy2/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-entry/reward.svg)

`main.ts` writes the entry text to `/output/entry.txt`: the source of a
Node.js 22 program (standard library only) that reads a JSON array of
records from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id`, and writes the resulting JSON array
to stdout with every field preserved.

Run it with:

```sh
node main.ts
```
