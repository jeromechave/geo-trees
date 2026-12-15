<template>
  <footer id="footer">
    <p>
      GEO-TREES is a program of the
      <a href="https://earthobservations.org" target="_blank" rel="noopener">Group on Earth Observations (GEO)</a>.
      Please contact us at <a href="mailto:contact@geo-trees.org">contact@geo-trees.org</a>.
    </p>
  </footer>
</template>

<style scoped lang="scss">
// Same footer on every page: added once, after the page, by mountPage() in main.js
#footer {
  flex: none;
  background-color: #213043;
  color: #fff;
  text-align: center;
  padding: 24px 5%;
  p {
    max-width: 1130px;
    margin: 0 auto;
    font-family: "Lato-Regular", sans-serif;
    font-size: 15px;
    line-height: 1.6;
  }
  a {
    color: #fff;
    font-family: "Lato-Bold", sans-serif;
    text-decoration: underline;
    text-underline-offset: 2px;
    &:hover, &:focus-visible {
      color: #a6d38f;
    }
  }
}
</style>
