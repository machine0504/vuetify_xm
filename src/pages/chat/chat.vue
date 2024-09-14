<template>
  <div class="home-TUIKit-main">
    <div :class="isMobile ? 'conversation-h5' : 'conversation'" v-show="!isMobile || !currentConversationID">
      <!-- <TUISearch search-type="global" /> -->
      <TUIConversation class="conversation" />
      <TUIContact display-type="selectFriend" />
    </div>
    <div class="chat" v-show="!isMobile || currentConversationID">
      <TUIChat></TUIChat>
      <TUIGroup :class="!isMobile && 'chat-aside'" />
      <TUISearch :class="!isMobile && 'chat-aside'" search-type="conversation" />
    </div>
    <TUICallKit
      :class="[isMobile ? 'callkit-container-h5' : showCallMini ? 'callkit-container-mini' : 'callkit-container-pc']"
      :allowedMinimized="true" :allowedFullScreen="false" :onMinimized="onMinimized" />
  </div>
</template>
  
<script lang="ts">
import Vue from "vue";
import {
  TUIStore,
  StoreName,
} from "@tencentcloud/chat-uikit-engine";
import { TUISearch, TUIConversation, TUIChat, TUIContact, TUIGroup } from "@/TUIKit";
import { isMobile } from '@/TUIKit/utils/env'
// vue 2.7 及以上
import { TUICallKit } from "@tencentcloud/call-uikit-vue2";
// vue 2.6 及 以下, 请注释上行，开放下行注释
// import { TUICallKit } from "@tencentcloud/call-uikit-vue2.6";

export default Vue.extend({
  name: "chat",
  components: {
    TUISearch,
    TUIGroup,
    TUIConversation,
    TUIChat,
    TUIContact,
    TUICallKit,
  },
  data() {
    return {
			isMobile,
      currentModel: "conversation",
      currentConversationID: "",
      showCallMini: false,
    };
  },
  mounted: function () {
		console.log(this.isMobile)
    TUIStore.watch(StoreName.CONV, {
      currentConversationID: (id: string) => {
        this.currentConversationID = id;
      },
    });
  },
  methods: {
    onMinimized: function onMinimized(oldStatus: boolean, newStatus: boolean) {
      this.showCallMini = newStatus;
    },
  },
});
</script>
  
<style scoped lang="scss">
@import "@/TUIKit/assets/styles/common.scss";
.home-TUIKit-main {
  display: flex;
  overflow: hidden;
	width:100%;
	height: 100%;
}
.conversation {
  min-width: 220px;
  flex: 0 0 24%;
  border-right: 1px solid #f4f5f9;
}
.conversation-h5 {
  flex: 1;
  border-right: 1px solid #f4f5f9;
}
.chat {
  display: flex;
  overflow: hidden;
  flex: 1;
  height: 100%;
  position: relative;
}
.callkit-container-pc {
  position: fixed;
  left: calc(50% - 25rem);
  top: calc(50% - 18rem);
  width: 50rem;
  height: 36rem;
}
.callkit-container-h5 {
  position: fixed;
}
.callkit-container-mini {
  position: fixed;
  right: 10px;
  top: 70px;
}
</style>