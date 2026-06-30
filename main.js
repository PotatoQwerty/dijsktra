function dijkstra(graph, start) {
  const distances = {};
  const visited = {};

  for (const vertex in graph) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  const unvisited = new Set(Object.keys(graph));

  while (unvisited.size > 0) {
    let currentVertex = null;
    let smallestDistance = Infinity;

    for (const vertex of unvisited) {
      if (distances[vertex] < smallestDistance) {
        smallestDistance = distances[vertex];
        currentVertex = vertex;
      }
    }

    if (currentVertex === null) break;

    unvisited.delete(currentVertex);
    visited[currentVertex] = true;

    const neighbors = graph[currentVertex];
    for (const neighbor in neighbors) {
      if (visited[neighbor]) continue;

      const newDistance = distances[currentVertex] + neighbors[neighbor];
      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
      }
    }
  }

  return distances;
}

// Test
const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 },
};

console.log(dijkstra(graph, "A"));
