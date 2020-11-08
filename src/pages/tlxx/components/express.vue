<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="title"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card class="pt-6" outlined>
          <v-card-text class="pa-2 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select
                  auto-grow
                  label="收件人"
                  :items="grData"
                  itemValue="grqch"
                  itemText="grqch"
                ></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="联系电话"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="收件地址"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {
      grData:[]
    };
  },
  props: {
    title: {
      type: String,
      default: "",
    },
    item: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  created() {
    this.grData = this.item;
    console.log(842, this.grData);
  },
  watch: {
    item(nVal, oVal) {
      this.grData = nVal;
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
	position: relative;
}
</style>