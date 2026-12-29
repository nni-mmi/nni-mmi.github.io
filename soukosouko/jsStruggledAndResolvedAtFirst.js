{% comment %}<!--/*

<script>
{% comment %}<!--/* (function () {  */
  /*console.log("テストなのよー\n")*/--{% endcomment %}
  
  document.write("直書きのやつ開始\r")
  
  alert("わたしあなたのうしろに居るの？")
  document.write("つめたい\r\n")

  let testVar = 1
  document.write(testVar)

  const currentDate = new Date()

  document.write(currentDate)

  let year = currentDate.getFullYear()

  document.write("year<br>")
  document.write(year)

  let month = currentDate.getMonth() + 1
  document.write("month")
  document.write(month)
  document.write(<br>)
  
  let date = currentDate.getDate()
  document.write("date")
  document.write(date)
  
  let day = currentDate.getDay()
  document.write("day")
  document.write(day)
  
  let hours = formatTime(currentDate.getHours())
  document.write("hours")
  document.write(hours)
  
  let minutes = formatTime(currentDate.getMinutes())
  document.write("minutes")
  document.write(minutes)
  
  let second = formatTime(currentDate.getSeconds())
  document.write("second")
  document.write(second)
  
  const weekday = ["Sun.", "Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat"]
  document.write("weekday[day]")
  document.write(weekday[day])
  
  document.write(`${currentDate}`)
  document.write(`${year}-${month}-${date}-${hour}:${minute}:${second} +900 ${weekday[day]}`)
  alert(`${currentDate}`)
  alert(`${year}-${month}-${date}-${hour}:${minute}:${second} +900 ${weekday[day]}`)
  document.write(currentDate)
  document.write(year, month, date, hour, minute, second, weekday[day])

  document.write("直書きのやつ終了")
{% comment %}//})();{% endcomment %}
</script>

{% include jsCaller.html %}

*/-->{% endcomment %}
