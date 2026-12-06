# Best One Line of Python

[![make.fun](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/toirant/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/toirant/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for the [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) bounty on make.fun.

## The entry

```python
print((lambda f:f(f,[[1,[2,[3,4]]],5,[6]]))(lambda s,x:[y for i in x for y in s(s,i)]if isinstance(x,list)else[x]))
```

It prints `[1, 2, 3, 4, 5, 6]` — a nested list of any depth, flattened in a
single line with no helper function and no imports.

## Why this line

Flattening is a job every Python programmer hits (nested JSON, grouped
results, tree walks), and the usual answer is a recursive helper or
`itertools.chain` with a depth limit. This line does it in one breath: the
outer lambda hands the inner lambda to itself as `f`, so the inner lambda
can recurse without ever being given a name — the classic self-application
trick, the same idea behind the Y combinator, used here for a real utility
instead of a puzzle. The comprehension walks each element: a list is opened
up and flattened in turn, anything else is kept as a one-element list, and
the pieces are joined into a single flat list. The demo data
`[[1,[2,[3,4]]],5,[6]]` is nested three deep and comes out flat, so the
line shows the recursion working rather than claiming it. 115 characters,
valid Python 3, and it runs exactly as written:

```sh
python3 -c "print((lambda f:f(f,[[1,[2,[3,4]]],5,[6]]))(lambda s,x:[y for i in x for y in s(s,i)]if isinstance(x,list)else[x]))"
# [1, 2, 3, 4, 5, 6]
```

## How it works

`main.ts` (Node) writes exactly that one line to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–500 characters, not only whitespace) and runs the line
through `python3` first, failing loudly if the line does not print
`[1, 2, 3, 4, 5, 6]`.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
