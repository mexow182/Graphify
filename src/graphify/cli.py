"""CLI entry point for graphify: render a graph diagram from an edge-list file."""

import argparse
import sys

import matplotlib
import networkx as nx

matplotlib.use("Agg")
import matplotlib.pyplot as plt


def parse_edges(path: str, sep: str | None):
    graph_edges = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            parts = line.split(sep)
            if len(parts) < 2:
                raise ValueError(f"malformed edge line: {line!r}")
            src, dst = parts[0].strip(), parts[1].strip()
            weight = float(parts[2]) if len(parts) > 2 else None
            graph_edges.append((src, dst, weight))
    return graph_edges


def build_graph(edges, directed: bool):
    graph = nx.DiGraph() if directed else nx.Graph()
    for src, dst, weight in edges:
        if weight is None:
            graph.add_edge(src, dst)
        else:
            graph.add_edge(src, dst, weight=weight)
    return graph


LAYOUTS = {
    "spring": nx.spring_layout,
    "circular": nx.circular_layout,
    "shell": nx.shell_layout,
    "kamada_kawai": nx.kamada_kawai_layout,
}


def render_graph(graph: nx.Graph, layout: str, output: str, title: str | None):
    pos = LAYOUTS[layout](graph)
    plt.figure(figsize=(8, 6))
    nx.draw(
        graph,
        pos,
        with_labels=True,
        node_color="#4C9AFF",
        edge_color="#888888",
        node_size=800,
        font_size=10,
        font_color="white",
        arrows=isinstance(graph, nx.DiGraph),
    )
    if title:
        plt.title(title)
    plt.savefig(output, dpi=150, bbox_inches="tight")
    plt.close()


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="graphify",
        description="Render a graph diagram (PNG) from an edge-list file.",
    )
    parser.add_argument("edges_file", help="path to an edge-list file (one edge per line: `A,B[,weight]`)")
    parser.add_argument("-o", "--output", default="graph.png", help="output image path (default: graph.png)")
    parser.add_argument(
        "--sep", default=None, help="field separator for edge lines (default: any whitespace/comma)"
    )
    parser.add_argument("--directed", action="store_true", help="treat the graph as directed")
    parser.add_argument(
        "--layout", choices=sorted(LAYOUTS), default="spring", help="node layout algorithm (default: spring)"
    )
    parser.add_argument("--title", default=None, help="optional title for the rendered graph")
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        sep = args.sep
        if sep is None:
            # Default separator: comma, falling back to whitespace splitting.
            with open(args.edges_file, encoding="utf-8") as f:
                first_line = next((l for l in f if l.strip() and not l.strip().startswith("#")), "")
            sep = "," if "," in first_line else None

        edges = parse_edges(args.edges_file, sep)
    except (OSError, ValueError) as exc:
        print(f"graphify: {exc}", file=sys.stderr)
        return 1

    if not edges:
        print("graphify: no edges found in input file", file=sys.stderr)
        return 1

    graph = build_graph(edges, args.directed)
    render_graph(graph, args.layout, args.output, args.title)
    print(f"graphify: wrote {graph.number_of_nodes()} nodes, {graph.number_of_edges()} edges -> {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
