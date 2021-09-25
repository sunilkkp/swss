const locationContains = ($point, $polygon) => {
  if ($polygon[0] !== $polygon[$polygon.length - 1]) {
    $polygon[$polygon.length] = $polygon[0];
    let j = 0;
    let oddNodes = false;
    if ($polygon.length > 0) {
      let x = $point[1];
      let y = $point[0];
      let n = $polygon.length;
      for (let i = 0; i < n; i++) {
        j++;
        if (j == n) {
          j = 0;
        }
        if (($polygon[i][0] < y && $polygon[j][0] >= y) || ($polygon[j][0] < y && $polygon[i][0] >= y)) {
          if ($polygon[i][1] + ((y - $polygon[i][0]) / ($polygon[j][0] - $polygon[i][0])) * ($polygon[j][1] - $polygon[i][1]) < x) {
            oddNodes = !oddNodes;
          }
        }
      }
      return oddNodes;
    }
  }
};

export default locationContains;
