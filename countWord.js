

document.addEventListener("DOMContentLoaded", function () {
    const countButton = document.getElementById("countButton");
    const resultDiv = document.getElementById("result");
    const stringInput = document.getElementById("stringInput");
  
    countButton.addEventListener("click", function () {
      const str = stringInput.value;
      const wordCount = CountWord(str);
  
      
      resultDiv.innerHTML = `You entered: ${str}<br>Word count: ${wordCount}`;
    });
  
    function CountWord(str) {
      
      let count = 0;
  
      for (let i = 0; i < str.length; i++) {
        if (str[i] === ' ') {
          count++;
        }
      }
  
      count++;
  
      return count;
    }
  });
