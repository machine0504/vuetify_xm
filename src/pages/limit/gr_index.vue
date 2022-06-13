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
    <v-card-text v-if="xzdwcylist.length>0">
    <v-list shaped>
      <v-list-item-group multiple>
        <template v-for="(item1, k) in xzdwcylist">
          <v-list-item
            :key="`item-${k}`"
            :value="item1.personName"
            active-class="deep-purple--text text--accent-4"
          >
            <template v-slot:default="{ active }">
              <v-list-item-content>
                <v-list-item-title v-text="item1.personName"></v-list-item-title>
              </v-list-item-content>

              <v-list-item-action>
                <v-checkbox
                  :input-value="active"
                  color="deep-purple accent-4"
                ></v-checkbox>
              </v-list-item-action>
            </template>
          </v-list-item>
        </template>
      </v-list-item-group>
    </v-list>
      <!-- <v-pagination v-model="currPageNo" :length="pageTotal" @input="changePage" class="my-4" v-if="pageTotal > 1"></v-pagination> -->
    </v-card-text>
  </v-card>
</template>
<script>
export default {
  data() {
    return {
      //获取单位列表
      xzdwlist: [],
      xzdwcylist:[],
    }
  },
  created() {
    this.$http.get('/limit/units?queryParams=金科').then((res) => {
      console.log(res)
      this.xzdwlist = res
    })
  },
  methods: {
    checkFn(dwqch, dwxh) {
      this.$http
        .post('/limit/person', {
          unitName: dwqch,
          unitNumber: dwxh,
        })
        .then((res) => {
          console.log(res)
          this.xzdwcylist=res.persons
          //   this.$http.post('/qx/management/getMenusByDwxh', {
          //       ssdwlb: '开发企业',
          //       xtmc: '',
          //       dwxh: '6676555555',
          //     })
          //     .then((res2) => {
          //       console.log(res2)
          //     })
        })
    },
  },
}
</script>