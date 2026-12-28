let currentTab = browser.tabs.getCurrent();

currentTab.then(function(tabInfo) {
  let tabTitle = tabInfo.title;  
  let tabUrl = tabInfo.url;
  document.write("タブのタイトル:", tabTitle);
  document.write("タブのURL:", tabUrl);
  document.write("(", tabTitle, ")[", tabUrl, "]");
