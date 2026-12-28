{% comment %}/* (function () */{{% endcomment %}
document.write("日付を書き出すつもり開始")

const currentDate = new Date()

let year    = currentDate.getFullYear()
let month   = currentDate.getMonth() + 1
let date    = currentDate.getDate()

let day     = currentDate.getDay()

let hours   = formatTime(currentDate.getHours())
let minutes = formatTime(currentDate.getMinutes())
let second  = formatTime(currentDate.getSeconds())

const weekday = ["Sun.", "Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat"]

document.write(`${year}-${month}-${date}-${hour}:${minute}:${second} +900 ${weekday[day]}`)

document.write("日付を書き出すつもり終了")

{% comment %}/* })() */{{% endcomment %}
