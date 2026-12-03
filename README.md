# Drama Queen Houseplant

One line, spoken by a houseplant nobody has watered. `main.ts` writes it to `entry.txt` in the output directory the grader mounts.

## Run

Node 22.18 or later:

```bash
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The file is UTF-8, one line, 1 to 140 characters, and not only whitespace. In the sandbox the same program runs as `node /bot/main.ts` and writes `/output/entry.txt`.
