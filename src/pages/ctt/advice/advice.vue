<template>
  <div>
    <div class="header_adcice">
      <div class="advice">
        <span>请选择你要反馈的问题类型:</span><label for="">(必选)</label>
      </div>
    </div>
    <div style="display:flex;flex-wrap: wrap;">
      <v-row v-for="(item, index) in selected" :key="index" style="width: 45%;height:40px;font-size: 10px;padding-left:20px;" @click="getCheckboxVal(item)">
        <v-checkbox :label="item" :value="item"></v-checkbox>
      </v-row>
    </div>
    <div class="header_adcice">
      <div class="advice2">
        <span>补充说明:</span><label for="">(必填)</label>
      </div>
    </div>
    <div>
      <textarea
        class="textarea"
        ref="textval"
        placeholder="请描述一下您遇到的问题:"
        maxlength="120"
        @input="descInput"
        v-model="orders"
        onchange="this.value=this.value.substring(0, 120)"
        onkeydown="this.value=this.value.substring(0, 120)"
        onkeyup="this.value=this.value.substring(0, 120)"
      ></textarea>
      <div style="margin-left: 85%; font-size: 12px">{{ textlength }}/120</div>
    </div>
    <div class="body"></div>
    <!-- 上传照片或拍照 -->
    <div class="uploading">
      <span>添加图片说明（选填，最多4张）</span>
      <template>
        <up-load
          :ywbh="ywbh"
          :zjlbData="zjlbData"
          :imgdata="imgdata"
          :wjxh="wjxh"
          :wjmc="wjmc"
        ></up-load>
      </template>
    </div>
    <button class="submit-button" @click="getTextareaval">提交</button>
  </div>
</template>
<script>
import upLoad from "@/components/uploads/advice_index";
export default {
  components: { upLoad },
  data() {
    return {
      textlength: 0,
      orders: "", //文本域的值
      selected: ["App使用类", "操作流程类", "付款问题类", "其他"],
      ywbh: "",
      wjxh: "",
      wjmc: "",
      imgdata: [],
      zjlbData: [],
    };
  },
  mounted() {
    document.querySelector("textarea").focus();
  },
  methods: {
    //初始化
    async init() {
      await this.$loading.show();
      this.ywbh = "";
      this.zjlbData = [];
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      await this.$loading.show();
      await this.$api
        .getZjList({ ywbh: `${this.ywbh}` })
        .then(async (res) => {
          this.zjlbData = res.total;
          this.zjlbLoadStr = "success";
          if (callback) {
            callback();
          }
        })
        .catch(async (err) => {
          await this.$loading.hide();
        });
    },
    //获取复选框的值value
    getCheckboxVal(value){
      console.log(value)
    },
    //获取文本域的值
    getTextareaval() {
      console.log(this.orders);
    },
    descInput() {
      let txtVal = this.orders.length;
      this.textlength = txtVal;
    },
  },
};
</script>

<style lang="scss" scoped>
$bgcolor: #f0e3ee;
.body {
  width: 100%;
  height: 5px;
  background-color: $bgcolor;
}
.header_adcice {
  text-align: left;
  font-size: 12px;
  .advice {
    height: 40px;
    line-height: 40px;
    font-size: 14px;
    color: #757474;
    background-color: $bgcolor;
    text-align: left;
    label {
      width: 5px;
      color: red;
      font-size: 8px;
    }
    span {
      color: #409eff;
      margin-left: 8px;
    }
  }
  .advice2 {
    height: 40px;
    line-height: 40px;
    font-size: 14px;
    margin-top: 15px;
    color: #757474;
    background-color: $bgcolor;
    text-align: left;
    label {
      width: 5px;
      color: red;
      font-size: 8px;
    }
    span {
      color: #409eff;
      margin-left: 8px;
    }
  }
}
.v-messages .theme--light{
  width: 0;
}
.textarea {
  width: 100%;
  height: 120px;
  padding-left: 3px;
  font-size: 14px;
  outline: none;
}
.uploading {
  height: 180px;
  span {
    margin-left: 8px;
    color: #a09e9e;
    font-size: 12px;
  }
}
.hint {
  margin-left: 8px;
  margin-top: 10px;
  color: #a09e9e;
  font-size: 12px;
}
.IputList {
  margin-top: 20px;
  text-align: left;
}
.submit-button {
  width: 100%;
  align-self: flex-end;
  transition: all 0.2s;
  background: #409eff;
  border-radius: 4px;
  // margin-top: 15px;
  text-align: center;
  display: inline-block;
  cursor: pointer;
  padding: 6px 10px;
  color: white;
  user-select: none;
  &.button-enter,
  &.button-leave-to {
    // zoom:0;
    margin-left: -40px;
    transform: scale(0, 0);
  }
  &[disabled] {
    cursor: not-allowed;
    background: #66b1ff;
  }
  &:hover {
    background: #66b1ff;
  }
  &:not([disabled]):active {
    background: #3a8ee6;
  }
}
</style>