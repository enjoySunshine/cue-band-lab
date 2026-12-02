const test = require('node:test');
const assert = require('node:assert');
const { clustersDbscan } = require('./');

test('three close marks get a band and the original stays unmarked', () => {
  const points = { type: 'FeatureCollection', features: [
    { type: 'Feature', properties: { name: 'one' }, geometry: { type: 'Point', coordinates: [0, 0] } },
    { type: 'Feature', properties: { name: 'two' }, geometry: { type: 'Point', coordinates: [0.01, 0] } },
    { type: 'Feature', properties: { name: 'three' }, geometry: { type: 'Point', coordinates: [0.02, 0] } },
    { type: 'Feature', properties: { name: 'far' }, geometry: { type: 'Point', coordinates: [3, 3] } },
  ] };
  const grouped = clustersDbscan(points, 5);
  assert.equal(grouped.features[0].properties.name, 'one');
  assert.equal(typeof grouped.features[0].properties.cluster, 'number');
  assert.equal(grouped.features[3].properties.dbscan, 'noise');
  assert.equal(points.features[0].properties.dbscan, undefined);
});
