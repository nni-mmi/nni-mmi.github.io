---
layout: myDefaultPageUseJekyll
title: "フリーダムな参考リンク集"
date: 2026-12-29 19:18:38 +0900
updated: 
  - date: 2026-12-29 19:30:29 +0900
    note: 初版投稿押下直前日時を初回更新日時とす
article_id: 9
published: true
tags:
  - メモ
  - コーディング
categories:
  - コーディング
---
  
## 使った正規表現をスタックするだけ
  
  仮にもっとスマートな書き方があるとかは知らないZE  
  こんな記事に時間かけてっから人生幾つあっても足りんのやDE  
  
## 書式
  
##### 何の時  
概要
検索側  
置換側  
参考リンク（あれば）

## 本文
  
##### マークダウンのリンクをミスってた

文字に直リンクではなく文字と生URLを表示ために文字(URL)[URL]って書いてた  
そもそも()からの[]じゃなくて[]からの()だし、その用途だと<>で囲えばいいし
  
\((https:.*)\)\[.*\]  
<$1>  

Markdown リンクを理解したい #Markdown - Qiita（2022年12月15日 投稿日 2022年11月15日）  
<https://qiita.com/Yarakashi_Kikohshi/items/47135dded31879dfaf0e>  

##### 
