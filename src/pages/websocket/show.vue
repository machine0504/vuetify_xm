<template>
  <v-container fluid class="wrap">
    <div style="display: flex">
      <div @click="editFn">
        <v-img src="../../assets/bdcLogo.png" width="30" height="30"></v-img>
      </div>
      <span
        style="display: block; font-size: 18px; color: #000; font-weight: bold"
        >{{ bdcname }}不动产登记中心</span
      >
    </div>
    <div style="display: flex; justify-content: center; margin-top: 50px">
      <div>
        <v-img src="../../assets/avtar.png" width="150" height="200"></v-img>
      </div>
    </div>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 30px;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >姓名:</span
        ><input
          type="text"
          v-model="staffname"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 30px;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >工号:</span
        ><input
          type="text"
          v-model="staffnumber"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 30px;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >热线:</span
        ><input
          type="text"
          v-model="staffmobile"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 30px;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >编号:</span
        ><input
          type="text"
          v-model="ip"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <div style="wdith: 100%; display: flex; justify-content: center">
      <v-chip class="ma-2" color="pink" label text-color="white" large>
        <v-icon left> mdi-cards-heart </v-icon>
        很高兴为您服务
      </v-chip>
    </div>
    <v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">设置页面</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  label="区域"
                  v-model="bdcname"
                  prepend-icon="mdi-google-maps"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="姓名"
                  v-model="staffname"
                  prepend-icon="mdi-account"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工号"
                  v-model="staffnumber"
                  prepend-icon="mdi-smart-card-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="热线"
                  v-model="staffmobile"
                  prepend-icon="mdi-card-account-phone-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  placeholder="请选择一张照片作为头像"
                  prepend-icon="mdi-camera"
                  label="照片"
                  dense
                ></v-file-input>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialog = false" x-large>
            关闭
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveFn" x-large>
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      bdcname: "xxx",
      staffname: "王小天",
      staffnumber: "1411",
      staffmobile: "96510",
      dialog: false,
      ip:null
    };
  },
  created() {},
  methods: {
    //开启设置界面
    editFn() {
      this.dialog = true;
    },
    //保存设置内容
    saveFn() {
      this.dialog = false;
    },
  },
};
</script>
<style scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(#fff1eb, #ace0f9);
  opacity: 0.7;
}
</style>