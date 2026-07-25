# graphify

A small CLI that renders a graph diagram (PNG) from an edge-list file, built on
[NetworkX](https://networkx.org/) and [Matplotlib](https://matplotlib.org/).

## Install

```sh
uv tool install .
# or, once published:
uv tool install graphify
```

## Usage

Create an edge-list file, one edge per line as `source,target[,weight]`:

```
A,B
B,C
C,A
A,D
```

Then render it:

```sh
graphify edges.txt -o graph.png
```

### Options

| Flag | Description |
| --- | --- |
| `-o, --output` | Output image path (default: `graph.png`) |
| `--sep` | Field separator for edge lines (default: auto-detects comma, else whitespace) |
| `--directed` | Treat the graph as directed |
| `--layout` | Node layout: `spring` (default), `circular`, `shell`, `kamada_kawai` |
| `--title` | Optional title drawn above the graph |

## Development

```sh
uv sync
uv run graphify edges.txt -o graph.png
uv run pytest
```
