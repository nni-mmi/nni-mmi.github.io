//(function () {
  document.write("タイトルとURLを書き出すつもり開始");
  
  let currentTab = browser.tabs.getCurrent();
  
  currentTab.then(function(tabInfo) {
    let tabTitle = tabInfo.title;  
    let tabUrl = tabInfo.url;
    document.write("タブのタイトル:", tabTitle);
    document.write("タブのURL:", tabUrl);
    document.write("(", tabTitle, ")[", tabUrl, "]");
  
  currentTab = 0;
  tabTitle = 0;
  tabUrl = 0;

  document.write("タイトルとURLを書き出すつもり終了");
//})();
