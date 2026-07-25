import networkx as nx
import pytest

from graphify.cli import build_graph, main, parse_edges


def test_parse_edges(tmp_path):
    edges_file = tmp_path / "edges.txt"
    edges_file.write_text("A,B\nB,C,2.5\n# comment\n\n")

    edges = parse_edges(str(edges_file), ",")

    assert edges == [("A", "B", None), ("B", "C", 2.5)]


def test_parse_edges_malformed(tmp_path):
    edges_file = tmp_path / "edges.txt"
    edges_file.write_text("A\n")

    with pytest.raises(ValueError):
        parse_edges(str(edges_file), ",")


def test_build_graph_undirected():
    graph = build_graph([("A", "B", None), ("B", "C", 1.0)], directed=False)

    assert isinstance(graph, nx.Graph)
    assert not isinstance(graph, nx.DiGraph)
    assert graph.number_of_nodes() == 3
    assert graph.number_of_edges() == 2
    assert graph["B"]["C"]["weight"] == 1.0


def test_build_graph_directed():
    graph = build_graph([("A", "B", None)], directed=True)

    assert isinstance(graph, nx.DiGraph)


def test_main_renders_image(tmp_path):
    edges_file = tmp_path / "edges.txt"
    edges_file.write_text("A,B\nB,C\nC,A\n")
    output = tmp_path / "graph.png"

    exit_code = main([str(edges_file), "-o", str(output)])

    assert exit_code == 0
    assert output.exists()
    assert output.stat().st_size > 0


def test_main_missing_file(tmp_path, capsys):
    exit_code = main([str(tmp_path / "missing.txt")])

    assert exit_code == 1
    assert "graphify:" in capsys.readouterr().err
