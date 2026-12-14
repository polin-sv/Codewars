function removeSmallest(numbers) {
  let min = numbers[0];
  
  for(let i = 1;i < numbers.length;i++ ){
    if(numbers[i] < min){
      min = numbers[i]
    }
  }
  
  let minIndex = numbers.indexOf(min);
  return numbers.filter((item,index) => index !== minIndex);
  
}
