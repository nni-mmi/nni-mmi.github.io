---
layout: myDefaultPageUseJekyll
title: NNI-MMI-MINI-NII-KKI
---

# ホウム

トクにイミはナイんダナあ

<div class="homeContentGridBox">
  <div class="homeContentIconImg">
    <img src="{{ 'https://nni-mmi.github.io/assets/images/IMG_2162.jpeg' | relative_url }}" alt="profile-icon" width=50% height=50%></img>
  </div>
  <div class="homeContentString">
    {% comment %}
    {% capture readme %}{% include_relative soukosouko/README.md %}{% endcapture %}
    {{ readme | markdownify }}
    {% endcomment %}
  </div>
</div>

{% include postCard.html %}

<style>
.homeContentGridBox{
  display: grid;
  grid-template-columns: auto auto;
  min-width: auto;
  min-height: auto;
  max-width: auto;
  max-height: auto;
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
