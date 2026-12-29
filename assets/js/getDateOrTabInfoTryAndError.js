<script>
    
  export function run(){
    
    {% comment %}/*
    let numTest2 = 314
    const currentDate = new Date()
    let stringTest = '(マジックナンバー)'
    let stringTest2 = '(ってなんじゃろな？　ところで今は→)'
    let stringJoined = stringTest + numTest2 + stringTest2 + currentDate
    */{% endcomment %};

    function formatTime(val) {
      return ("0" + val).slice(-2);
    }
    
    let year    = currentDate.getFullYear();
    let month   = currentDate.getMonth() + 1;
    let date    = currentDate.getDate();

    let day     = currentDate.getDay();

    let hours   = formatTime(currentDate.getHours());
    let minutes = formatTime(currentDate.getMinutes());
    let second  = formatTime(currentDate.getSeconds());

    const weekday = ["Sun.", "Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat"];

    let stringCurrentDate = ' '+year+'-'+month+'-'+date+'-'+hours+':'+minutes+':'+second+' +0900 '+weekday[day];

    
    (() => {
      const data = stringCurrentDate;
      alert(data);
      navigator.clipboard?.writeText(`${data}`);
    })();
      
{% comment %}/*
  let currentTab = browser.tabs.getCurrent()
  
  currentTab.then(function(tabInfo) {
    let tabTitle = tabInfo.title
    let tabUrl = tabInfo.url
    let strMdTtlAUrl = '(' + tabTitle + ')[' + tabUrl + ']( ' + stringCurrentDate + ' )'
    alert(strMdTtlAUrl)
    currentTab = 0
    tabTitle = 0
    tabUrl = 0
    strMdTtlAUrl = 0
  }).catch(function(error) {
    alert("エラー:");
    currentTab = 0
    tabTitle = 0
    tabUrl = 0
    strMdTtlAUrl = 0
  });
    
  currentTab = 0
  tabTitle = 0
  tabUrl = 0
  strMdTtlAUrl = 0
{% comment %}*/

  }
      
</script>
