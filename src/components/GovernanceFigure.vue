<template>
  <!-- GEO-TREES governance structure, as real text so it stays sharp and readable at
       any size. Wide screens: one row, from the External Advisory Committee to the
       users. Narrow screens: the same boxes stacked. The lines are decoration; the
       order of the boxes carries the structure for screen readers. -->
  <figure class="governance" aria-label="GEO-TREES governance structure">
    <div class="frame" aria-hidden="true"></div>
    <p class="label">GEO-TREES</p>

    <div class="card eac"><b class="title">External Advisory Committee</b></div>
    <span class="link link-eac" aria-hidden="true"></span>

    <div class="card eb">
      <b class="title">Executive Board</b>
      <span class="text">Directors and plot network representatives</span>
    </div>
    <span class="link link-sab" aria-hidden="true"></span>
    <div class="card sab">
      <b class="title">Scientific Advisory Board</b>
      <span class="icons">
        <img src="@/assets/icon-plot.png" alt="Forest plot inventory" width="36" height="36">
        <img src="@/assets/icon-als.png" alt="Airborne laser scanning" width="36" height="36">
        <img src="@/assets/icon-tls.png" alt="Terrestrial laser scanning" width="36" height="36">
      </span>
    </div>
    <span class="link link-brm" aria-hidden="true"></span>

    <div class="card brm">
      <b class="title">Biomass Reference Measurement Sites</b>
      <span class="text">Site leaders and principal investigators</span>
    </div>
    <span class="link arrow link-data" aria-hidden="true"></span>

    <div class="card data">
      <b class="title">Data Component</b>
      <a class="text" href="https://data.geo-trees.org" target="_blank" rel="noopener">data.geo-trees.org</a>
    </div>
    <span class="link arrow link-users" aria-hidden="true"></span>

    <div class="card users">
      <b class="title">Users</b>
      <span class="text">Science, governments, CEOS, private, communities, third sector</span>
    </div>

    <img class="logo" :src="base + 'icon.png'" alt="" width="120" height="120">
  </figure>
</template>

<script setup>
const base = import.meta.env.BASE_URL
</script>

<style scoped lang="scss">
$navy: #213043;
$green: #53A034;
$green-text: #3E7F2A;

.governance {
  margin: 0 auto;
  display: grid;
  text-align: center;
  font-family: "Lato-Regular", sans-serif;
  color: $navy;
}

.frame {
  border: 2px dashed $green;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.45);
}

.label {
  margin: 0;
  font-family: "Lato-Bold", sans-serif;
  font-size: 18px;
  line-height: 24px;
  letter-spacing: 0.9px;
  color: $green-text;
}

.card {
  box-sizing: border-box;
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: #fff;
  border: 1.5px solid #CFDDBB;
  border-radius: 12px;
  .title {
    font-family: "Lato-Bold", sans-serif;
    font-size: 14px;
    line-height: 19px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $green-text;
  }
  .text {
    font-size: 14px;
    line-height: 19px;
    color: $navy;
  }
  a.text {
    white-space: nowrap;
    color: $navy;
    text-decoration: underline;
    text-underline-offset: 2px;
    &:hover, &:focus-visible { color: $green-text; }
  }
  &.users {
    background: $navy;
    border-color: $navy;
    .title { color: #B9E3A3; }
    .text { color: #fff; }
  }
  .icons {
    margin-top: 6px;
    display: flex;
    gap: 6px;
    img { width: 36px; height: 36px; }
  }
}

.logo {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

// connecting lines, drawn with ::before; arrows add a head with ::after
.link {
  position: relative;
  &::before, &::after {
    content: "";
    position: absolute;
  }
}
@mixin horizontal {
  &::before { left: 0; right: 0; top: 50%; border-top: 2px solid $navy; transform: translateY(-1px); }
  &.arrow::before { right: 7px; }
  &.arrow::after {
    right: 0; top: 50%; transform: translateY(-50%);
    border-left: 9px solid $navy; border-top: 5px solid transparent; border-bottom: 5px solid transparent;
  }
}
@mixin vertical {
  &::before { top: 0; bottom: 0; left: 50%; border-left: 2px solid $navy; transform: translateX(-1px); }
  &.arrow::before { bottom: 7px; }
  &.arrow::after {
    bottom: 0; left: 50%; transform: translateX(-50%);
    border-top: 9px solid $navy; border-left: 5px solid transparent; border-right: 5px solid transparent;
  }
}

// Wide screens: the layout of the horizontal figure.
// columns: EAC | line | frame padding | Executive Board | line | Sites | line | Data | frame padding | line | Users
// rows:    frame top | label | gap | main row | link down | second row | frame bottom
@media (min-width: 1080px) {
  .governance {
    grid-template-columns: minmax(0, 0.95fr) 36px 24px minmax(0, 1.1fr) 40px minmax(0, 1.1fr) 40px minmax(0, 1.1fr) 24px 36px minmax(0, 1.2fr);
    grid-template-rows: 18px auto 24px auto 40px auto 24px;
  }
  .frame { grid-column: 3 / 10; grid-row: 1 / 8; }
  .label { grid-column: 4 / 9; grid-row: 2; justify-self: start; }
  .eac { grid-column: 1; grid-row: 4; }
  .link-eac { grid-column: 2 / 4; grid-row: 4; @include horizontal; }
  .eb { grid-column: 4; grid-row: 4; }
  .link-sab { grid-column: 4; grid-row: 5; @include vertical; }
  .sab { grid-column: 4; grid-row: 6; }
  .link-brm { grid-column: 5; grid-row: 4; @include horizontal; }
  .brm { grid-column: 6; grid-row: 4; }
  .link-data { grid-column: 7; grid-row: 4; @include horizontal; }
  .data { grid-column: 8; grid-row: 4; }
  .link-users { grid-column: 9 / 11; grid-row: 4; @include horizontal; }
  .users { grid-column: 11; grid-row: 4; }
  .logo { grid-column: 8; grid-row: 6; justify-self: end; align-self: center; }
}

// Narrow screens: the same boxes stacked, the Scientific Advisory Board beside the
// Executive Board.
// columns: frame padding | left | link | right | frame padding
@media (max-width: 1079px) {
  .governance {
    max-width: 480px;
    grid-template-columns: 16px minmax(0, 1fr) 20px minmax(0, 1fr) 16px;
    grid-template-rows: auto 28px 16px auto 12px auto 28px auto 28px auto auto 16px 28px auto;
  }
  .frame { grid-column: 1 / 6; grid-row: 3 / 13; }
  .eac { grid-column: 2 / 5; grid-row: 1; }
  .link-eac { grid-column: 2; grid-row: 2 / 6; @include vertical; }
  .label { grid-column: 2 / 5; grid-row: 4; }
  .eb { grid-column: 2; grid-row: 6; }
  .link-sab { grid-column: 3; grid-row: 6; @include horizontal; }
  .sab { grid-column: 4; grid-row: 6; }
  .link-brm { grid-column: 2; grid-row: 7; @include vertical; }
  .brm { grid-column: 2 / 5; grid-row: 8; }
  .link-data { grid-column: 2 / 5; grid-row: 9; @include vertical; }
  .data { grid-column: 2 / 5; grid-row: 10; }
  .logo { grid-column: 2 / 5; grid-row: 11; justify-self: center; width: 80px; height: 80px; margin-top: 12px; }
  .link-users { grid-column: 2 / 5; grid-row: 13; @include vertical; }
  .users { grid-column: 2 / 5; grid-row: 14; }
  .eac, .brm, .data, .users { min-height: 64px; }
}
</style>
