//problem 1//
arr = [1, 2, 3, 4, 5, 6, 7]  
target = 8

function countPairs (arr,target){
     let left=0;
     let right=arr.length-1;
     let count=0;

  while (left < right) {
        let sum = arr[left] + arr[right];
        if (sum === target) {
            count++;
            left++;
            right--;

            while (left < right && arr[left] === arr[left - 1]) left++;
            while (left < right && arr[right] === arr[right + 1]) right--;
        } 
        else if (sum < target) {
            left++;
        } 
        else {
            right--;
        }
    }
    return count;
}
console.log(countPairs(arr, target)); 

//problem 2//

function moveZeroes(arr) {
    let nonZeroIndex = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[nonZeroIndex] = arr[i];
            nonZeroIndex++;
        }
    }

    for (let i = nonZeroIndex; i < arr.length; i++) {
        arr[i] = 0;
    }

    return arr;
}

let arr = [0, 1, 0, 3, 12];
console.log(moveZeroes(arr));