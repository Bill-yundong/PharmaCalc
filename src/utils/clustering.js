export class KMeans {
  constructor(k = 3, maxIterations = 100) {
    this.k = k;
    this.maxIterations = maxIterations;
    this.centroids = [];
  }

  fit(data) {
    if (data.length < this.k) {
      throw new Error('数据点数量少于聚类数量');
    }

    this.centroids = this.initializeCentroids(data);
    let previousCentroids = [];
    let iteration = 0;

    while (!this.converged(previousCentroids, this.centroids) && iteration < this.maxIterations) {
      previousCentroids = this.centroids.map(c => [...c]);
      const clusters = this.assignClusters(data);
      this.centroids = this.updateCentroids(data, clusters);
      iteration++;
    }

    return this.assignClusters(data);
  }

  initializeCentroids(data) {
    const indices = [];
    while (indices.length < this.k) {
      const idx = Math.floor(Math.random() * data.length);
      if (!indices.includes(idx)) {
        indices.push(idx);
      }
    }
    return indices.map(i => [...data[i].features]);
  }

  euclideanDistance(a, b) {
    return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
  }

  assignClusters(data) {
    const clusters = Array.from({ length: this.k }, () => []);
    data.forEach((point, idx) => {
      let minDist = Infinity;
      let clusterIdx = 0;
      this.centroids.forEach((centroid, i) => {
        const dist = this.euclideanDistance(point.features, centroid);
        if (dist < minDist) {
          minDist = dist;
          clusterIdx = i;
        }
      });
      clusters[clusterIdx].push({ ...point, distanceToCentroid: minDist });
    });
    return clusters;
  }

  updateCentroids(data, clusters) {
    return clusters.map(cluster => {
      if (cluster.length === 0) {
        const randomIdx = Math.floor(Math.random() * data.length);
        return [...data[randomIdx].features];
      }
      const featureCount = cluster[0].features.length;
      const centroid = Array(featureCount).fill(0);
      cluster.forEach(point => {
        point.features.forEach((val, i) => {
          centroid[i] += val;
        });
      });
      return centroid.map(val => val / cluster.length);