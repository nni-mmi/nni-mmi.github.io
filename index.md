---
layout: myDefaultPageUseJekyll
title: NNI-MMI-MINI-NII-KKI
---

<div class="homeContentGridBox">
  <div class="homeContentIconImg">
    <img src="assets/images/IMG_2162.jpeg" alt="profile-icon" width=50% height=200%></img>
  </div>
  <div class="homeContentString">
    {% capture readme %}{% include README.md %}{% endcapture %}
    {{ readme | markdownify }}
  </div>
</div>

{% include postCard.html %}

<style>
.homeContentGridBox{
/*  display: grid;
  grid-template-columns: auto auto;
  min-width: auto;
  min-height: auto;
  max-width: auto;
  max-height: auto;*/
}

.homeContentIconImg{
  width: auto;
  height: auto;
  min-width: auto;
  min-height: auto;
  max-width: auto;
  max-height: auto;
}

.homeContentString{
  width: auto;
  height: auto;
  min-width: auto;
  min-height: auto;
  max-width: auto;
  max-height: auto;
}

</style>
