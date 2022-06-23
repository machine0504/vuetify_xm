<template>
  <v-container fluid>
    <v-card style="padding: 16px" v-if="$route.query.ywbh">
        <v-row>
            <v-col  cols="12" md="6" lg="4">
            <bit-input
              label="业务编号"
              required
              auto-grow
              :value="$route.query.ywbh"
              disabled
            ></bit-input> 
            </v-col>
        </v-row>
    </v-card>
    <template v-if="xz_detail.length > 0">
      <v-card v-for="(item, i) in xz_detail" :key="i" style="padding: 16px">
        <span style="color: orange">限制人员/单位基本信息</span>
        <v-row>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="限制原因"
              required
              auto-grow
              :value="item.limitReason"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="限制开始时间"
              required
              auto-grow
              :value="item.limitStartTime.split('T')[0]"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="限制结束时间"
              required
              auto-grow
              :value="item.limitEndTime.split('T')[0]"
              disabled
            ></bit-input>
          </v-col>
          <template v-if="item.limitedPersonInfos">
            <v-col cols="12" md="6" lg="4">
              <bit-input
                label="限制人员姓名"
                required
                auto-grow
                :value="item.limitedPersonInfos.personName"
                disabled
              ></bit-input>
            </v-col>
            <v-col cols="12" md="6" lg="4">
              <bit-input
                label="限制人员证件号码"
                required
                auto-grow
                :value="item.limitedPersonInfos.personNumber"
                disabled
              ></bit-input>
            </v-col>
          </template>
          <template v-if="item.limitedUnitInfos">
            <v-col cols="12" md="6" lg="4">
              <bit-input
                label="限制单位全称"
                required
                auto-grow
                :value="item.limitedUnitInfos.unitName"
                disabled
              ></bit-input>
            </v-col>
            <v-col cols="12" md="6" lg="4">
              <bit-input
                label="限制单位证件号码"
                required
                auto-grow
                :value="item.limitedUnitInfos.unitNumber"
                disabled
              ></bit-input>
            </v-col>
          </template>
        </v-row>
        <template v-if="item.limitedPersonInfos">
          <template
            v-if="item.limitedPersonInfos.limitedBusinessNames.length > 0"
          >
            <span style="color: orange">限制菜单名称集合</span>
            <v-row>
              <v-col
                cols="12"
                md="6"
                lg="4"
                v-for="(val, k) in item.limitedUnitInfos.limitedBusinessNames"
                :key="k"
              >
                <bit-input
                  label="限制菜单名称"
                  required
                  auto-grow
                  :value="val.hdzsmc"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </template>
        </template>
        <template v-if="item.limitedUnitInfos">
          <template
            v-if="item.limitedUnitInfos.limitedBusinessNames.length > 0"
          >
            <span style="color: orange">限制菜单名称集合</span>
            <v-row>
              <v-col
                cols="12"
                md="6"
                lg="4"
                v-for="(val, k) in item.limitedUnitInfos.limitedBusinessNames"
                :key="k"
              >
                <bit-input
                  label="限制菜单名称"
                  required
                  auto-grow
                  :value="val.hdzsmc"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </template>
        </template>
      </v-card>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      xz_detail: [],
    }
  },
  created() {
    this.$http.get(`/limit/info?ywbh=2022062200002`).then((res) => {
      console.log(res)
      if (res) {
        this.xz_detail = res
      }
    })
  },
}
</script>