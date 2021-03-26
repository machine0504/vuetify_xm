<template>
  <!-- <v-container fluid>
    <v-list>
      <v-subheader style="font-size: 18px; color: orange">疑难列表</v-subheader>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in wordList" :key="i" dense>
          <v-list-item-content>
            <v-list-item-title v-text="item.wt"> </v-list-item-title>
          </v-list-item-content>
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="item.js"
                dense
                prepend-icon="mdi-schhol"
                :label="item.wtyy"
                color="#9575cd"
              ></v-text-field>
            </v-col>
          </v-row>
          <v-chip
            small
            text-color="white"
            :color="item.zyd == '重要紧急' ? 'red' : 'orange'"
          >
            {{ item.zyd }}
          </v-chip>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </v-container> -->
  <div class="page-list pa-4">
    <!-- <div class="bit-title">
      <bit-title :title="'时间筛选'"></bit-title>
    </div>
    <v-col cols="12" class="py-2">
      <bit-date label="开始时间" v-model="startDatatime"></bit-date>
      <bit-date label="结束时间" v-model="endDateTime"></bit-date>
    </v-col>
    <v-card-actions class="d-flex justify-space-around">
      <v-btn color="primary" @click="submit"> 查询 </v-btn>
    </v-card-actions> -->

    <div class="bit-title">
      <bit-title :title="'疑难列表'"></bit-title>
    </div>
    <template v-if="wordList.length > 0">
      <v-card
        class="mb-5"
        v-for="(item, index) in wordList"
        :key="'index1_' + index"
      >
        <v-card-text class="pa-2 pb-3">
          <v-row class="pa-0 ma-0" style="position: relative">
            <v-chip
              style="position: absolute; top: 0px; right: 0px"
              small
              text-color="white"
              :color="item.zyd == '重要紧急' ? 'red' : 'orange'"
            >
              {{ item.zyd }}
            </v-chip>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                disabled
                auto-grow
                label="问题"
                v-model="item.wt"
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                disabled
                auto-grow
                label="原因"
                v-model="item.wtyy"
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                disabled
                auto-grow
                label="填写人序号"
                v-model="item.txrxh"
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                :disabled="canEdit"
                auto-grow
                label="回答"
                v-model="item.jd"
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                disabled
                auto-grow
                label="回答人序号"
                v-model="item.jdrxh"
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
              <bit-input
                disabled
                auto-grow
                label="回答时间"
                v-model="item.jdsj"
              ></bit-input>
            </v-col>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red" style="color: #fff"> 删除 </v-btn>
              <v-btn color="orange" style="color: #fff"> 评价 </v-btn>
              <v-btn color="green" @click="editContent(index)" style="color: #fff">
                回答
              </v-btn>
            </v-card-actions>
          </v-row>
        </v-card-text>
      </v-card>
    </template>
    <template v-else>
      <bit-empty tip="未获取到数据"></bit-empty>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      wordList: [],
      //回答
      canEdit:true
    };
  },
  async created() {
    await this.$http
      .post("/wyd/findByParam", {
        txrxh: this.grInfo.grxh,
      })
      .then((res) => {
        this.wordList = res;
        console.log(res);
      });
  },
  methods: {
    //修改内容
    editContent(index) {
        console.log(index)
    },
  },
};
</script>