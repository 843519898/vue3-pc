<template>
  <div class="h-80 relative">
    <div class="absolute top-0 right-0 left-0 bottom-0">
      <div class="jimu-primary-loading" />
    </div>
  </div>
</template>
<script setup></script>
<style lang="scss" scoped>
.jimu-primary-loading::before,
.jimu-primary-loading::after {
  position: absolute;
  top: 0;
  content: '';
}

.jimu-primary-loading::before {
  left: -14px;
}

.jimu-primary-loading::after {
  left: 14px;
  animation-delay: 0.32s !important;
}

.jimu-primary-loading::before,
.jimu-primary-loading::after,
.jimu-primary-loading {
  background: #ff5628;
  animation: loading-keys-app-loading 0.8s infinite ease-in-out;
  width: 8px;
  height: 20px;
}

.jimu-primary-loading {
  text-indent: -9999em;
  margin: auto;
  position: absolute;
  right: calc(50% - 6.8px);
  top: calc(50% - 16px);
  animation-delay: 0.16s !important;
}

@keyframes loading-keys-app-loading {
  0%,
  80%,
  100% {
    opacity: 0.75;
    box-shadow: 0 0 #ff5628;
    height: 32px;
  }

  40% {
    opacity: 1;
    box-shadow: 0 -8px #ff5628;
    height: 40px;
  }
}

@keyframes loading-keys-app-loading {
  0%,
  80%,
  100% {
    opacity: 0.75;
    box-shadow: 0 0 #ff5628;
    height: 32px;
  }

  40% {
    opacity: 1;
    box-shadow: 0 -8px #ff5628;
    height: 40px;
  }
}
</style>
