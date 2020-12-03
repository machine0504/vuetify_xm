<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title title="未成年子女信息"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card outlined>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="mx-2" fab dark small color="primary">
              <v-icon dark> mdi-pencil </v-icon>
            </v-btn>
          </v-card-actions>
          <v-container>
            <v-row>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="未成年子女姓名"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="居民身份证"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="联系电话"></bit-input>
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
  props: {},
  created() {},
  methods: {},
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
  position: relative;
}
</style>


