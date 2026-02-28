const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const binarySearch = (arr: number[], searchable: number) => {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    const mid = Math.floor(end / 2);

    if (arr[mid] === searchable) {
      return `find ${arr[mid]}`;
    }

    if (arr[mid] < searchable) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return "no find";
};

console.log(binarySearch(arr, 2));
