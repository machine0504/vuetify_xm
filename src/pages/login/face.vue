<template>
  <v-container>

  </v-container>
</template>
<script>
export default {
  data: () => {
    return {};
  },
  created() {
    var pusher = null;
    // 创建直播推流控件
    if (!pusher) {
      pusher = plus.video.createLivePusher("livepusher", {
        url: "rtmp://testlivesdk.v0.upaiyun.com/live/upyunb",
        top: "100px",
        left: "0px",
        width: "100%",
        height: "300px",
        position: "static"
      });
      plus.webview.currentWebview().append(pusher);
    }
  },
  methods: {}
};
</script>