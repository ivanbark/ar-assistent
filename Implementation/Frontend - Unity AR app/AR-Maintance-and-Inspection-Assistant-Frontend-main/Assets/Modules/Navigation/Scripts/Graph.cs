using System.Collections.Generic;

[System.Serializable]
public class Edge
{
    public string id;
    public string nodeAId;
    public string nodeBId;
}

[System.Serializable]
public class Node
{
    public string id;
    public string label;
    public float x, y, z;
    public string graphId;
    public List<Edge> edges;
}

[System.Serializable]
public class Graph
{
    public string id;
    public float originX, originY, originZ;
    public List<Node> nodes;
}
