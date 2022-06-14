<template>
  <v-card class="mx-auto">
    <v-list shaped>
      <v-list-item-group multiple>
        <template v-for="(item, i) in xzdwlist">
          <v-list-item
            :key="`item-${i}`"
            :value="item.unitName"
            active-class="deep-purple--text text--accent-4"
          >
            <template v-slot:default="{ active }">
              <v-list-item-content>
                <v-list-item-title v-text="item.unitName"></v-list-item-title>
              </v-list-item-content>

              <v-list-item-action>
                <v-checkbox
                  :input-value="active"
                  color="deep-purple accent-4"
                  @change="checkFn(item.unitName, item.unitNumber)"
                ></v-checkbox>
              </v-list-item-action>
            </template>
          </v-list-item>
        </template>
      </v-list-item-group>
    </v-list>
  </v-card>
</template>
<script>
export default {
  data() {
    return {
      //获取单位列表
      xzdwlist: [],
    }
  },
  created() {
    this.$http.get('/limit/units?queryParams=金科').then((res) => {
      this.xzdwlist = res
    })
  },
  methods: {
    checkFn(dwqch, dwxh) {
    },
  },
}
</script>