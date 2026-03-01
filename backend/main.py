"""
VectorShift Pipeline Parser — FastAPI Backend
Accepts a pipeline (nodes + edges), validates it, and returns analysis results.
"""

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, validator
from typing import List, Dict, Any, Optional
from collections import deque

app = FastAPI(title="VectorShift Pipeline API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    type: Optional[str] = None
    data: Optional[Dict[str, Any]] = {}
    position: Optional[Dict[str, float]] = {}

    @validator("id")
    def id_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("Node id must not be empty")
        return v


class Edge(BaseModel):
    id: Optional[str] = None
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

    @validator("source", "target")
    def endpoints_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("Edge source and target must not be empty")
        return v


class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def build_adjacency_list(node_ids: set, edges: List[Edge]):
    """Build adjacency list and in-degree map from edge list."""
    adj: Dict[str, List[str]] = {nid: [] for nid in node_ids}
    in_degree: Dict[str, int] = {nid: 0 for nid in node_ids}

    for edge in edges:
        src, tgt = edge.source, edge.target
        if src not in node_ids or tgt not in node_ids:
            continue
        adj[src].append(tgt)
        in_degree[tgt] += 1

    return adj, in_degree


def check_is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Determine whether nodes + edges form a Directed Acyclic Graph.
    Uses Kahn's topological sort algorithm — O(V + E).
    Returns True if no cycle is detected, False otherwise.
    """
    if not nodes:
        return True

    node_ids = {n.id for n in nodes}
    adj, in_degree = build_adjacency_list(node_ids, edges)

    queue = deque(nid for nid in node_ids if in_degree[nid] == 0)
    visited = 0

    while queue:
        node = queue.popleft()
        visited += 1
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return visited == len(node_ids)


@app.get("/", tags=["Health"])
def read_root():
    return {"status": "ok", "message": "VectorShift Pipeline API is running"}


@app.post(
    "/pipelines/parse",
    response_model=PipelineResponse,
    status_code=status.HTTP_200_OK,
    tags=["Pipeline"],
    summary="Parse and analyse a pipeline",
)
def parse_pipeline(pipeline: PipelineRequest):
    """
    Accepts a pipeline definition and returns:
    - num_nodes: total node count
    - num_edges: total edge count
    - is_dag: whether the pipeline is a Directed Acyclic Graph
    """
    nodes = pipeline.nodes
    edges = pipeline.edges

    node_ids = {n.id for n in nodes}
    invalid_edges = [
        e for e in edges
        if e.source not in node_ids or e.target not in node_ids
    ]
    if invalid_edges:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"{len(invalid_edges)} edge(s) reference unknown node IDs",
        )

    return PipelineResponse(
        num_nodes=len(nodes),
        num_edges=len(edges),
        is_dag=check_is_dag(nodes, edges),
    )
